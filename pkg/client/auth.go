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
	return &AuthClient{cc: auth.NewAuthServiceClient(conn)}
}

func (c *AuthClient) Registration(ctx context.Context, name, email, password string) (*auth.AuthResponse, error) {
	return c.cc.Registration(ctx, &auth.RegistrationRequest{
		Name:     name,
		Email:    email,
		Password: password,
	})
}

func (c *AuthClient) Auth(ctx context.Context, email, password string) (*auth.AuthResponse, error) {
	return c.cc.Auth(ctx, &auth.AuthRequest{
		Email:    email,
		Password: password,
	})
}

func (c *AuthClient) Refresh(ctx context.Context, refreshToken string) (*auth.AuthResponse, error) {
	return c.cc.Refresh(ctx, &auth.RefreshRequest{
		RefreshToken: refreshToken,
	})
}

func (c *AuthClient) Logout(ctx context.Context, token, refreshToken string) error {
	_, err := c.cc.Logout(WithAuth(ctx, token), &auth.LogoutRequest{
		RefreshToken: refreshToken,
	})
	return err
}

func (c *AuthClient) ResetPassword(ctx context.Context, email string) error {
	_, err := c.cc.ResetPassword(ctx, &auth.ResetPasswordRequest{
		Email: email,
	})
	return err
}

func (c *AuthClient) ChangePassword(ctx context.Context, newPassword string) error {
	_, err := c.cc.ChangePassword(ctx, &auth.ChangePasswordRequest{
		Password: newPassword,
	})
	return err
}
