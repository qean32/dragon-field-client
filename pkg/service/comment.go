package service

import (
	"context"

	"google.golang.org/grpc"

	comment "dfclient/gen/api/comment"
	"dfclient/pkg/client"
	"dfclient/pkg/model"
)

type CommentService struct {
	client *client.CommentClient
	tokens *TokenService
}

func NewCommentService(conn *grpc.ClientConn, tokens *TokenService) *CommentService {
	return &CommentService{client: client.NewCommentClient(conn), tokens: tokens}
}

func (s *CommentService) accessToken() (string, error) {
	token, err := s.tokens.LoadAccess()
	if err != nil {
		return "", toErrDTO(err)
	}
	return token, nil
}

type CreateCommentInput struct {
	CardId  int32             `json:"cardId"`
	Message string            `json:"message"`
	Files   []FileUploadInput `json:"files"`
}

func (s *CommentService) Create(in CreateCommentInput) (model.Comment, error) {
	token, err := s.accessToken()
	if err != nil {
		return model.Comment{}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	files, err := filesFromUploads(in.Files)
	if err != nil {
		return model.Comment{}, toErrDTO(err)
	}

	res, err := s.client.Create(ctx, token, &comment.CreateRequest{
		CardId:  in.CardId,
		Message: in.Message,
		Files:   files,
	})
	if err != nil {
		return model.Comment{}, toErrDTO(err)
	}
	return commentToModel(res), nil
}

func (s *CommentService) Delete(id int32) error {
	token, err := s.accessToken()
	if err != nil {
		return err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.Delete(ctx, token, id))
}
