package service

import (
	"context"
	"time"
)

type baseService struct {
	tokens *TokenService
}

const rpcTimeout = 10 * time.Second

func (b *baseService) accessToken() (string, error) {
	token, err := b.tokens.LoadAccess()
	if err != nil {
		return "", toErrDTO(err)
	}
	return token, nil
}

func (b *baseService) accessTokenOptional() string {
	return b.tokens.AccessOptional()
}

func (b *baseService) ctx() (context.Context, context.CancelFunc) {
	return context.WithTimeout(context.Background(), rpcTimeout)
}
