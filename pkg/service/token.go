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
	ErrStorageNil    = errors.New("token storage is nil")
	ErrServiceNil    = errors.New("token service is nil")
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
	st := storage.NewPlatformStorage()
	if st == nil {
		// Не даём сервису существовать с nil-storage: иначе паника
		// случится позже в LoadAccess/Save и её будет сложно связать с причиной.
		panic("service.NewTokenService: platform storage is nil")
	}
	return &TokenService{storage: st}
}

func NewTokenServiceWithStorage(s TokenStorage) *TokenService {
	if s == nil {
		panic("service.NewTokenServiceWithStorage: storage is nil")
	}
	return &TokenService{storage: s}
}

func (s *TokenService) Save(accessToken, refreshToken string) error {
	if s == nil {
		return ErrServiceNil
	}
	if s.storage == nil {
		return ErrStorageNil
	}
	if accessToken == "" {
		return ErrAccessEmpty
	}
	if err := s.storage.Save(accessToken, refreshToken); err != nil {
		return fmt.Errorf("save tokens: %w", err)
	}
	return nil
}

func (s *TokenService) Load() (string, string, error) {
	if s == nil {
		return "", "", ErrServiceNil
	}
	if s.storage == nil {
		return "", "", ErrStorageNil
	}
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
	if s == nil {
		return "", ErrServiceNil
	}
	if s.storage == nil {
		return "", ErrStorageNil
	}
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
	if s == nil || s.storage == nil {
		return ""
	}
	access, err := s.storage.LoadAccess()
	if err != nil || access == "" {
		return ""
	}
	return access
}

func (s *TokenService) LoadRefresh() (string, error) {
	if s == nil {
		return "", ErrServiceNil
	}
	if s.storage == nil {
		return "", ErrStorageNil
	}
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
	if s == nil {
		return ErrServiceNil
	}
	if s.storage == nil {
		return ErrStorageNil
	}
	_, refresh, err := s.storage.Load()
	if err != nil {
		return fmt.Errorf("load tokens: %w", err)
	}
	return s.Save(accessToken, refresh)
}

func (s *TokenService) UpdateRefresh(refreshToken string) error {
	if s == nil {
		return ErrServiceNil
	}
	if s.storage == nil {
		return ErrStorageNil
	}
	access, _, err := s.storage.Load()
	if err != nil {
		return fmt.Errorf("load tokens: %w", err)
	}
	return s.Save(access, refreshToken)
}

func (s *TokenService) Delete() error {
	if s == nil {
		return ErrServiceNil
	}
	if s.storage == nil {
		return ErrStorageNil
	}
	if err := s.storage.Delete(); err != nil {
		return fmt.Errorf("delete tokens: %w", err)
	}
	return nil
}
