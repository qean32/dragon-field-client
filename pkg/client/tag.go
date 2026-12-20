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

func (c *TagClient) CreateTag(ctx context.Context, token, name string) (*tag.Tag, error) {
	if name == "" {
		return nil, errRequired("name")
	}
	return c.cc.CreateTag(WithAuth(ctx, token), &tag.CreateTagRequest{Name: name})
}

func (c *TagClient) GetTags(ctx context.Context, req *tag.GetTagsRequest) (*tag.GetTagsResponse, error) {
	if req == nil {
		req = &tag.GetTagsRequest{}
	}
	return c.cc.GetTags(ctx, req)
}

func (c *TagClient) DeleteTag(ctx context.Context, token string, id int32) error {
	if id == 0 {
		return errRequired("id")
	}
	_, err := c.cc.DeleteTag(WithAuth(ctx, token), &tag.DeleteTagRequest{Id: id})
	return err
}
