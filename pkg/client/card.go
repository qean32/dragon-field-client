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
	if conn == nil {
		panic("NewCardClient: conn is nil")
	}
	return &CardClient{cc: card.NewCardServiceClient(conn)}
}

func (c *CardClient) CreateCard(ctx context.Context, token string, req *card.CreateCardRequest) (*card.Card, error) {
	if req == nil {
		return nil, errNilRequest("CreateCardRequest")
	}
	return c.cc.CreateCard(WithAuth(ctx, token), req)
}

func (c *CardClient) GetCard(ctx context.Context, token string, id int32) (*card.Card, error) {
	if id == 0 {
		return nil, errRequired("id")
	}
	return c.cc.GetCard(WithAuth(ctx, token), &card.GetCardRequest{Id: id})
}

func (c *CardClient) GetCards(ctx context.Context, token string, req *card.GetCardsRequest) (*card.GetCardsResponse, error) {
	if req == nil {
		req = &card.GetCardsRequest{}
	}
	return c.cc.GetCards(WithAuth(ctx, token), req)
}

func (c *CardClient) UpdateCard(ctx context.Context, token string, req *card.UpdateCardRequest) (*card.Card, error) {
	if req == nil {
		return nil, errNilRequest("UpdateCardRequest")
	}
	if req.GetId() == 0 {
		return nil, errRequired("id")
	}
	return c.cc.UpdateCard(WithAuth(ctx, token), req)
}

func (c *CardClient) DeleteCard(ctx context.Context, token string, id int32) error {
	if id == 0 {
		return errRequired("id")
	}
	_, err := c.cc.DeleteCard(WithAuth(ctx, token), &card.DeleteCardRequest{Id: id})
	return err
}
