package storage

import (
	"errors"
	"fmt"

	"github.com/zalando/go-keyring"
)

const (
	keyringService = "dfclient"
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
			_ = keyring.Delete(keyringService, keyAccess)
			return fmt.Errorf("save refresh token: %w", err)
		}
		return nil
	}

	if err := keyring.Delete(keyringService, keyRefresh); err != nil &&
		!errors.Is(err, keyring.ErrNotFound) {
		return fmt.Errorf("delete refresh token: %w", err)
	}
	return nil
}

func (k *KeyringStorage) Load() (string, string, error) {
	access, err := getKey(keyAccess)
	if err != nil {
		return "", "", err
	}
	refresh, err := getKey(keyRefresh)
	if err != nil {
		return "", "", err
	}
	return access, refresh, nil
}

func (k *KeyringStorage) LoadAccess() (string, error) {
	return getKey(keyAccess)
}

func (k *KeyringStorage) LoadRefresh() (string, error) {
	return getKey(keyRefresh)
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

func getKey(key string) (string, error) {
	value, err := keyring.Get(keyringService, key)
	if err != nil {
		if errors.Is(err, keyring.ErrNotFound) {
			return "", nil
		}
		return "", fmt.Errorf("load %s: %w", key, err)
	}
	return value, nil
}
