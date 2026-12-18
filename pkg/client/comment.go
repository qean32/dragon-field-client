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
	if err := requireNonEmpty(token, "token"); err != nil {
		return nil, err
	}
	if err := requireNonNilRequest(req, "CreateCommentRequest"); err != nil {
		return nil, err
	}
	if err := requirePositiveID(req.GetCardId(), "cardId"); err != nil {
		return nil, err
	}
	if err := requireNonEmpty(req.GetMessage(), "message"); err != nil {
		return nil, err
	}
	return c.cc.CreateComment(WithAuth(ctx, token), req)
}

func (c *CommentClient) DeleteComment(ctx context.Context, token string, id int32) error {
	if err := requireNonEmpty(token, "token"); err != nil {
		return err
	}
	if err := requirePositiveID(id, "id"); err != nil {
		return err
	}
	_, err := c.cc.DeleteComment(WithAuth(ctx, token), &comment.DeleteCommentRequest{Id: id})
	return err
}
