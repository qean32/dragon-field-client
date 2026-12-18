package service

import (
	"context"
	"time"
)

type baseService struct {
	tokens *TokenService
}

const rpcTimeout = 10 * time.Second

// accessToken возвращает access-токен или ошибку, если токен отсутствует.
func (b *baseService) accessToken() (string, error) {
	token, err := b.tokens.LoadAccess()
	if err != nil {
		return "", toErrDTO(err)
	}
	return token, nil
}

// accessTokenOptional возвращает access-токен или пустую строку, если его нет.
// Используется для публичных методов (Get*).
func (b *baseService) accessTokenOptional() string {
	return b.tokens.AccessOptional()
}

// ctx создаёт контекст с таймаутом для gRPC вызова.
func (b *baseService) ctx() (context.Context, context.CancelFunc) {
	return context.WithTimeout(context.Background(), rpcTimeout)
}

// exec вызывает callback с токеном и контекстом, оборачивая ошибки через toErrDTO.
// tokenRequired = true для методов, требующих аутентификации.
func (b *baseService) exec(tokenRequired bool, fn func(ctx context.Context, token string) error) error {
	token := ""
	if tokenRequired {
		var err error
		token, err = b.accessToken()
		if err != nil {
			return err
		}
	}
	ctx, cancel := b.ctx()
	defer cancel()
	return toErrDTO(fn(ctx, token))
}

// execT то же, что exec, но возвращает результат типа T.
func (b *baseService) execT[T any](tokenRequired bool, fn func(ctx context.Context, token string) (T, error)) (T, error) {
	var zero T
	token := ""
	if tokenRequired {
		var err error
		token, err = b.accessToken()
		if err != nil {
			return zero, err
		}
	}
	ctx, cancel := b.ctx()
	defer cancel()
	res, err := fn(ctx, token)
	if err != nil {
		return zero, toErrDTO(err)
	}
	return res, nil
}
