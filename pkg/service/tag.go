package service

import (
	"google.golang.org/grpc"

	tag "dfclient/gen/api/tag"
	"dfclient/pkg/client"
	"dfclient/pkg/model"
)

type TagService struct {
	baseService
	client *client.TagClient
}

func NewTagService(conn *grpc.ClientConn, tokens *TokenService) *TagService {
	return &TagService{
		baseService: baseService{tokens: tokens},
		client:      client.NewTagClient(conn),
	}
}

func (s *TagService) CreateTag(name string) (model.Tag, error) {
	token, err := s.accessToken()
	if err != nil {
		return model.Tag{}, err
	}

	ctx, cancel := s.ctx()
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
	token := s.accessTokenOptional()
	ctx, cancel := s.ctx()
	defer cancel()

	req := &tag.GetTagsRequest{}
	if search != nil && *search != "" {
		req.Search = search
	}

	res, err := s.client.GetTags(ctx, token, req)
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

	ctx, cancel := s.ctx()
	defer cancel()
	return toErrDTO(s.client.DeleteTag(ctx, token, id))
}
