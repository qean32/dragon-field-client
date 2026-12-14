package service

import (
	"fmt"

	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
)

type errDTO struct {
	Code    string `json:"code"`
	Message string `json:"message"`
	cause   error
}

func (e *errDTO) Error() string {
	return e.Code + ": " + e.Message
}

func (e *errDTO) Unwrap() error {
	return e.cause
}

func toErrDTO(err error) error {
	if err == nil {
		return nil
	}
	if st, ok := status.FromError(err); ok {
		return &errDTO{
			Code:    st.Code().String(),
			Message: st.Message(),
			cause:   err,
		}
	}
	return &errDTO{
		Code:    codes.Unknown.String(),
		Message: err.Error(),
		cause:   err,
	}
}

type invalidFileError struct{ msg string }

func (e invalidFileError) Error() string { return "invalid file: " + e.msg }

func errInvalidFile(msg string) error { return invalidFileError{msg: msg} }

func errNotFound(msg string) error { return fmt.Errorf("not found: %s", msg) }
