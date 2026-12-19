package storage

import (
	"errors"
	"fmt"

	"github.com/zalando/go-keyring"
)

const (
	keyringService = "my-wails-app"
	keyAccess      = "access_token"
	keyRefresh     = "refresh_token"
)

var ErrNotFound = errors.New("token not found")

type KeyringStorage struct{}

func NewPlatformStorage() *KeyringStorage { return &KeyringStorage{} }

func (k *KeyringStorage) Save(accessToken, refreshToken string) error {
	if accessToken == "" {
		return errors.New("storage: empty access token")
	}

	if err := keyring.Set(keyringService, keyAccess, accessToken); err != nil {
		return fmt.Errorf("save access token: %w", err)
	}

	if refreshToken != "" {
		if err := keyring.Set(keyringService, keyRefresh, refreshToken); err != nil {
			return fmt.Errorf("save refresh token: %w", err)
		}
	} else if err := keyring.Delete(keyringService, keyRefresh); err != nil &&
		!errors.Is(err, keyring.ErrNotFound) {
		return fmt.Errorf("delete refresh token: %w", err)
	}
	return nil
}

func (k *KeyringStorage) Load() (string, string, error) {
	access, err := keyring.Get(keyringService, keyAccess)
	if err != nil {
		if !errors.Is(err, keyring.ErrNotFound) {
			return "", "", fmt.Errorf("load access token: %w", err)
		}
		access = ""
	}

	refresh, err := keyring.Get(keyringService, keyRefresh)
	if err != nil {
		if !errors.Is(err, keyring.ErrNotFound) {
			return "", "", fmt.Errorf("load refresh token: %w", err)
		}
		refresh = ""
	}
	fmt.Println(access, refresh)
	return access, refresh, nil
}

func (k *KeyringStorage) LoadAccess() (string, error) {
	access, _, err := k.Load()
	if err != nil {
		return "", err
	}
	return access, nil
}

func (k *KeyringStorage) LoadRefresh() (string, error) {
	_, refresh, err := k.Load()
	if err != nil {
		return "", err
	}
	return refresh, nil
}

func (k *KeyringStorage) Delete() error {
	var errs []error
	for _, key := range []string{keyAccess, keyRefresh} {
		if err := keyring.Delete(keyringService, key); err != nil &&
			!errors.Is(err, keyring.ErrNotFound) {
			errs = append(errs, fmt.Errorf("delete %s: %w", key, err))
		}
	}
	return errors.Join(errs...)
}
