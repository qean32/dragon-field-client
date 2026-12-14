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
	client *client.AuthClient
	tokens *TokenService
}

type AuthResult struct {
	AccessToken  string     `json:"accessToken"`
	RefreshToken string     `json:"refreshToken"`
	User         model.User `json:"user"`
}

func NewAuthService(conn *grpc.ClientConn, tokens *TokenService) *AuthService {
	return &AuthService{client: client.NewAuthClient(conn), tokens: tokens}
}

func (s *AuthService) Registration(name, email, password string) (AuthResult, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.Registration(ctx, name, email, password)
	if err != nil {
		return AuthResult{}, toErrDTO(err)
	}
	return s.persistResult(res)
}

func (s *AuthService) Auth(email, password string) (AuthResult, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.Auth(ctx, email, password)
	if err != nil {
		return AuthResult{}, toErrDTO(err)
	}
	return s.persistResult(res)
}

func (s *AuthService) Refresh() (AuthResult, error) {
	refresh, err := s.tokens.LoadRefresh()
	if err != nil {
		return AuthResult{}, toErrDTO(err)
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.Refresh(ctx, refresh)
	if err != nil {
		_ = s.tokens.Delete()
		return AuthResult{}, toErrDTO(err)
	}
	return s.persistResult(res)
}

func (s *AuthService) Logout() error {
	access, refresh, _ := s.tokens.Load()

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	logoutErr := s.client.Logout(ctx, access, refresh)
	delErr := s.tokens.Delete()

	if delErr != nil {
		return toErrDTO(fmt.Errorf("logout: %v; delete tokens: %w", logoutErr, delErr))
	}
	return toErrDTO(logoutErr)
}

func (s *AuthService) ResetPassword(email string) error {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.ResetPassword(ctx, email))
}

func (s *AuthService) ChangePassword(newPassword string) error {
	access, err := s.tokens.LoadAccess()
	if err != nil {
		return toErrDTO(err)
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.ChangePassword(ctx, access, newPassword))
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
