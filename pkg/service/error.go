package service

import (
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
)

type errDTO struct {
	Code    string `json:"code"`
	Message string `json:"message"`
}

func (e *errDTO) Error() string {
	return e.Code + ": " + e.Message
}

func toErrDTO(err error) error {
	if err == nil {
		return nil
	}
	if st, ok := status.FromError(err); ok {
		return &errDTO{Code: st.Code().String(), Message: st.Message()}
	}
	return &errDTO{Code: codes.Unknown.String(), Message: err.Error()}
}

type invalidFileError struct{ msg string }

func (e invalidFileError) Error() string { return "invalid file: " + e.msg }

func errInvalidFile(msg string) error { return invalidFileError{msg: msg} }
