package service

import (
	"errors"
	"fmt"

	"dfclient/pkg/storage"
)

var (
	ErrTokenNotFound = errors.New("tokens not found")
	ErrAccessEmpty   = errors.New("access token is empty")
	ErrRefreshEmpty  = errors.New("refresh token is empty")
)

type TokenStorage interface {
	Save(accessToken, refreshToken string) error
	Load() (accessToken, refreshToken string, err error)
	LoadAccess() (accessToken string, err error)
	LoadRefresh() (refreshToken string, err error)
	Delete() error
}

type TokenService struct {
	storage TokenStorage
}

func NewTokenService() *TokenService {
	return &TokenService{storage: storage.NewPlatformStorage()}
}

func NewTokenServiceWithStorage(s TokenStorage) *TokenService {
	return &TokenService{storage: s}
}

func (s *TokenService) Save(accessToken, refreshToken string) error {
	if accessToken == "" {
		return ErrAccessEmpty
	}
	if err := s.storage.Save(accessToken, refreshToken); err != nil {
		return fmt.Errorf("save tokens: %w", err)
	}
	return nil
}

func (s *TokenService) Load() (string, string, error) {
	access, refresh, err := s.storage.Load()
	if err != nil {
		return "", "", fmt.Errorf("load tokens: %w", err)
	}
	if access == "" {
		return "", "", ErrTokenNotFound
	}
	return access, refresh, nil
}

func (s *TokenService) LoadAccess() (string, error) {
	access, err := s.storage.LoadAccess()
	if err != nil {
		return "", fmt.Errorf("load access token: %w", err)
	}
	if access == "" {
		return "", ErrAccessEmpty
	}
	return access, nil
}

// AccessOptional возвращает access-токен или пустую строку, если его нет.
// Используется для публичных методов (Get*).
func (s *TokenService) AccessOptional() string {
	access, err := s.storage.LoadAccess()
	if err != nil || access == "" {
		return ""
	}
	return access
}

func (s *TokenService) LoadRefresh() (string, error) {
	refresh, err := s.storage.LoadRefresh()
	if err != nil {
		return "", fmt.Errorf("load refresh token: %w", err)
	}
	if refresh == "" {
		return "", ErrRefreshEmpty
	}
	return refresh, nil
}

func (s *TokenService) UpdateAccess(accessToken string) error {
	_, refresh, err := s.storage.Load()
	if err != nil {
		return fmt.Errorf("load tokens: %w", err)
	}
	return s.Save(accessToken, refresh)
}

func (s *TokenService) UpdateRefresh(refreshToken string) error {
	access, _, err := s.storage.Load()
	if err != nil {
		return fmt.Errorf("load tokens: %w", err)
	}
	return s.Save(access, refreshToken)
}

func (s *TokenService) Delete() error {
	if err := s.storage.Delete(); err != nil {
		return fmt.Errorf("delete tokens: %w", err)
	}
	return nil
}
