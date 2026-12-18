package service

import (
	"context"

	"google.golang.org/grpc"

	user "dfclient/gen/api/user"
	"dfclient/pkg/client"
	"dfclient/pkg/model"
)

type UserService struct {
	baseService
	client *client.UserClient
}

type UserListResult struct {
	Users []model.User `json:"users"`
	Total int32        `json:"total"`
}

func NewUserService(conn *grpc.ClientConn, tokens *TokenService) *UserService {
	return &UserService{
		baseService: baseService{tokens: tokens},
		client:      client.NewUserClient(conn),
	}
}

func (s *UserService) UpdateUser(name, bio *string) (model.User, error) {
	return s.execT(true, func(ctx context.Context, token string) (model.User, error) {
		res, err := s.client.UpdateUser(ctx, token, &user.UpdateUserRequest{
			Name: name,
			Bio:  bio,
		})
		if err != nil {
			return model.User{}, err
		}
		return publicUserToModel(res), nil
	})
}

func (s *UserService) GetUser(id int32) (model.User, error) {
	return s.execT(false, func(ctx context.Context, token string) (model.User, error) {
		res, err := s.client.GetUser(ctx, token, id)
		if err != nil {
			return model.User{}, err
		}
		return publicUserToModel(res), nil
	})
}

func (s *UserService) GetUsers(skip, take int32, search *string) (UserListResult, error) {
	return s.execT(false, func(ctx context.Context, token string) (UserListResult, error) {
		req := &user.GetUsersRequest{Skip: skip, Take: take}
		if search != nil && *search != "" {
			req.Search = search
		}

		res, err := s.client.GetUsers(ctx, token, req)
		if err != nil {
			return UserListResult{Users: make([]model.User, 0)}, err
		}

		data := res.GetData()
		out := make([]model.User, 0, len(data))
		for _, u := range data {
			out = append(out, publicUserToModel(u))
		}
		return UserListResult{Users: out, Total: res.GetTotal()}, nil
	})
}
