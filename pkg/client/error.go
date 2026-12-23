package client

import (
	"errors"
	"fmt"
)

func errNilRequest(name string) error {
	return fmt.Errorf("client: %s is nil", name)
}

func errRequired(field string) error {
	return fmt.Errorf("client: %s required", field)
}

// или через errors.New, если без форматирования:
var (
	ErrNilRequest = errors.New("client: nil request")
	ErrRequired   = errors.New("client: required field is empty")
)
