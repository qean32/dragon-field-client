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
	if token == "" {
		return nil, errRequired("token")
	}
	if req == nil {
		return nil, errNilRequest("CreateStatRequest")
	}
	if req.GetName() == "" {
		return nil, errRequired("name")
	}
	if req.GetFormula() == "" {
		return nil, errRequired("formula")
	}
	return c.cc.CreateStat(WithAuth(ctx, token), req)
}

func (c *StatClient) GetStat(ctx context.Context, token string, id int32) (*stat.Stat, error) {
	if id == 0 {
		return nil, errRequired("id")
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
	if token == "" {
		return nil, errRequired("token")
	}
	if req == nil {
		return nil, errNilRequest("UpdateStatRequest")
	}
	if req.GetId() == 0 {
		return nil, errRequired("id")
	}
	return c.cc.UpdateStat(WithAuth(ctx, token), req)
}

func (c *StatClient) DeleteStat(ctx context.Context, token string, id int32) error {
	if token == "" {
		return errRequired("token")
	}
	if id == 0 {
		return errRequired("id")
	}
	_, err := c.cc.DeleteStat(WithAuth(ctx, token), &stat.DeleteStatRequest{Id: id})
	return err
}

func (c *StatClient) CreateStatKit(ctx context.Context, token string, req *stat.CreateStatKitRequest) (*stat.StatKit, error) {
	if token == "" {
		return nil, errRequired("token")
	}
	if req == nil {
		return nil, errNilRequest("CreateStatKitRequest")
	}
	if req.GetName() == "" {
		return nil, errRequired("name")
	}
	return c.cc.CreateStatKit(WithAuth(ctx, token), req)
}

func (c *StatClient) GetStatKit(ctx context.Context, token string, id int32) (*stat.StatKit, error) {
	if id == 0 {
		return nil, errRequired("id")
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
	if token == "" {
		return nil, errRequired("token")
	}
	if req == nil {
		return nil, errNilRequest("UpdateStatKitRequest")
	}
	if req.GetId() == 0 {
		return nil, errRequired("id")
	}
	return c.cc.UpdateStatKit(WithAuth(ctx, token), req)
}

func (c *StatClient) DeleteStatKit(ctx context.Context, token string, id int32) error {
	if token == "" {
		return errRequired("token")
	}
	if id == 0 {
		return errRequired("id")
	}
	_, err := c.cc.DeleteStatKit(WithAuth(ctx, token), &stat.DeleteStatKitRequest{Id: id})
	return err
}
