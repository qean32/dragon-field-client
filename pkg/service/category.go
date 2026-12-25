package service

import (
	"context"

	"google.golang.org/grpc"

	category "dfforge/gen/api/category"
	"dfforge/pkg/client"
	"dfforge/pkg/model"
)

type CategoryService struct {
	client *client.CategoryClient
	tokens *TokenService
}

func NewCategoryService(conn *grpc.ClientConn, tokens *TokenService) *CategoryService {
	return &CategoryService{client: client.NewCategoryClient(conn), tokens: tokens}
}

func (s *CategoryService) accessToken() (string, error) {
	token, err := s.tokens.LoadAccess()
	if err != nil {
		return "", toErrDTO(err)
	}
	return token, nil
}

func (s *CategoryService) Create(name string) (model.Category, error) {
	token, err := s.accessToken()
	if err != nil {
		return model.Category{}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.Create(ctx, token, name)
	if err != nil {
		return model.Category{}, toErrDTO(err)
	}
	return categoryToModel(res), nil
}

func (s *CategoryService) Update(id int32, name string, attributePatternId *int32) (model.Category, error) {
	token, err := s.accessToken()
	if err != nil {
		return model.Category{}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.Update(ctx, token, &category.UpdateRequest{
		Id:                 id,
		Name:               name,
		attributePatternId: attributePatternId,
	})
	if err != nil {
		return model.Category{}, toErrDTO(err)
	}
	return categoryToModel(res), nil
}

func (s *CategoryService) Get(id int32) (model.Category, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.Get(ctx, id)
	if err != nil {
		return model.Category{}, toErrDTO(err)
	}
	return categoryToModel(res), nil
}

func (s *CategoryService) GetList() (ListResult, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.GetList(ctx, &category.GetListRequest{})
	if err != nil {
		return ListResult{Data: make([]any, 0)}, toErrDTO(err)
	}

	out := make([]any, 0, len(res.GetData()))
	for _, c := range res.GetData() {
		out = append(out, categoryToModel(c))
	}
	return ListResult{Data: out}, nil
}

func (s *CategoryService) Delete(id int32) error {
	token, err := s.accessToken()
	if err != nil {
		return err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.Delete(ctx, token, id))
}

func (s *CategoryService) CreateSub(categoryId int32, name string) (model.SubCategory, error) {
	token, err := s.accessToken()
	if err != nil {
		return model.SubCategory{}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.CreateSub(ctx, token, &category.CreateSubRequest{
		CategoryId: categoryId,
		Name:       name,
	})
	if err != nil {
		return model.SubCategory{}, toErrDTO(err)
	}
	return subCategoryToModel(res), nil
}

func (s *CategoryService) UpdateSub(id int32, name string) (model.SubCategory, error) {
	token, err := s.accessToken()
	if err != nil {
		return model.SubCategory{}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.UpdateSub(ctx, token, &category.UpdateSubRequest{
		Id:   id,
		Name: name,
	})
	if err != nil {
		return model.SubCategory{}, toErrDTO(err)
	}
	return subCategoryToModel(res), nil
}

func (s *CategoryService) GetSub(id int32) (model.SubCategory, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.GetSub(ctx, id)
	if err != nil {
		return model.SubCategory{}, toErrDTO(err)
	}
	return subCategoryToModel(res), nil
}

func (s *CategoryService) DeleteSub(id int32) error {
	token, err := s.accessToken()
	if err != nil {
		return err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.DeleteSub(ctx, token, id))
}
