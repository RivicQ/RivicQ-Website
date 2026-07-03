package models

import "time"

type ClaimType string

const (
	ClaimPQCMigration ClaimType = "pqc_migration_status"
	ClaimNoWeakKeys   ClaimType = "no_weak_keys"
	ClaimCompliant    ClaimType = "compliant_status"
)

var ValidClaimTypes = map[ClaimType]string{
	ClaimPQCMigration: "PQC Migration Status — proves asset migration meets threshold",
	ClaimNoWeakKeys:   "No Weak Keys — proves no weak cryptographic keys exist",
	ClaimCompliant:    "Compliance Status — proves regulatory compliance without exposing details",
}

type ProveRequest struct {
	ClaimType   ClaimType `json:"claim_type"`
	SecretValue string    `json:"secret_value"`
}

type ProveResponse struct {
	ProofID       string    `json:"proof_id"`
	ClaimType     ClaimType `json:"claim_type"`
	Status        string    `json:"status"`
	CreatedAt     time.Time `json:"created_at"`
	ProofData     string    `json:"proof_data,omitempty"`
	PublicWitness string    `json:"public_witness,omitempty"`
}

type VerifyResponse struct {
	ProofID string `json:"proof_id"`
	Valid   bool   `json:"valid"`
	Message string `json:"message"`
}

type Proof struct {
	ID            string    `json:"id"`
	TenantID      string    `json:"tenant_id"`
	ClaimType     ClaimType `json:"claim_type"`
	Status        string    `json:"status"`
	ProofData     []byte    `json:"-"`
	PublicWitness []byte    `json:"-"`
	CreatedAt     time.Time `json:"created_at"`
	VerifiedAt    *time.Time `json:"verified_at,omitempty"`
}

type ProofListItem struct {
	ID        string    `json:"id"`
	TenantID  string    `json:"tenant_id"`
	ClaimType ClaimType `json:"claim_type"`
	Status    string    `json:"status"`
	CreatedAt time.Time `json:"created_at"`
}

type ErrorResponse struct {
	Error string `json:"error"`
}
