package client

import (
	"errors"
	"fmt"
)

// ErrNilRequest возвращается, когда передан nil-запрос.
var ErrNilRequest = errors.New("client: nil request")

// ErrRequired возвращается, когда обязательное поле пустое.
var ErrRequired = errors.New("client: required field is empty")

// ErrInvalidID возвращается, когда ID равен 0 (невалидный).
var ErrInvalidID = errors.New("client: invalid id")

// errRequiredField возвращает ошибку с именем обязательного поля.
func errRequiredField(field string) error {
	return fmt.Errorf("%w: %s", ErrRequired, field)
}

// errNilRequest returns error for nil request with name.
func errNilRequest(name string) error {
	return fmt.Errorf("%w: %s", ErrNilRequest, name)
}

// errInvalidID returns error for invalid ID.
func errInvalidID() error {
	return ErrInvalidID
}

// requireNonEmpty проверяет, что строка не пустая после обрезки пробелов.
func requireNonEmpty(value, field string) error {
	if value == "" {
		return errRequiredField(field)
	}
	return nil
}

// requirePositiveID проверяет, что ID больше 0.
func requirePositiveID(id int32, field string) error {
	if id <= 0 {
		return fmt.Errorf("%w: %s must be positive", ErrInvalidID, field)
	}
	return nil
}

// requireNonNilRequest проверяет, что запрос не nil.
func requireNonNilRequest(req any, name string) error {
	if req == nil {
		return errNilRequest(name)
	}
	return nil
}
