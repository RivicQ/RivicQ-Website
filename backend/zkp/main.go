package main

import (
	"log"
	"net/http"
	"os"

	"rivicq/zkp/handlers"
	"rivicq/zkp/middleware"
)

func main() {
	port := os.Getenv("ZKP_PORT")
	if port == "" {
		port = "8081"
	}

	secret := os.Getenv("ZKP_JWT_SECRET")
	middleware.InitAuth(secret)

	mux := http.NewServeMux()

	mux.HandleFunc("POST /api/v1/zkp/prove", handlers.ProveHandler)
	mux.HandleFunc("GET /api/v1/zkp/verify/{id}", handlers.VerifyHandler)
	mux.HandleFunc("GET /api/v1/zkp/proofs", handlers.ListProofsHandler)

	mux.HandleFunc("GET /api/v1/zkp/health", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		w.Write([]byte(`{"status":"ok","service":"zkp-privacy-module"}`))
	})

	handler := middleware.CORS(middleware.AuthMiddleware(mux))

	log.Printf("[zkp] ZKP Privacy Module starting on :%s", port)
	log.Printf("[zkp] endpoints:")
	log.Printf("[zkp]   POST /api/v1/zkp/prove   - Generate zero-knowledge proof")
	log.Printf("[zkp]   GET  /api/v1/zkp/verify/{id} - Verify a proof")
	log.Printf("[zkp]   GET  /api/v1/zkp/proofs   - List proofs")
	log.Printf("[zkp]   GET  /api/v1/zkp/health   - Health check")

	if err := http.ListenAndServe(":"+port, handler); err != nil {
		log.Fatalf("[zkp] server error: %v", err)
	}
}
