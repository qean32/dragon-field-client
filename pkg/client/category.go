package client

import (
	"context"

	"google.golang.org/grpc"

	category "dfforge/gen/api/category"
)

type CategoryClient struct {
	cc category.CategoryServiceClient
}

func NewCategoryClient(conn *grpc.ClientConn) *CategoryClient {
	return &CategoryClient{cc: category.NewCategoryServiceClient(conn)}
}

func (c *CategoryClient) Create(ctx context.Context, token, name string) (*category.Category, error) {
	if name == "" {
		return nil, errRequired("name")
	}
	return c.cc.Create(WithAuth(ctx, token), &category.CreateRequest{Name: name})
}

func (c *CategoryClient) Update(ctx context.Context, token string, req *category.UpdateRequest) (*category.Category, error) {
	if req == nil {
		return nil, errNilRequest("UpdateRequest")
	}
	if req.GetId() == 0 {
		return nil, errRequired("id")
	}
	if req.GetName() == "" {
		return nil, errRequired("name")
	}
	return c.cc.Update(WithAuth(ctx, token), req)
}

func (c *CategoryClient) Get(ctx context.Context, id int32) (*category.Category, error) {
	if id == 0 {
		return nil, errRequired("id")
	}
	return c.cc.Get(ctx, &category.GetRequest{Id: id})
}

func (c *CategoryClient) GetList(ctx context.Context, req *category.GetListRequest) (*category.GetListResponse, error) {
	if req == nil {
		req = &category.GetListRequest{}
	}
	return c.cc.GetList(ctx, req)
}

func (c *CategoryClient) Delete(ctx context.Context, token string, id int32) error {
	if id == 0 {
		return errRequired("id")
	}
	_, err := c.cc.Delete(WithAuth(ctx, token), &category.DeleteRequest{Id: id})
	return err
}

func (c *CategoryClient) CreateSub(ctx context.Context, token string, req *category.CreateSubRequest) (*category.SubCategory, error) {
	if req == nil {
		return nil, errNilRequest("CreateSubRequest")
	}
	if req.GetName() == "" {
		return nil, errRequired("name")
	}
	if req.GetCategoryId() == 0 {
		return nil, errRequired("category_id")
	}
	return c.cc.CreateSub(WithAuth(ctx, token), req)
}

func (c *CategoryClient) UpdateSub(ctx context.Context, token string, req *category.UpdateSubRequest) (*category.SubCategory, error) {
	if req == nil {
		return nil, errNilRequest("UpdateSubRequest")
	}
	if req.GetId() == 0 {
		return nil, errRequired("id")
	}
	if req.GetName() == "" {
		return nil, errRequired("name")
	}
	return c.cc.UpdateSub(WithAuth(ctx, token), req)
}

func (c *CategoryClient) GetSub(ctx context.Context, id int32) (*category.SubCategory, error) {
	if id == 0 {
		return nil, errRequired("id")
	}
	return c.cc.GetSub(ctx, &category.GetSubRequest{Id: id})
}

func (c *CategoryClient) DeleteSub(ctx context.Context, token string, id int32) error {
	if id == 0 {
		return errRequired("id")
	}
	_, err := c.cc.DeleteSub(WithAuth(ctx, token), &category.DeleteSubRequest{Id: id})
	return err
}
