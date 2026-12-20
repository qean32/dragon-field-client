package client

import (
	"context"

	"google.golang.org/grpc"

	tag "dfclient/gen/api/tag"
)

type TagClient struct {
	cc tag.TagServiceClient
}

func NewTagClient(conn *grpc.ClientConn) *TagClient {
	return &TagClient{cc: tag.NewTagServiceClient(conn)}
}

func (c *TagClient) Create(ctx context.Context, token, name string) (*tag.Tag, error) {
	if name == "" {
		return nil, errRequired("name")
	}
	return c.cc.Create(WithAuth(ctx, token), &tag.CreateRequest{Name: name})
}

func (c *TagClient) GetList(ctx context.Context, req *tag.GetListRequest) (*tag.GetListResponse, error) {
	if req == nil {
		req = &tag.GetListRequest{}
	}
	return c.cc.GetList(ctx, req)
}

func (c *TagClient) Delete(ctx context.Context, token string, id int32) error {
	if id == 0 {
		return errRequired("id")
	}
	_, err := c.cc.Delete(WithAuth(ctx, token), &tag.DeleteRequest{Id: id})
	return err
}
