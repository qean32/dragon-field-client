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

func (s *CommentService) CreateComment(in CreateCommentInput) (model.Comment, error) {
	token, err := s.accessToken()
	if err != nil {
		return model.Comment{}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	files, err := filesFromCommentUploads(in.Files)
	if err != nil {
		return model.Comment{}, toErrDTO(err)
	}

	res, err := s.client.CreateComment(ctx, token, &comment.CreateCommentRequest{
		CardId:  in.CardId,
		Message: in.Message,
		Files:   files,
	})
	if err != nil {
		return model.Comment{}, toErrDTO(err)
	}
	return commentToModel(res), nil
}

func (s *CommentService) DeleteComment(id int32) error {
	token, err := s.accessToken()
	if err != nil {
		return err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.DeleteComment(ctx, token, id))
}

type CreateCommentInput struct {
	CardId  int32             `json:"cardId"`
	Message string            `json:"message"`
	Files   []FileUploadInput `json:"files"`
}

func fileFromCommentUpload(f *FileUploadInput) (*comment.FileUpload, error) {
	if f == nil {
		return nil, nil
	}
	if f.Filename == "" {
		return nil, errInvalidFile("filename required")
	}
	if len(f.Content) == 0 {
		return nil, errInvalidFile("content required")
	}
	return &comment.FileUpload{
		Filename: f.Filename,
		MimeType: f.MimeType,
		Content:  f.Content,
	}, nil
}

func filesFromCommentUploads(files []FileUploadInput) ([]*comment.FileUpload, error) {
	if len(files) == 0 {
		return nil, nil
	}
	out := make([]*comment.FileUpload, 0, len(files))
	for i := range files {
		f, err := fileFromCommentUpload(&files[i])
		if err != nil {
			return nil, err
		}
		out = append(out, f)
	}
	return out, nil
}
