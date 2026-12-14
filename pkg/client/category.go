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
	if token == "" {
		return nil, errRequired("token")
	}
	if name == "" {
		return nil, errRequired("name")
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
	if token == "" {
		return errRequired("token")
	}
	if id == 0 {
		return errRequired("id")
	}
	_, err := c.cc.DeleteCategory(WithAuth(ctx, token), &category.DeleteCategoryRequest{Id: id})
	return err
}

func (c *CategoryClient) CreateSubCategory(ctx context.Context, token string, req *category.CreateSubCategoryRequest) (*category.SubCategory, error) {
	if token == "" {
		return nil, errRequired("token")
	}
	if req == nil {
		return nil, errNilRequest("CreateSubCategoryRequest")
	}
	if req.GetName() == "" {
		return nil, errRequired("name")
	}
	if req.GetCategoryId() == 0 {
		return nil, errRequired("categoryId")
	}
	return c.cc.CreateSubCategory(WithAuth(ctx, token), req)
}

func (c *CategoryClient) DeleteSubCategory(ctx context.Context, token string, id int32) error {
	if token == "" {
		return errRequired("token")
	}
	if id == 0 {
		return errRequired("id")
	}
	_, err := c.cc.DeleteSubCategory(WithAuth(ctx, token), &category.DeleteSubCategoryRequest{Id: id})
	return err
}
