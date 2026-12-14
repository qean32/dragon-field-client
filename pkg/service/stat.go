package service

import (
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
	token, err := s.accessToken()
	if err != nil {
		return model.Stat{}, err
	}

	ctx, cancel := s.ctx()
	defer cancel()

	res, err := s.client.CreateStat(ctx, token, &stat.CreateStatRequest{
		Name:        name,
		Description: description,
		Formula:     formula,
	})
	if err != nil {
		return model.Stat{}, toErrDTO(err)
	}
	return statToModel(res), nil
}

// GetStat — публичный метод: токен опционален.
func (s *StatService) GetStat(id int32) (model.Stat, error) {
	token := s.accessTokenOptional()
	ctx, cancel := s.ctx()
	defer cancel()

	res, err := s.client.GetStat(ctx, token, id)
	if err != nil {
		return model.Stat{}, toErrDTO(err)
	}
	return statToModel(res), nil
}

// GetStats — публичный метод: токен опционален.
func (s *StatService) GetStats(skip, take int32, search *string) (StatListResult, error) {
	token := s.accessTokenOptional()
	ctx, cancel := s.ctx()
	defer cancel()

	req := &stat.GetStatsRequest{Skip: skip, Take: take}
	if search != nil && *search != "" {
		req.Search = search
	}

	res, err := s.client.GetStats(ctx, token, req)
	if err != nil {
		return StatListResult{Stats: make([]model.Stat, 0)}, toErrDTO(err)
	}

	data := res.GetData()
	out := make([]model.Stat, 0, len(data))
	for _, st := range data {
		out = append(out, statToModel(st))
	}
	return StatListResult{Stats: out, Total: res.GetTotal()}, nil
}

func (s *StatService) UpdateStat(id int32, name, description, formula *string) (model.Stat, error) {
	token, err := s.accessToken()
	if err != nil {
		return model.Stat{}, err
	}

	ctx, cancel := s.ctx()
	defer cancel()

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
		return model.Stat{}, toErrDTO(err)
	}
	return statToModel(res), nil
}

func (s *StatService) DeleteStat(id int32) error {
	token, err := s.accessToken()
	if err != nil {
		return err
	}

	ctx, cancel := s.ctx()
	defer cancel()
	return toErrDTO(s.client.DeleteStat(ctx, token, id))
}
