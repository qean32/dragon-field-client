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
	return &StatClient{cc: stat.NewStatServiceClient(conn)}
}

func (c *StatClient) CreateStat(ctx context.Context, token string, req *stat.CreateStatRequest) (*stat.Stat, error) {
	if req == nil {
		return nil, errNilRequest("CreateStatRequest")
	}
	return c.cc.CreateStat(WithAuth(ctx, token), req)
}

func (c *StatClient) GetStat(ctx context.Context, id int32) (*stat.Stat, error) {
	if id == 0 {
		return nil, errRequired("id")
	}
	return c.cc.GetStat(ctx, &stat.GetStatRequest{Id: id})
}

func (c *StatClient) GetStats(ctx context.Context, req *stat.GetStatsRequest) (*stat.GetStatsResponse, error) {
	if req == nil {
		req = &stat.GetStatsRequest{}
	}
	return c.cc.GetStats(ctx, req)
}

func (c *StatClient) UpdateStat(ctx context.Context, token string, req *stat.UpdateStatRequest) (*stat.Stat, error) {
	if req == nil {
		return nil, errNilRequest("UpdateStatRequest")
	}
	if req.GetId() == 0 {
		return nil, errRequired("id")
	}
	return c.cc.UpdateStat(WithAuth(ctx, token), req)
}

func (c *StatClient) DeleteStat(ctx context.Context, token string, id int32) error {
	if id == 0 {
		return errRequired("id")
	}
	_, err := c.cc.DeleteStat(WithAuth(ctx, token), &stat.DeleteStatRequest{Id: id})
	return err
}

func (c *StatClient) CreateStatKit(ctx context.Context, token string, req *stat.CreateStatKitRequest) (*stat.StatKit, error) {
	if req == nil {
		return nil, errNilRequest("CreateStatKitRequest")
	}
	return c.cc.CreateStatKit(WithAuth(ctx, token), req)
}

func (c *StatClient) GetStatKit(ctx context.Context, id int32) (*stat.StatKit, error) {
	if id == 0 {
		return nil, errRequired("id")
	}
	return c.cc.GetStatKit(ctx, &stat.GetStatKitRequest{Id: id})
}

func (c *StatClient) GetStatKits(ctx context.Context, req *stat.GetStatKitsRequest) (*stat.GetStatKitsResponse, error) {
	if req == nil {
		req = &stat.GetStatKitsRequest{}
	}
	return c.cc.GetStatKits(ctx, req)
}

func (c *StatClient) UpdateStatKit(ctx context.Context, token string, req *stat.UpdateStatKitRequest) (*stat.StatKit, error) {
	if req == nil {
		return nil, errNilRequest("UpdateStatKitRequest")
	}
	if req.GetId() == 0 {
		return nil, errRequired("id")
	}
	return c.cc.UpdateStatKit(WithAuth(ctx, token), req)
}

func (c *StatClient) DeleteStatKit(ctx context.Context, token string, id int32) error {
	if id == 0 {
		return errRequired("id")
	}
	_, err := c.cc.DeleteStatKit(WithAuth(ctx, token), &stat.DeleteStatKitRequest{Id: id})
	return err
}
