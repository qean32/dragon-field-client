package service

import (
	"context"

	"google.golang.org/grpc"

	complited "dfclient/gen/api/complited"
	"dfclient/pkg/client"
	"dfclient/pkg/model"
)

type ComplitedService struct {
	client *client.ComplitedClient
	tokens *TokenService
}

func NewComplitedService(conn *grpc.ClientConn, tokens *TokenService) *ComplitedService {
	return &ComplitedService{client: client.NewComplitedClient(conn), tokens: tokens}
}

func (s *ComplitedService) accessToken() (string, error) {
	token, err := s.tokens.LoadAccess()
	if err != nil {
		return "", toErrDTO(err)
	}
	return token, nil
}

func (s *ComplitedService) Create(in ComplitedCreateInput) (model.ComplitedAttributePattern, error) {
	token, err := s.accessToken()
	if err != nil {
		return model.ComplitedAttributePattern{}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.Create(ctx, token, &complited.CreateRequest{
		AttributePatternId: in.AttributePatternId,
		Attributes:         in.Attributes,
	})
	if err != nil {
		return model.ComplitedAttributePattern{}, toErrDTO(err)
	}
	return complitedToModel(res), nil
}

func (s *ComplitedService) Get(id int32) (model.ComplitedAttributePattern, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.Get(ctx, id)
	if err != nil {
		return model.ComplitedAttributePattern{}, toErrDTO(err)
	}
	return complitedToModel(res), nil
}

func (s *ComplitedService) GetList(skip, take int32, attributePatternId *int32, search *string) (ListResult, error) {
	token, err := s.accessToken()
	if err != nil {
		return ListResult{}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.GetList(ctx, token, &complited.GetListRequest{
		Skip:               skip,
		Take:               take,
		AttributePatternId: attributePatternId,
		Search:             search,
	})
	if err != nil {
		out := ListResult{Data: make([]any, 0)}
		if res != nil {
			out.Total = res.GetTotal()
		}
		return out, toErrDTO(err)
	}

	out := ListResult{
		Data:  make([]any, 0, len(res.GetData())),
		Total: res.GetTotal(),
	}
	for _, p := range res.GetData() {
		out.Data = append(out.Data, complitedToModel(p))
	}
	return out, nil
}

func (s *ComplitedService) Update(in ComplitedUpdateInput) (model.ComplitedAttributePattern, error) {
	token, err := s.accessToken()
	if err != nil {
		return model.ComplitedAttributePattern{}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	pb := &complited.UpdateRequest{
		Id:                 in.Id,
		AttributePatternId: in.AttributePatternId,
	}
	if in.Attributes != nil {
		pb.Attributes = in.Attributes
	}

	res, err := s.client.Update(ctx, token, pb)
	if err != nil {
		return model.ComplitedAttributePattern{}, toErrDTO(err)
	}
	return complitedToModel(res), nil
}

func (s *ComplitedService) Delete(id int32) error {
	token, err := s.accessToken()
	if err != nil {
		return err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.Delete(ctx, token, id))
}

type ComplitedCreateInput struct {
	AttributePatternId int32  `json:"attributePatternId"`
	Attributes         string `json:"attributes"`
}

type ComplitedUpdateInput struct {
	Id                 int32   `json:"id"`
	AttributePatternId *int32  `json:"attributePatternId"`
	Attributes         *string `json:"attributes"`
}
