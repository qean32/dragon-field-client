package client

import (
	"context"

	"google.golang.org/grpc"

	attribute "dfclient/gen/api/attribute"
)

type AttributeClient struct {
	cc attribute.AttributeServiceClient
}

func NewAttributeClient(conn *grpc.ClientConn) *AttributeClient {
	return &AttributeClient{cc: attribute.NewAttributeServiceClient(conn)}
}

func (c *AttributeClient) Create(ctx context.Context, token string, req *attribute.CreateRequest) (*attribute.Attribute, error) {
	if req == nil {
		return nil, errNilRequest("CreateRequest")
	}
	return c.cc.Create(WithAuth(ctx, token), req)
}

func (c *AttributeClient) Get(ctx context.Context, id int32) (*attribute.Attribute, error) {
	if id == 0 {
		return nil, errRequired("id")
	}
	return c.cc.Get(ctx, &attribute.GetRequest{Id: id})
}

func (c *AttributeClient) GetList(ctx context.Context, req *attribute.GetListRequest) (*attribute.GetListResponse, error) {
	if req == nil {
		req = &attribute.GetListRequest{}
	}
	return c.cc.GetList(ctx, req)
}

func (c *AttributeClient) Update(ctx context.Context, token string, req *attribute.UpdateRequest) (*attribute.Attribute, error) {
	if req == nil {
		return nil, errNilRequest("UpdateRequest")
	}
	if req.GetId() == 0 {
		return nil, errRequired("id")
	}
	return c.cc.Update(WithAuth(ctx, token), req)
}

func (c *AttributeClient) Delete(ctx context.Context, token string, id int32) error {
	if id == 0 {
		return errRequired("id")
	}
	_, err := c.cc.Delete(WithAuth(ctx, token), &attribute.DeleteRequest{Id: id})
	return err
}

func (c *AttributeClient) CreatePattern(ctx context.Context, token string, req *attribute.CreatePatternRequest) (*attribute.AttributePattern, error) {
	if req == nil {
		return nil, errNilRequest("CreatePatternRequest")
	}
	return c.cc.CreatePattern(WithAuth(ctx, token), req)
}

func (c *AttributeClient) GetPattern(ctx context.Context, id int32) (*attribute.AttributePattern, error) {
	if id == 0 {
		return nil, errRequired("id")
	}
	return c.cc.GetPattern(ctx, &attribute.GetPatternRequest{Id: id})
}

func (c *AttributeClient) GetPatternList(ctx context.Context, req *attribute.GetPatternListRequest) (*attribute.GetPatternListResponse, error) {
	if req == nil {
		req = &attribute.GetPatternListRequest{}
	}
	return c.cc.GetPatternList(ctx, req)
}

func (c *AttributeClient) UpdatePattern(ctx context.Context, token string, req *attribute.UpdatePatternRequest) (*attribute.AttributePattern, error) {
	if req == nil {
		return nil, errNilRequest("UpdatePatternRequest")
	}
	if req.GetId() == 0 {
		return nil, errRequired("id")
	}
	return c.cc.UpdatePattern(WithAuth(ctx, token), req)
}

func (c *AttributeClient) DeletePattern(ctx context.Context, token string, id int32) error {
	if id == 0 {
		return errRequired("id")
	}
	_, err := c.cc.DeletePattern(WithAuth(ctx, token), &attribute.DeletePatternRequest{Id: id})
	return err
}
