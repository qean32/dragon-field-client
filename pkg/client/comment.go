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

func (c *CommentClient) CreateComment(ctx context.Context, token string, req *comment.CreateCommentRequest) (*comment.Comment, error) {
	if req == nil {
		return nil, errNilRequest("CreateCommentRequest")
	}
	if req.GetCardId() == 0 {
		return nil, errRequired("card_id")
	}
	return c.cc.CreateComment(WithAuth(ctx, token), req)
}

func (c *CommentClient) DeleteComment(ctx context.Context, token string, id int32) error {
	if id == 0 {
		return errRequired("id")
	}
	_, err := c.cc.DeleteComment(WithAuth(ctx, token), &comment.DeleteCommentRequest{Id: id})
	return err
}
