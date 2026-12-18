package service

import (
	"context"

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
	return s.execT(true, func(ctx context.Context, token string) (model.Tag, error) {
		res, err := s.client.CreateTag(ctx, token, name)
		if err != nil {
			return model.Tag{}, err
		}
		return tagToModel(res), nil
	})
}

type TagListResult struct {
	Tags []model.Tag `json:"tags"`
}

func (s *TagService) GetTags(search *string) (TagListResult, error) {
	return s.execT(false, func(ctx context.Context, token string) (TagListResult, error) {
		req := &tag.GetTagsRequest{}
		if search != nil && *search != "" {
			req.Search = search
		}

		res, err := s.client.GetTags(ctx, token, req)
		if err != nil {
			return TagListResult{Tags: make([]model.Tag, 0)}, err
		}

		data := res.GetData()
		out := TagListResult{
			Tags: make([]model.Tag, 0, len(data)),
		}
		for _, t := range data {
			out.Tags = append(out.Tags, tagToModel(t))
		}
		return out, nil
	})
}

func (s *TagService) DeleteTag(id int32) error {
	return s.exec(true, func(ctx context.Context, token string) error {
		return s.client.DeleteTag(ctx, token, id)
	})
}
