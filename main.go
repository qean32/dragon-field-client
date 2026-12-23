package main

import (
	"embed"
	"errors"
	"log"
	"time"

	"github.com/wailsapp/wails/v3/pkg/application"

	"dfclient/pkg/client"
	"dfclient/pkg/service"
)

var assets embed.FS

const grpcAddr = "localhost:50051"

func init() {
	application.RegisterEvent[string]("time")
}

func main() {
	tokens := service.NewTokenService()

	if access, refresh, err := tokens.Load(); err != nil {
		if !errors.Is(err, service.ErrTokenNotFound) && !errors.Is(err, service.ErrAccessEmpty) {
			log.Printf("load tokens: %v", err)
		}
	} else {
		log.Printf("tokens loaded: access=%v refresh=%v", access != "", refresh != "")
	}

	conn, err := client.Dial(grpcAddr)
	if err != nil {
		log.Fatalf("grpc dial %s: %v", grpcAddr, err)
	}
	defer func() {
		if err := conn.Close(); err != nil {
			log.Printf("grpc close: %v", err)
		}
	}()

	app := application.New(application.Options{
		Name:        "dragonfield",
		Description: "dragonfield client",
		Services: []application.Service{
			application.NewService(service.NewAuthService(conn, tokens)),
			application.NewService(service.NewUserService(conn, tokens)),
			application.NewService(service.NewCardService(conn, tokens)),
			application.NewService(service.NewCategoryService(conn, tokens)),
			application.NewService(service.NewTagService(conn, tokens)),
			application.NewService(service.NewCommentService(conn, tokens)),
			application.NewService(service.NewAttributePatternService(conn, tokens)),
			application.NewService(service.NewAttributeService(conn, tokens)),
			application.NewService(service.NewComplitedService(conn, tokens)),
			application.NewService(tokens),
		},
		Assets: application.AssetOptions{
			Handler: application.AssetFileServerFS(assets),
		},
		Mac: application.MacOptions{
			ApplicationShouldTerminateAfterLastWindowClosed: true,
		},
	})

	app.Window.NewWithOptions(application.WebviewWindowOptions{
		Title:     "dragonfield",
		Width:     1000,
		Height:    618,
		MinWidth:  1000,
		MinHeight: 618,
		Mac: application.MacWindow{
			InvisibleTitleBarHeight: 50,
			Backdrop:                application.MacBackdropTranslucent,
			TitleBar:                application.MacTitleBarHiddenInset,
		},
		BackgroundColour: application.NewRGB(6, 7, 15),
		URL:              "/",
	})

	go func() {
		ticker := time.NewTicker(time.Second)
		defer ticker.Stop()
		ctx := app.Context()
		for {
			select {
			case <-ticker.C:
				app.Event.Emit("time", time.Now().Format(time.RFC1123))
			case <-ctx.Done():
				return
			}
		}
	}()

	if err := app.Run(); err != nil {
		log.Fatal(err)
	}
}
