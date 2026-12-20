package service

import (
	"context"

	"google.golang.org/grpc"

	stat "dfclient/gen/api/stat"
	"dfclient/pkg/client"
	"dfclient/pkg/model"
)

type StatService struct {
	client *client.StatClient
	tokens *TokenService
}

func NewStatService(conn *grpc.ClientConn, tokens *TokenService) *StatService {
	return &StatService{client: client.NewStatClient(conn), tokens: tokens}
}

func (s *StatService) accessToken() (string, error) {
	token, err := s.tokens.LoadAccess()
	if err != nil {
		return "", toErrDTO(err)
	}
	return token, nil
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

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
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

func (s *StatService) GetStat(id int32) (model.Stat, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.GetStat(ctx, id)
	if err != nil {
		return model.Stat{}, toErrDTO(err)
	}
	return statToModel(res), nil
}

func (s *StatService) GetStats(skip, take int32, search *string) (StatListResult, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	req := &stat.GetStatsRequest{Skip: skip, Take: take}
	if search != nil && *search != "" {
		req.Search = search
	}

	res, err := s.client.GetStats(ctx, req)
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

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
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

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.DeleteStat(ctx, token, id))
}

type StatKitListResult struct {
	StatKits []model.StatKit `json:"statKits"`
	Total    int32           `json:"total"`
}

type StatKitService struct {
	client *client.StatClient
	tokens *TokenService
}

func NewStatKitService(conn *grpc.ClientConn, tokens *TokenService) *StatKitService {
	return &StatKitService{client: client.NewStatClient(conn), tokens: tokens}
}

func (s *StatKitService) accessToken() (string, error) {
	token, err := s.tokens.LoadAccess()
	if err != nil {
		return "", toErrDTO(err)
	}
	return token, nil
}

func (s *StatKitService) CreateStatKit(name string, statIds []int32) (model.StatKit, error) {
	token, err := s.accessToken()
	if err != nil {
		return model.StatKit{}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.CreateStatKit(ctx, token, &stat.CreateStatKitRequest{
		Name:    name,
		StatIds: statIds,
	})
	if err != nil {
		return model.StatKit{}, toErrDTO(err)
	}
	return statKitToModel(res), nil
}

func (s *StatKitService) GetStatKit(id int32) (model.StatKit, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.GetStatKit(ctx, id)
	if err != nil {
		return model.StatKit{}, toErrDTO(err)
	}
	return statKitToModel(res), nil
}

func (s *StatKitService) GetStatKits(skip, take int32, search *string) (StatKitListResult, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	req := &stat.GetStatKitsRequest{Skip: skip, Take: take}
	if search != nil && *search != "" {
		req.Search = search
	}

	res, err := s.client.GetStatKits(ctx, req)
	if err != nil {
		return StatKitListResult{StatKits: make([]model.StatKit, 0)}, toErrDTO(err)
	}

	data := res.GetData()
	out := make([]model.StatKit, 0, len(data))
	for _, sk := range data {
		out = append(out, statKitToModel(sk))
	}
	return StatKitListResult{StatKits: out, Total: res.GetTotal()}, nil
}

func (s *StatKitService) UpdateStatKit(id int32, name *string, statIds []int32) (model.StatKit, error) {
	token, err := s.accessToken()
	if err != nil {
		return model.StatKit{}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	pb := &stat.UpdateStatKitRequest{Id: id}
	if name != nil {
		pb.Name = name
	}
	if statIds != nil {
		pb.StatIds = statIds
	}

	res, err := s.client.UpdateStatKit(ctx, token, pb)
	if err != nil {
		return model.StatKit{}, toErrDTO(err)
	}
	return statKitToModel(res), nil
}

func (s *StatKitService) DeleteStatKit(id int32) error {
	token, err := s.accessToken()
	if err != nil {
		return err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.DeleteStatKit(ctx, token, id))
}
