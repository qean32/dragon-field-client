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
	if conn == nil {
		panic("NewTagClient: conn is nil")
	}
	return &TagClient{cc: tag.NewTagServiceClient(conn)}
}

func (c *TagClient) CreateTag(ctx context.Context, token, name string) (*tag.Tag, error) {
	if err := requireNonEmpty(token, "token"); err != nil {
		return nil, err
	}
	if err := requireNonEmpty(name, "name"); err != nil {
		return nil, err
	}
	return c.cc.CreateTag(WithAuth(ctx, token), &tag.CreateTagRequest{Name: name})
}

func (c *TagClient) GetTags(ctx context.Context, token string, req *tag.GetTagsRequest) (*tag.GetTagsResponse, error) {
	if req == nil {
		req = &tag.GetTagsRequest{}
	}
	return c.cc.GetTags(WithAuth(ctx, token), req)
}

func (c *TagClient) DeleteTag(ctx context.Context, token string, id int32) error {
	if err := requireNonEmpty(token, "token"); err != nil {
		return err
	}
	if err := requirePositiveID(id, "id"); err != nil {
		return err
	}
	_, err := c.cc.DeleteTag(WithAuth(ctx, token), &tag.DeleteTagRequest{Id: id})
	return err
}
