package service

import (
	"context"

	"google.golang.org/grpc"

	attribute "dfclient/gen/api/attribute"
	"dfclient/pkg/client"
	"dfclient/pkg/model"
)

type AttributeService struct {
	client *client.AttributeClient
	tokens *TokenService
}

func NewAttributeService(conn *grpc.ClientConn, tokens *TokenService) *AttributeService {
	return &AttributeService{client: client.NewAttributeClient(conn), tokens: tokens}
}

func (s *AttributeService) accessToken() (string, error) {
	token, err := s.tokens.LoadAccess()
	if err != nil {
		return "", toErrDTO(err)
	}
	return token, nil
}

type AttributeListResult struct {
	Attributes []model.Attribute `json:"attributes"`
	Total      int32             `json:"total"`
}

func (s *AttributeService) Create(name, formulaName, description, formula string) (model.Attribute, error) {
	token, err := s.accessToken()
	if err != nil {
		return model.Attribute{}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.Create(ctx, token, &attribute.CreateRequest{
		Name:        name,
		FormulaName: formulaName,
		Description: description,
		Formula:     formula,
	})
	if err != nil {
		return model.Attribute{}, toErrDTO(err)
	}
	return attributeToModel(res), nil
}

func (s *AttributeService) Get(id int32) (model.Attribute, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.Get(ctx, id)
	if err != nil {
		return model.Attribute{}, toErrDTO(err)
	}
	return attributeToModel(res), nil
}

func (s *AttributeService) GetList(skip, take int32, search *string) (ListResult, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	req := &attribute.GetListRequest{Skip: skip, Take: take}
	if search != nil && *search != "" {
		req.Search = search
	}

	res, err := s.client.GetList(ctx, req)
	if err != nil {
		return ListResult{Data: make([]any, 0)}, toErrDTO(err)
	}

	data := res.GetData()
	out := make([]any, 0, len(data))
	for _, a := range data {
		out = append(out, attributeToModel(a))
	}
	return ListResult{Data: out, Total: res.GetTotal()}, nil
}

func (s *AttributeService) Update(id int32, name, formulaName, description, formula *string) (model.Attribute, error) {
	token, err := s.accessToken()
	if err != nil {
		return model.Attribute{}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	pb := &attribute.UpdateRequest{Id: id}
	if name != nil {
		pb.Name = name
	}
	if formulaName != nil {
		pb.FormulaName = formulaName
	}
	if description != nil {
		pb.Description = description
	}
	if formula != nil {
		pb.Formula = formula
	}

	res, err := s.client.Update(ctx, token, pb)
	if err != nil {
		return model.Attribute{}, toErrDTO(err)
	}
	return attributeToModel(res), nil
}

func (s *AttributeService) Delete(id int32) error {
	token, err := s.accessToken()
	if err != nil {
		return err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.Delete(ctx, token, id))
}

// --- AttributePatternService ---

type AttributePatternService struct {
	client *client.AttributeClient
	tokens *TokenService
}

func NewAttributePatternService(conn *grpc.ClientConn, tokens *TokenService) *AttributePatternService {
	return &AttributePatternService{client: client.NewAttributeClient(conn), tokens: tokens}
}

func (s *AttributePatternService) accessToken() (string, error) {
	token, err := s.tokens.LoadAccess()
	if err != nil {
		return "", toErrDTO(err)
	}
	return token, nil
}

func (s *AttributePatternService) Create(name string, attributeIds []int32) (model.AttributePattern, error) {
	token, err := s.accessToken()
	if err != nil {
		return model.AttributePattern{}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.CreatePattern(ctx, token, &attribute.CreatePatternRequest{
		Name:         name,
		AttributeIds: attributeIds,
	})
	if err != nil {
		return model.AttributePattern{}, toErrDTO(err)
	}
	return attributePatternToModel(res), nil
}

func (s *AttributePatternService) Get(id int32) (model.AttributePattern, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.GetPattern(ctx, id)
	if err != nil {
		return model.AttributePattern{}, toErrDTO(err)
	}
	return attributePatternToModel(res), nil
}

func (s *AttributePatternService) GetList(skip, take int32, search *string) (ListResult, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	req := &attribute.GetPatternListRequest{Skip: skip, Take: take}
	if search != nil && *search != "" {
		req.Search = search
	}

	res, err := s.client.GetPatternList(ctx, req)
	if err != nil {
		return ListResult{Data: make([]any, 0)}, toErrDTO(err)
	}

	data := res.GetData()
	out := make([]any, 0, len(data))
	for _, p := range data {
		out = append(out, attributePatternToModel(p))
	}
	return ListResult{Data: out, Total: res.GetTotal()}, nil
}

func (s *AttributePatternService) Update(id int32, name *string, attributeIds []int32) (model.AttributePattern, error) {
	token, err := s.accessToken()
	if err != nil {
		return model.AttributePattern{}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	pb := &attribute.UpdatePatternRequest{Id: id}
	if name != nil {
		pb.Name = name
	}
	if attributeIds != nil {
		pb.AttributeIds = attributeIds
	}

	res, err := s.client.UpdatePattern(ctx, token, pb)
	if err != nil {
		return model.AttributePattern{}, toErrDTO(err)
	}
	return attributePatternToModel(res), nil
}

func (s *AttributePatternService) Delete(id int32) error {
	token, err := s.accessToken()
	if err != nil {
		return err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.DeletePattern(ctx, token, id))
}
