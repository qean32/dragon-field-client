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

// accessToken возвращает access-токен или ошибку, если токен отсутствует.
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

// accessTokenOptional возвращает access-токен или пустую строку, если его нет.
// Используется для публичных методов (Get*).
func (b *baseService) accessTokenOptional() string {
	if b == nil || b.tokens == nil {
		return ""
	}
	return b.tokens.AccessOptional()
}

// ctx создаёт контекст с таймаутом для gRPC вызова.
func (b *baseService) ctx() (context.Context, context.CancelFunc) {
	return context.WithTimeout(context.Background(), rpcTimeout)
}

// exec вызывает callback с токеном и контекстом, оборачивая ошибки через toErrDTO.
// tokenRequired = true для методов, требующих аутентификации.
func (b *baseService) exec(tokenRequired bool, fn func(ctx context.Context, token string) error) (err error) {
	// Превращаем панику в обычную ошибку, чтобы один плохой вызов
	// не ронял binding-метод Wails.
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

// execT то же, что exec, но возвращает результат типа T.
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
