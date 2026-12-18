package client

import (
	"context"

	"google.golang.org/grpc"

	category "dfclient/gen/api/category"
)

type CategoryClient struct {
	cc category.CategoryServiceClient
}

func NewCategoryClient(conn *grpc.ClientConn) *CategoryClient {
	if conn == nil {
		panic("NewCategoryClient: conn is nil")
	}
	return &CategoryClient{cc: category.NewCategoryServiceClient(conn)}
}

func (c *CategoryClient) CreateCategory(ctx context.Context, token, name string) (*category.Category, error) {
	if err := requireNonEmpty(token, "token"); err != nil {
		return nil, err
	}
	if err := requireNonEmpty(name, "name"); err != nil {
		return nil, err
	}
	return c.cc.CreateCategory(WithAuth(ctx, token), &category.CreateCategoryRequest{Name: name})
}

func (c *CategoryClient) GetCategories(ctx context.Context, token string, req *category.GetCategoriesRequest) (*category.GetCategoriesResponse, error) {
	if req == nil {
		req = &category.GetCategoriesRequest{}
	}
	return c.cc.GetCategories(WithAuth(ctx, token), req)
}

func (c *CategoryClient) DeleteCategory(ctx context.Context, token string, id int32) error {
	if err := requireNonEmpty(token, "token"); err != nil {
		return err
	}
	if err := requirePositiveID(id, "id"); err != nil {
		return err
	}
	_, err := c.cc.DeleteCategory(WithAuth(ctx, token), &category.DeleteCategoryRequest{Id: id})
	return err
}

func (c *CategoryClient) CreateSubCategory(ctx context.Context, token string, req *category.CreateSubCategoryRequest) (*category.SubCategory, error) {
	if err := requireNonEmpty(token, "token"); err != nil {
		return nil, err
	}
	if err := requireNonNilRequest(req, "CreateSubCategoryRequest"); err != nil {
		return nil, err
	}
	if err := requireNonEmpty(req.GetName(), "name"); err != nil {
		return nil, err
	}
	if err := requirePositiveID(req.GetCategoryId(), "categoryId"); err != nil {
		return nil, err
	}
	return c.cc.CreateSubCategory(WithAuth(ctx, token), req)
}

func (c *CategoryClient) DeleteSubCategory(ctx context.Context, token string, id int32) error {
	if err := requireNonEmpty(token, "token"); err != nil {
		return err
	}
	if err := requirePositiveID(id, "id"); err != nil {
		return err
	}
	_, err := c.cc.DeleteSubCategory(WithAuth(ctx, token), &category.DeleteSubCategoryRequest{Id: id})
	return err
}
