package client

import (
	"context"

	"google.golang.org/grpc"

	"dfclient/gen/api/auth"
)

type AuthClient struct {
	cc auth.AuthServiceClient
}

func NewAuthClient(conn *grpc.ClientConn) *AuthClient {
	if conn == nil {
		panic("NewAuthClient: conn is nil")
	}
	return &AuthClient{cc: auth.NewAuthServiceClient(conn)}
}

func (c *AuthClient) Registration(ctx context.Context, name, email, password string) (*auth.AuthResponse, error) {
	if name == "" {
		return nil, errRequired("name")
	}
	if email == "" {
		return nil, errRequired("email")
	}
	if password == "" {
		return nil, errRequired("password")
	}
	return c.cc.Registration(ctx, &auth.RegistrationRequest{
		Name:     name,
		Email:    email,
		Password: password,
	})
}

func (c *AuthClient) Auth(ctx context.Context, email, password string) (*auth.AuthResponse, error) {
	if email == "" {
		return nil, errRequired("email")
	}
	if password == "" {
		return nil, errRequired("password")
	}
	return c.cc.Auth(ctx, &auth.AuthRequest{
		Email:    email,
		Password: password,
	})
}

func (c *AuthClient) Refresh(ctx context.Context, refreshToken string) (*auth.AuthResponse, error) {
	if refreshToken == "" {
		return nil, errRequired("refreshToken")
	}
	return c.cc.Refresh(ctx, &auth.RefreshRequest{
		RefreshToken: refreshToken,
	})
}

func (c *AuthClient) Logout(ctx context.Context, token, refreshToken string) error {
	if token == "" {
		return errRequired("token")
	}
	if refreshToken == "" {
		return errRequired("refreshToken")
	}
	_, err := c.cc.Logout(WithAuth(ctx, token), &auth.LogoutRequest{
		RefreshToken: refreshToken,
	})
	return err
}

func (c *AuthClient) ResetPassword(ctx context.Context, email string) error {
	if email == "" {
		return errRequired("email")
	}
	_, err := c.cc.ResetPassword(ctx, &auth.ResetPasswordRequest{
		Email: email,
	})
	return err
}

func (c *AuthClient) ChangePassword(ctx context.Context, token, newPassword string) error {
	if token == "" {
		return errRequired("token")
	}
	if newPassword == "" {
		return errRequired("newPassword")
	}
	_, err := c.cc.ChangePassword(WithAuth(ctx, token), &auth.ChangePasswordRequest{
		Password: newPassword,
	})
	return err
}
