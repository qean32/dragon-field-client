package service

import (
	"context"
	"errors"
	"fmt"
	"time"
)

type baseService struct {
	tokens *TokenService
}

const rpcTimeout = 10 * time.Second

var ErrBaseServiceNil = errors.New("base service is nil")
var ErrTokensNil = errors.New("token service is nil")

func (b *baseService) accessToken() (string, error) {
	if b == nil {
		return "", toErrDTO(ErrBaseServiceNil)
	}
	if b.tokens == nil {
		return "", toErrDTO(ErrTokensNil)
	}
	token, err := b.tokens.LoadAccess()
	if err != nil {
		return "", toErrDTO(err)
	}
	return token, nil
}

func (b *baseService) ctx() (context.Context, context.CancelFunc) {
	return context.WithTimeout(context.Background(), rpcTimeout)
}

func (b *baseService) exec(tokenRequired bool, fn func(ctx context.Context, token string) error) (err error) {
	defer func() {
		if r := recover(); r != nil {
			err = toErrDTO(fmt.Errorf("panic in service method: %v", r))
		}
	}()

	token := ""
	if tokenRequired {
		token, err = b.accessToken()
		if err != nil {
			return err
		}
	}
	ctx, cancel := b.ctx()
	defer cancel()
	return toErrDTO(fn(ctx, token))
}

func (b *baseService) execT[T any](tokenRequired bool, fn func(ctx context.Context, token string) (T, error)) (res T, err error) {
	defer func() {
		if r := recover(); r != nil {
			var zero T
			res = zero
			err = toErrDTO(fmt.Errorf("panic in service method: %v", r))
		}
	}()

	var zero T
	token := ""
	if tokenRequired {
		token, err = b.accessToken()
		if err != nil {
			return zero, err
		}
	}
	ctx, cancel := b.ctx()
	defer cancel()
	res, err = fn(ctx, token)
	if err != nil {
		return zero, toErrDTO(err)
	}
	return res, nil
}
