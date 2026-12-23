package client

import (
	"context"

	"google.golang.org/grpc"

	card "dfclient/gen/api/card"
)

type CardClient struct {
	cc card.CardServiceClient
}

func NewCardClient(conn *grpc.ClientConn) *CardClient {
	return &CardClient{cc: card.NewCardServiceClient(conn)}
}

func (c *CardClient) Create(ctx context.Context, token string, req *card.CreateRequest) (*card.Card, error) {
	if req == nil {
		return nil, errNilRequest("CreateRequest")
	}
	return c.cc.Create(WithAuth(ctx, token), req)
}

func (c *CardClient) Get(ctx context.Context, id int32) (*card.Card, error) {
	if id == 0 {
		return nil, errRequired("id")
	}
	return c.cc.Get(ctx, &card.GetRequest{Id: id})
}

func (c *CardClient) GetList(ctx context.Context, token string, req *card.GetListRequest) (*card.GetListResponse, error) {
	if req == nil {
		req = &card.GetListRequest{}
	}
	return c.cc.GetList(ctx, req)
}

func (c *CardClient) Update(ctx context.Context, token string, req *card.UpdateRequest) (*card.Card, error) {
	if req == nil {
		return nil, errNilRequest("UpdateRequest")
	}
	if req.GetId() == 0 {
		return nil, errRequired("id")
	}
	return c.cc.Update(WithAuth(ctx, token), req)
}

func (c *CardClient) Delete(ctx context.Context, token string, id int32) error {
	if id == 0 {
		return errRequired("id")
	}
	_, err := c.cc.Delete(WithAuth(ctx, token), &card.DeleteRequest{Id: id})
	return err
}
