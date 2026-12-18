package service

import (
	"context"

	"google.golang.org/grpc"

	stat "dfclient/gen/api/stat"
	"dfclient/pkg/client"
	"dfclient/pkg/model"
)

type StatService struct {
	baseService
	client *client.StatClient
}

func NewStatService(conn *grpc.ClientConn, tokens *TokenService) *StatService {
	return &StatService{
		baseService: baseService{tokens: tokens},
		client:      client.NewStatClient(conn),
	}
}

type StatListResult struct {
	Stats []model.Stat `json:"stats"`
	Total int32        `json:"total"`
}

func (s *StatService) CreateStat(name, description, formula string) (model.Stat, error) {
	return s.execT(true, func(ctx context.Context, token string) (model.Stat, error) {
		res, err := s.client.CreateStat(ctx, token, &stat.CreateStatRequest{
			Name:        name,
			Description: description,
			Formula:     formula,
		})
		if err != nil {
			return model.Stat{}, err
		}
		return statToModel(res), nil
	})
}

func (s *StatService) GetStat(id int32) (model.Stat, error) {
	return s.execT(false, func(ctx context.Context, token string) (model.Stat, error) {
		res, err := s.client.GetStat(ctx, token, id)
		if err != nil {
			return model.Stat{}, err
		}
		return statToModel(res), nil
	})
}

func (s *StatService) GetStats(skip, take int32, search *string) (StatListResult, error) {
	return s.execT(false, func(ctx context.Context, token string) (StatListResult, error) {
		req := &stat.GetStatsRequest{Skip: skip, Take: take}
		if search != nil && *search != "" {
			req.Search = search
		}

		res, err := s.client.GetStats(ctx, token, req)
		if err != nil {
			return StatListResult{Stats: make([]model.Stat, 0)}, err
		}

		data := res.GetData()
		out := make([]model.Stat, 0, len(data))
		for _, st := range data {
			out = append(out, statToModel(st))
		}
		return StatListResult{Stats: out, Total: res.GetTotal()}, nil
	})
}

func (s *StatService) UpdateStat(id int32, name, description, formula *string) (model.Stat, error) {
	return s.execT(true, func(ctx context.Context, token string) (model.Stat, error) {
		pb := &stat.UpdateStatRequest{Id: id}
		if name != nil {
			pb.Name = name
		}
		if description != nil {
			pb.Description = description
		}
		if formula != nil {
			pb.Formula = formula
		}

		res, err := s.client.UpdateStat(ctx, token, pb)
		if err != nil {
			return model.Stat{}, err
		}
		return statToModel(res), nil
	})
}

func (s *StatService) DeleteStat(id int32) error {
	return s.exec(true, func(ctx context.Context, token string) error {
		return s.client.DeleteStat(ctx, token, id)
	})
}
