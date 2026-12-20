package service

import (
	"context"

	"google.golang.org/grpc"

	user "dfclient/gen/api/user"
	"dfclient/pkg/client"
	"dfclient/pkg/model"
)

type UserService struct {
	client *client.UserClient
	tokens *TokenService
}
func NewUserService(conn *grpc.ClientConn, tokens *TokenService) *UserService {
	return &UserService{client: client.NewUserClient(conn), tokens: tokens}
}

func (s *UserService) accessToken() (string, error) {
	token, err := s.tokens.LoadAccess()
	if err != nil {
		return "", toErrDTO(err)
	}
	return token, nil
}

func (s *UserService) Update(name, bio *string) (model.User, error) {
	token, err := s.accessToken()
	if err != nil {
		return model.User{}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.Update(ctx, token, &user.UpdateRequest{
		Name: name,
		Bio:  bio,
	})
	if err != nil {
		return model.User{}, toErrDTO(err)
	}
	return publicUserToModel(res), nil
}

func (s *UserService) Get(id int32) (model.User, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.Get(ctx, id)
	if err != nil {
		return model.User{}, toErrDTO(err)
	}
	return publicUserToModel(res), nil
}

func (s *UserService) GetList(skip, take int32, search *string) (ListResult, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	req := &user.GetListRequest{Skip: skip, Take: take}
	if search != nil && *search != "" {
		req.Search = search
	}

	res, err := s.client.GetList(ctx, req)
	if err != nil {
		return ListResult{Data: make([]any, 0)}, toErrDTO(err)
	}

	data := res.GetData()
	out := make([]any, 0, len(data))
	for _, u := range data {
		out = append(out, publicUserToModel(u))
	}
	return ListResult{Data: out, Total: res.GetTotal()}, nil
}
