package service

import (
	"context"

	"google.golang.org/grpc"

	category "dfclient/gen/api/category"
	"dfclient/pkg/client"
	"dfclient/pkg/model"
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

func (s *CategoryService) CreateCategory(name string) (model.Category, error) {
	token, err := s.accessToken()
	if err != nil {
		return model.Category{}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.CreateCategory(ctx, token, name)
	if err != nil {
		return model.Category{}, toErrDTO(err)
	}
	return categoryToModel(res), nil
}

type CategoryListResult struct {
	Categories []model.Category `json:"categories"`
}

type SubCategoryListResult struct {
	SubCategories []model.SubCategory `json:"subCategories"`
}

func (s *CategoryService) GetCategories() (CategoryListResult, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.GetCategories(ctx, &category.GetCategoriesRequest{})
	if err != nil {
		return CategoryListResult{Categories: make([]model.Category, 0)}, toErrDTO(err)
	}

	out := make([]model.Category, 0, len(res.GetData()))
	for _, c := range res.GetData() {
		out = append(out, categoryToModel(c))
	}
	return CategoryListResult{Categories: out}, nil
}

func (s *CategoryService) DeleteCategory(id int32) error {
	token, err := s.accessToken()
	if err != nil {
		return err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.DeleteCategory(ctx, token, id))
}

func (s *CategoryService) CreateSubCategory(categoryId int32, name string) (model.SubCategory, error) {
	token, err := s.accessToken()
	if err != nil {
		return model.SubCategory{}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.CreateSubCategory(ctx, token, &category.CreateSubCategoryRequest{
		CategoryId: categoryId,
		Name:       name,
	})
	if err != nil {
		return model.SubCategory{}, toErrDTO(err)
	}
	return subCategoryToModel(res), nil
}

func (s *CategoryService) DeleteSubCategory(id int32) error {
	token, err := s.accessToken()
	if err != nil {
		return err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.DeleteSubCategory(ctx, token, id))
}
