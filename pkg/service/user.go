package service

import (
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
	token, err := s.accessToken()
	if err != nil {
		return model.User{}, err
	}

	ctx, cancel := s.ctx()
	defer cancel()

	res, err := s.client.UpdateUser(ctx, token, &user.UpdateUserRequest{
		Name: name,
		Bio:  bio,
	})
	if err != nil {
		return model.User{}, toErrDTO(err)
	}
	return publicUserToModel(res), nil
}

// GetUser — публичный метод: токен опционален.
func (s *UserService) GetUser(id int32) (model.User, error) {
	token := s.accessTokenOptional()
	ctx, cancel := s.ctx()
	defer cancel()

	res, err := s.client.GetUser(ctx, token, id)
	if err != nil {
		return model.User{}, toErrDTO(err)
	}
	return publicUserToModel(res), nil
}

// GetUsers — публичный метод: токен опционален.
func (s *UserService) GetUsers(skip, take int32, search *string) (UserListResult, error) {
	token := s.accessTokenOptional()
	ctx, cancel := s.ctx()
	defer cancel()

	req := &user.GetUsersRequest{Skip: skip, Take: take}
	if search != nil && *search != "" {
		req.Search = search
	}

	res, err := s.client.GetUsers(ctx, token, req)
	if err != nil {
		return UserListResult{Users: make([]model.User, 0)}, toErrDTO(err)
	}

	data := res.GetData()
	out := make([]model.User, 0, len(data))
	for _, u := range data {
		out = append(out, publicUserToModel(u))
	}
	return UserListResult{Users: out, Total: res.GetTotal()}, nil
}
