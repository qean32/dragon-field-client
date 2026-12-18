package service

import (
	"context"

	"google.golang.org/grpc"

	stat "dfclient/gen/api/stat"
	"dfclient/pkg/client"
	"dfclient/pkg/model"
)

type StatKitListResult struct {
	StatKits []model.StatKit `json:"statKits"`
	Total    int32           `json:"total"`
}

type StatKitService struct {
	baseService
	client *client.StatClient
}

func NewStatKitService(conn *grpc.ClientConn, tokens *TokenService) *StatKitService {
	return &StatKitService{
		baseService: baseService{tokens: tokens},
		client:      client.NewStatClient(conn),
	}
}

func (s *StatKitService) CreateStatKit(name string, statIds []int32) (model.StatKit, error) {
	return s.execT(true, func(ctx context.Context, token string) (model.StatKit, error) {
		res, err := s.client.CreateStatKit(ctx, token, &stat.CreateStatKitRequest{
			Name:    name,
			StatIds: statIds,
		})
		if err != nil {
			return model.StatKit{}, err
		}
		return statKitToModel(res), nil
	})
}

func (s *StatKitService) GetStatKit(id int32) (model.StatKit, error) {
	return s.execT(false, func(ctx context.Context, token string) (model.StatKit, error) {
		res, err := s.client.GetStatKit(ctx, token, id)
		if err != nil {
			return model.StatKit{}, err
		}
		return statKitToModel(res), nil
	})
}

func (s *StatKitService) GetStatKits(skip, take int32, search *string) (StatKitListResult, error) {
	return s.execT(false, func(ctx context.Context, token string) (StatKitListResult, error) {
		req := &stat.GetStatKitsRequest{Skip: skip, Take: take}
		if search != nil && *search != "" {
			req.Search = search
		}

		res, err := s.client.GetStatKits(ctx, token, req)
		if err != nil {
			return StatKitListResult{StatKits: make([]model.StatKit, 0)}, err
		}

		data := res.GetData()
		out := make([]model.StatKit, 0, len(data))
		for _, sk := range data {
			out = append(out, statKitToModel(sk))
		}
		return StatKitListResult{StatKits: out, Total: res.GetTotal()}, nil
	})
}

func (s *StatKitService) UpdateStatKit(id int32, name *string, statIds []int32) (model.StatKit, error) {
	return s.execT(true, func(ctx context.Context, token string) (model.StatKit, error) {
		pb := &stat.UpdateStatKitRequest{Id: id}
		if name != nil {
			pb.Name = name
		}
		if statIds != nil {
			pb.StatIds = statIds
		}

		res, err := s.client.UpdateStatKit(ctx, token, pb)
		if err != nil {
			return model.StatKit{}, err
		}
		return statKitToModel(res), nil
	})
}

func (s *StatKitService) DeleteStatKit(id int32) error {
	return s.exec(true, func(ctx context.Context, token string) error {
		return s.client.DeleteStatKit(ctx, token, id)
	})
}
