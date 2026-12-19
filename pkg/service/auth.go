package service

import (
	"context"
	"errors"
	"fmt"

	"google.golang.org/grpc"

	"dfclient/gen/api/auth"
	"dfclient/pkg/client"
	"dfclient/pkg/model"
)

type AuthService struct {
	baseService
	client *client.AuthClient
}

type AuthResult struct {
	AccessToken  string     `json:"accessToken"`
	RefreshToken string     `json:"refreshToken"`
	User         model.User `json:"user"`
}

func NewAuthService(conn *grpc.ClientConn, tokens *TokenService) *AuthService {
	if tokens == nil {
		panic("service.NewAuthService: tokens is nil")
	}
	return &AuthService{
		baseService: baseService{tokens: tokens}, // <-- ключевая строка
		client:      client.NewAuthClient(conn),
	}
}

func (s *AuthService) Registration(name, email, password string) (AuthResult, error) {
	return s.execT(true, func(ctx context.Context, token string) (AuthResult, error) {
		res, err := s.client.Registration(ctx, name, email, password)
		if err != nil {
			return AuthResult{}, err
		}
		return s.persistResult(res)
	})
}

func (s *AuthService) Auth(email, password string) (AuthResult, error) {
	return s.execT(false, func(ctx context.Context, token string) (AuthResult, error) {
		res, err := s.client.Auth(ctx, email, password)
		if err != nil {
			return AuthResult{}, err
		}
		return s.persistResult(res)
	})
}

func (s *AuthService) Refresh() (AuthResult, error) {
	refresh, err := s.tokens.LoadRefresh()
	if err != nil {
		return AuthResult{}, toErrDTO(err)
	}

	return s.execT(true, func(ctx context.Context, token string) (AuthResult, error) {
		res, err := s.client.Refresh(ctx, refresh)
		if err != nil {
			_ = s.tokens.Delete()
			return AuthResult{}, err
		}
		return s.persistResult(res)
	})
}

func (s *AuthService) Logout() error {
	access, refresh, _ := s.tokens.Load()

	err := s.exec(true, func(ctx context.Context, token string) error {
		return s.client.Logout(ctx, access, refresh)
	})
	delErr := s.tokens.Delete()

	if delErr != nil {
		return toErrDTO(fmt.Errorf("logout: %v; delete tokens: %w", err, delErr))
	}
	return toErrDTO(err)
}

func (s *AuthService) ResetPassword(email string) error {
	return s.exec(true, func(ctx context.Context, token string) error {
		return s.client.ResetPassword(ctx, email)
	})
}

func (s *AuthService) ChangePassword(newPassword string) error {
	access, err := s.tokens.LoadAccess()
	if err != nil {
		return toErrDTO(err)
	}

	return s.exec(true, func(ctx context.Context, token string) error {
		return s.client.ChangePassword(ctx, access, newPassword)
	})
}

func (s *AuthService) persistResult(res *auth.AuthResponse) (AuthResult, error) {
	if res == nil {
		return AuthResult{}, toErrDTO(errors.New("empty auth response"))
	}
	if err := s.saveTokens(res.GetAccessToken(), res.GetRefreshToken()); err != nil {
		return AuthResult{}, toErrDTO(err)
	}
	return AuthResult{
		AccessToken:  res.GetAccessToken(),
		RefreshToken: res.GetRefreshToken(),
		User:         userToModel(res.GetUser()),
	}, nil
}

func (s *AuthService) saveTokens(access, refresh string) error {
	if err := s.tokens.Save(access, refresh); err != nil {
		return fmt.Errorf("save tokens: %w", err)
	}
	return nil
}
