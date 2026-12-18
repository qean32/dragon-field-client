package service

import (
	"context"

	"google.golang.org/grpc"

	category "dfclient/gen/api/category"
	"dfclient/pkg/client"
	"dfclient/pkg/model"
)

type CategoryService struct {
	baseService
	client *client.CategoryClient
}

func NewCategoryService(conn *grpc.ClientConn, tokens *TokenService) *CategoryService {
	return &CategoryService{
		baseService: baseService{tokens: tokens},
		client:      client.NewCategoryClient(conn),
	}
}

func (s *CategoryService) CreateCategory(name string) (model.Category, error) {
	return s.execT(true, func(ctx context.Context, token string) (model.Category, error) {
		res, err := s.client.CreateCategory(ctx, token, name)
		if err != nil {
			return model.Category{}, err
		}
		return categoryToModel(res), nil
	})
}

type CategoryListResult struct {
	Categories []model.Category `json:"categories"`
}

type SubCategoryListResult struct {
	SubCategories []model.SubCategory `json:"subCategories"`
}

func (s *CategoryService) GetCategories() (CategoryListResult, error) {
	return s.execT(false, func(ctx context.Context, token string) (CategoryListResult, error) {
		res, err := s.client.GetCategories(ctx, token, &category.GetCategoriesRequest{})
		if err != nil {
			return CategoryListResult{Categories: make([]model.Category, 0)}, err
		}

		out := make([]model.Category, 0, len(res.GetData()))
		for _, c := range res.GetData() {
			out = append(out, categoryToModel(c))
		}
		return CategoryListResult{Categories: out}, nil
	})
}

func (s *CategoryService) DeleteCategory(id int32) error {
	return s.exec(true, func(ctx context.Context, token string) error {
		return s.client.DeleteCategory(ctx, token, id)
	})
}

func (s *CategoryService) CreateSubCategory(categoryId int32, name string) (model.SubCategory, error) {
	return s.execT(true, func(ctx context.Context, token string) (model.SubCategory, error) {
		res, err := s.client.CreateSubCategory(ctx, token, &category.CreateSubCategoryRequest{
			CategoryId: categoryId,
			Name:       name,
		})
		if err != nil {
			return model.SubCategory{}, err
		}
		return subCategoryToModel(res), nil
	})
}

func (s *CategoryService) DeleteSubCategory(id int32) error {
	return s.exec(true, func(ctx context.Context, token string) error {
		return s.client.DeleteSubCategory(ctx, token, id)
	})
}
