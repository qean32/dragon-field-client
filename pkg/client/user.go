package client

import (
	"context"

	"google.golang.org/grpc"

	user "dfclient/gen/api/user"
)

type UserClient struct {
	cc user.UserServiceClient
}

func NewUserClient(conn *grpc.ClientConn) *UserClient {
	if conn == nil {
		panic("NewUserClient: conn is nil")
	}
	return &UserClient{cc: user.NewUserServiceClient(conn)}
}

func (c *UserClient) UpdateUser(ctx context.Context, token string, req *user.UpdateUserRequest) (*user.PublicUser, error) {
	if token == "" {
		return nil, errRequired("token")
	}
	if req == nil {
		return nil, errNilRequest("UpdateUserRequest")
	}
	return c.cc.UpdateUser(WithAuth(ctx, token), req)
}

func (c *UserClient) GetUser(ctx context.Context, token string, id int32) (*user.PublicUser, error) {
	if id == 0 {
		return nil, errRequired("id")
	}
	return c.cc.GetUser(WithAuth(ctx, token), &user.GetUserRequest{Id: id})
}

func (c *UserClient) GetUsers(ctx context.Context, token string, req *user.GetUsersRequest) (*user.GetUsersResponse, error) {
	if req == nil {
		req = &user.GetUsersRequest{}
	}
	return c.cc.GetUsers(WithAuth(ctx, token), req)
}
