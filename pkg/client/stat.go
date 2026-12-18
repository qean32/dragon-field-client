package client

import (
	"context"

	"google.golang.org/grpc"

	stat "dfclient/gen/api/stat"
)

type StatClient struct {
	cc stat.StatServiceClient
}

func NewStatClient(conn *grpc.ClientConn) *StatClient {
	if conn == nil {
		panic("NewStatClient: conn is nil")
	}
	return &StatClient{cc: stat.NewStatServiceClient(conn)}
}

func (c *StatClient) CreateStat(ctx context.Context, token string, req *stat.CreateStatRequest) (*stat.Stat, error) {
	if err := requireNonEmpty(token, "token"); err != nil {
		return nil, err
	}
	if err := requireNonNilRequest(req, "CreateStatRequest"); err != nil {
		return nil, err
	}
	if err := requireNonEmpty(req.GetName(), "name"); err != nil {
		return nil, err
	}
	if err := requireNonEmpty(req.GetFormula(), "formula"); err != nil {
		return nil, err
	}
	return c.cc.CreateStat(WithAuth(ctx, token), req)
}

func (c *StatClient) GetStat(ctx context.Context, token string, id int32) (*stat.Stat, error) {
	if err := requirePositiveID(id, "id"); err != nil {
		return nil, err
	}
	return c.cc.GetStat(WithAuth(ctx, token), &stat.GetStatRequest{Id: id})
}

func (c *StatClient) GetStats(ctx context.Context, token string, req *stat.GetStatsRequest) (*stat.GetStatsResponse, error) {
	if req == nil {
		req = &stat.GetStatsRequest{}
	}
	return c.cc.GetStats(WithAuth(ctx, token), req)
}

func (c *StatClient) UpdateStat(ctx context.Context, token string, req *stat.UpdateStatRequest) (*stat.Stat, error) {
	if err := requireNonEmpty(token, "token"); err != nil {
		return nil, err
	}
	if err := requireNonNilRequest(req, "UpdateStatRequest"); err != nil {
		return nil, err
	}
	if err := requirePositiveID(req.GetId(), "id"); err != nil {
		return nil, err
	}
	return c.cc.UpdateStat(WithAuth(ctx, token), req)
}

func (c *StatClient) DeleteStat(ctx context.Context, token string, id int32) error {
	if err := requireNonEmpty(token, "token"); err != nil {
		return err
	}
	if err := requirePositiveID(id, "id"); err != nil {
		return err
	}
	_, err := c.cc.DeleteStat(WithAuth(ctx, token), &stat.DeleteStatRequest{Id: id})
	return err
}

func (c *StatClient) CreateStatKit(ctx context.Context, token string, req *stat.CreateStatKitRequest) (*stat.StatKit, error) {
	if err := requireNonEmpty(token, "token"); err != nil {
		return nil, err
	}
	if err := requireNonNilRequest(req, "CreateStatKitRequest"); err != nil {
		return nil, err
	}
	if err := requireNonEmpty(req.GetName(), "name"); err != nil {
		return nil, err
	}
	return c.cc.CreateStatKit(WithAuth(ctx, token), req)
}

func (c *StatClient) GetStatKit(ctx context.Context, token string, id int32) (*stat.StatKit, error) {
	if err := requirePositiveID(id, "id"); err != nil {
		return nil, err
	}
	return c.cc.GetStatKit(WithAuth(ctx, token), &stat.GetStatKitRequest{Id: id})
}

func (c *StatClient) GetStatKits(ctx context.Context, token string, req *stat.GetStatKitsRequest) (*stat.GetStatKitsResponse, error) {
	if req == nil {
		req = &stat.GetStatKitsRequest{}
	}
	return c.cc.GetStatKits(WithAuth(ctx, token), req)
}

func (c *StatClient) UpdateStatKit(ctx context.Context, token string, req *stat.UpdateStatKitRequest) (*stat.StatKit, error) {
	if err := requireNonEmpty(token, "token"); err != nil {
		return nil, err
	}
	if err := requireNonNilRequest(req, "UpdateStatKitRequest"); err != nil {
		return nil, err
	}
	if err := requirePositiveID(req.GetId(), "id"); err != nil {
		return nil, err
	}
	return c.cc.UpdateStatKit(WithAuth(ctx, token), req)
}

func (c *StatClient) DeleteStatKit(ctx context.Context, token string, id int32) error {
	if err := requireNonEmpty(token, "token"); err != nil {
		return err
	}
	if err := requirePositiveID(id, "id"); err != nil {
		return err
	}
	_, err := c.cc.DeleteStatKit(WithAuth(ctx, token), &stat.DeleteStatKitRequest{Id: id})
	return err
}
