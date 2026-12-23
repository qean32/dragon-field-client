package client

import (
	"context"

	"google.golang.org/grpc"

	complited "dfclient/gen/api/complited"
)

type ComplitedClient struct {
	cc complited.ComplitedServiceClient
}

func NewComplitedClient(conn *grpc.ClientConn) *ComplitedClient {
	return &ComplitedClient{cc: complited.NewComplitedServiceClient(conn)}
}

func (c *ComplitedClient) Create(ctx context.Context, token string, req *complited.CreateRequest) (*complited.ComplitedAttributePattern, error) {
	if req == nil {
		return nil, errNilRequest("CreateRequest")
	}
	return c.cc.Create(WithAuth(ctx, token), req)
}

func (c *ComplitedClient) Get(ctx context.Context, id int32) (*complited.ComplitedAttributePattern, error) {
	if id == 0 {
		return nil, errRequired("id")
	}
	return c.cc.Get(ctx, &complited.GetRequest{Id: id})
}

func (c *ComplitedClient) GetList(ctx context.Context, token string, req *complited.GetListRequest) (*complited.GetListResponse, error) {
	if req == nil {
		req = &complited.GetListRequest{}
	}
	return c.cc.GetList(ctx, req)
}

func (c *ComplitedClient) Update(ctx context.Context, token string, req *complited.UpdateRequest) (*complited.ComplitedAttributePattern, error) {
	if req == nil {
		return nil, errNilRequest("UpdateRequest")
	}
	if req.GetId() == 0 {
		return nil, errRequired("id")
	}
	return c.cc.Update(WithAuth(ctx, token), req)
}

func (c *ComplitedClient) Delete(ctx context.Context, token string, id int32) error {
	if id == 0 {
		return errRequired("id")
	}
	_, err := c.cc.Delete(WithAuth(ctx, token), &complited.DeleteRequest{Id: id})
	return err
}
