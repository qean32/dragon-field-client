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
	return &UserClient{cc: user.NewUserServiceClient(conn)}
}

func (c *UserClient) Update(ctx context.Context, token string, req *user.UpdateRequest) (*user.PublicUser, error) {
	if req == nil {
		return nil, errNilRequest("UpdateRequest")
	}
	return c.cc.Update(WithAuth(ctx, token), req)
}

func (c *UserClient) Get(ctx context.Context, id int32) (*user.PublicUser, error) {
	if id == 0 {
		return nil, errRequired("id")
	}
	return c.cc.Get(ctx, &user.GetRequest{Id: id})
}

func (c *UserClient) GetList(ctx context.Context, req *user.GetListRequest) (*user.GetListResponse, error) {
	if req == nil {
		req = &user.GetListRequest{}
	}
	return c.cc.GetList(ctx, req)
}
