package service

import (
	"context"

	"google.golang.org/grpc"

	tag "dfclient/gen/api/tag"
	"dfclient/pkg/client"
	"dfclient/pkg/model"
)

type TagService struct {
	client *client.TagClient
	tokens *TokenService
}

func NewTagService(conn *grpc.ClientConn, tokens *TokenService) *TagService {
	return &TagService{client: client.NewTagClient(conn), tokens: tokens}
}

func (s *TagService) accessToken() (string, error) {
	token, err := s.tokens.LoadAccess()
	if err != nil {
		return "", toErrDTO(err)
	}
	return token, nil
}

func (s *TagService) Create(name string) (model.Tag, error) {
	token, err := s.accessToken()
	if err != nil {
		return model.Tag{}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.Create(ctx, token, name)
	if err != nil {
		return model.Tag{}, toErrDTO(err)
	}
	return tagToModel(res), nil
}

func (s *TagService) GetList(search *string) (ListResult, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	req := &tag.GetListRequest{}
	if search != nil && *search != "" {
		req.Search = search
	}

	res, err := s.client.GetList(ctx, req)
	if err != nil {
		return ListResult{Data: make([]any, 0)}, toErrDTO(err)
	}

	data := res.GetData()
	out := ListResult{
		Data: make([]any, 0, len(data)),
	}
	for _, t := range data {
		out.Data = append(out.Data, tagToModel(t))
	}
	return out, nil
}

func (s *TagService) Delete(id int32) error {
	token, err := s.accessToken()
	if err != nil {
		return err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.Delete(ctx, token, id))
}
