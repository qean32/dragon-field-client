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
	if conn == nil {
		panic("NewCommentClient: conn is nil")
	}
	return &CommentClient{cc: comment.NewCommentServiceClient(conn)}
}

func (c *CommentClient) CreateComment(ctx context.Context, token string, req *comment.CreateCommentRequest) (*comment.Comment, error) {
	if token == "" {
		return nil, errRequired("token")
	}
	if req == nil {
		return nil, errNilRequest("CreateCommentRequest")
	}
	if req.GetCardId() == 0 {
		return nil, errRequired("cardId")
	}
	if req.GetMessage() == "" {
		return nil, errRequired("message")
	}
	return c.cc.CreateComment(WithAuth(ctx, token), req)
}

func (c *CommentClient) DeleteComment(ctx context.Context, token string, id int32) error {
	if token == "" {
		return errRequired("token")
	}
	if id == 0 {
		return errRequired("id")
	}
	_, err := c.cc.DeleteComment(WithAuth(ctx, token), &comment.DeleteCommentRequest{Id: id})
	return err
}
