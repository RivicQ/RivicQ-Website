package middleware

import (
	"context"
	"log"
	"net/http"
	"strings"
	"time"

	"github.com/golang-jwt/jwt/v5"
)

type contextKey string

const TenantKey contextKey = "tenant_id"
const UserKey contextKey = "user_id"

var jwtSecret []byte

func InitAuth(secret string) {
	jwtSecret = []byte(secret)
	if len(jwtSecret) == 0 {
		jwtSecret = []byte("rivicq-zkp-dev-secret-change-in-production")
	}
}

func CORS(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "*")
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Tenant-ID")
		w.Header().Set("Access-Control-Max-Age", "86400")
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}
		next.ServeHTTP(w, r)
	})
}

func CreateToken(tenantID, userID string) (string, error) {
	claims := jwt.MapClaims{
		"tenant_id": tenantID,
		"user_id":   userID,
		"exp":       time.Now().Add(24 * time.Hour).Unix(),
		"iat":       time.Now().Unix(),
	}
	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	return token.SignedString(jwtSecret)
}

func AuthMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		tenantID := r.Header.Get("X-Tenant-ID")
		userID := "anonymous"

		authHeader := r.Header.Get("Authorization")
		if authHeader != "" {
			parts := strings.SplitN(authHeader, " ", 2)
			if len(parts) == 2 && strings.EqualFold(parts[0], "Bearer") {
				token, err := jwt.Parse(parts[1], func(t *jwt.Token) (interface{}, error) {
					return jwtSecret, nil
				})
				if err == nil && token.Valid {
					if claims, ok := token.Claims.(jwt.MapClaims); ok {
						if tid, ok := claims["tenant_id"].(string); ok {
							tenantID = tid
						}
						if uid, ok := claims["user_id"].(string); ok {
							userID = uid
						}
					}
				}
			}
		}

		if tenantID == "" {
			tenantID = "demo-tenant"
		}

		log.Printf("[auth] tenant=%s user=%s method=%s path=%s", tenantID, userID, r.Method, r.URL.Path)

		ctx := context.WithValue(r.Context(), TenantKey, tenantID)
		ctx = context.WithValue(ctx, UserKey, userID)
		next.ServeHTTP(w, r.WithContext(ctx))
	})
}

func GetTenantID(ctx context.Context) string {
	if tid, ok := ctx.Value(TenantKey).(string); ok {
		return tid
	}
	return "demo-tenant"
}

func GetUserID(ctx context.Context) string {
	if uid, ok := ctx.Value(UserKey).(string); ok {
		return uid
	}
	return "anonymous"
}
