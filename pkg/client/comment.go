package client

import (
	"context"

	"google.golang.org/grpc"

	comment "dfclient/gen/api/comment"
)

type CommentClient struct {
	cc comment.CommentServiceClient
}

func NewCommentClient(conn *grpc.ClientConn) *CommentClient {
	return &CommentClient{cc: comment.NewCommentServiceClient(conn)}
}

func (c *CommentClient) Create(ctx context.Context, token string, req *comment.CreateRequest) (*comment.Comment, error) {
	if req == nil {
		return nil, errNilRequest("CreateRequest")
	}
	if req.GetCardId() == 0 {
		return nil, errRequired("card_id")
	}
	return c.cc.Create(WithAuth(ctx, token), req)
}

func (c *CommentClient) Delete(ctx context.Context, token string, id int32) error {
	if id == 0 {
		return errRequired("id")
	}
	_, err := c.cc.Delete(WithAuth(ctx, token), &comment.DeleteRequest{Id: id})
	return err
}
