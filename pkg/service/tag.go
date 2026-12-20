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

func (s *TagService) CreateTag(name string) (model.Tag, error) {
	token, err := s.accessToken()
	if err != nil {
		return model.Tag{}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.CreateTag(ctx, token, name)
	if err != nil {
		return model.Tag{}, toErrDTO(err)
	}
	return tagToModel(res), nil
}

type TagListResult struct {
	Tags []model.Tag `json:"tags"`
}

func (s *TagService) GetTags(search *string) (TagListResult, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	req := &tag.GetTagsRequest{}
	if search != nil && *search != "" {
		req.Search = search
	}

	res, err := s.client.GetTags(ctx, req)
	if err != nil {
		return TagListResult{Tags: make([]model.Tag, 0)}, toErrDTO(err)
	}

	data := res.GetData()
	out := TagListResult{
		Tags: make([]model.Tag, 0, len(data)),
	}
	for _, t := range data {
		out.Tags = append(out.Tags, tagToModel(t))
	}
	return out, nil
}

func (s *TagService) DeleteTag(id int32) error {
	token, err := s.accessToken()
	if err != nil {
		return err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.DeleteTag(ctx, token, id))
}
