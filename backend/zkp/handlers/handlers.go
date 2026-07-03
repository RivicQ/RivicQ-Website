package handlers

import (
	"bytes"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"log"
	"math/big"
	"net/http"
	"sync"
	"time"

	"rivicq/zkp/circuits"
	"rivicq/zkp/middleware"
	"rivicq/zkp/models"

	"github.com/consensys/gnark-crypto/ecc"
	"github.com/consensys/gnark/backend/groth16"
	"github.com/consensys/gnark/backend/witness"
	"github.com/consensys/gnark/constraint"
	"github.com/consensys/gnark/frontend"
	"github.com/consensys/gnark/frontend/cs/r1cs"
	"github.com/google/uuid"
)

var (
	mu        sync.RWMutex
	proofs    = make(map[string]*models.Proof)
	ccs       constraint.ConstraintSystem
	pk        groth16.ProvingKey
	vk        groth16.VerifyingKey
	setupOnce sync.Once
)

func initCircuits() {
	var circuit circuits.ComplianceCircuit
	var err error

	ccs, err = frontend.Compile(ecc.BN254.ScalarField(), r1cs.NewBuilder, &circuit)
	if err != nil {
		log.Fatalf("failed to compile circuit: %v", err)
	}

	pk, vk, err = groth16.Setup(ccs)
	if err != nil {
		log.Fatalf("failed to setup groth16: %v", err)
	}

	log.Println("[zkp] circuit compiled and groth16 setup complete")
}

func secretToFieldElement(secret string) *big.Int {
	h := sha256.Sum256([]byte(secret))
	return new(big.Int).SetBytes(h[:])
}

func fieldElementBytes(fe *big.Int) []byte {
	b := make([]byte, 32)
	fe.FillBytes(b)
	return b
}

// computeCommitment returns commitment = secretFE * secretFE (mod BN254 scalar field).
func computeCommitment(secretFE *big.Int) *big.Int {
	// Use the scalar field modulus for BN254
	// bn254.ScalarField() is a big.Int, so we can use big.Int math
	fieldMod := ecc.BN254.ScalarField()
	commitment := new(big.Int).Mul(secretFE, secretFE)
	return commitment.Mod(commitment, fieldMod)
}

func ProveHandler(w http.ResponseWriter, r *http.Request) {
	setupOnce.Do(initCircuits)

	tenantID := middleware.GetTenantID(r.Context())

	var req models.ProveRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		writeError(w, http.StatusBadRequest, "invalid request body")
		return
	}

	if req.SecretValue == "" {
		writeError(w, http.StatusBadRequest, "secret_value is required")
		return
	}

	if _, ok := models.ValidClaimTypes[req.ClaimType]; !ok {
		writeError(w, http.StatusBadRequest, "invalid claim_type: must be one of pqc_migration_status, no_weak_keys, compliant_status")
		return
	}

	secretFE := secretToFieldElement(req.SecretValue)
	commitment := computeCommitment(secretFE)

	assignment := &circuits.ComplianceCircuit{
		SecretValue: frontend.Variable(secretFE),
		Commitment:  frontend.Variable(commitment),
	}

	fullWitness, err := frontend.NewWitness(assignment, ecc.BN254.ScalarField())
	if err != nil {
		log.Printf("[zkp] witness creation error: %v", err)
		writeError(w, http.StatusInternalServerError, "failed to create witness")
		return
	}

	proof, err := groth16.Prove(ccs, pk, fullWitness)
	if err != nil {
		log.Printf("[zkp] prove error: %v", err)
		writeError(w, http.StatusInternalServerError, "proof generation failed")
		return
	}

	publicWitness, err := fullWitness.Public()
	if err != nil {
		log.Printf("[zkp] public witness error: %v", err)
		writeError(w, http.StatusInternalServerError, "failed to extract public witness")
		return
	}

	var proofBuf bytes.Buffer
	if _, err := proof.WriteTo(&proofBuf); err != nil {
		log.Printf("[zkp] proof serialization error: %v", err)
		writeError(w, http.StatusInternalServerError, "failed to serialize proof")
		return
	}

	var pubBuf bytes.Buffer
	if _, err := publicWitness.WriteTo(&pubBuf); err != nil {
		log.Printf("[zkp] public witness serialization error: %v", err)
		writeError(w, http.StatusInternalServerError, "failed to serialize public witness")
		return
	}

	proofID := uuid.New().String()
	now := time.Now()

	p := &models.Proof{
		ID:            proofID,
		TenantID:      tenantID,
		ClaimType:     req.ClaimType,
		Status:        "generated",
		ProofData:     proofBuf.Bytes(),
		PublicWitness: pubBuf.Bytes(),
		CreatedAt:     now,
	}

	mu.Lock()
	proofs[proofID] = p
	mu.Unlock()

	log.Printf("[zkp] proof generated: id=%s tenant=%s claim=%s", proofID, tenantID, req.ClaimType)

	resp := models.ProveResponse{
		ProofID:       proofID,
		ClaimType:     req.ClaimType,
		Status:        "generated",
		CreatedAt:     now,
		ProofData:     base64.StdEncoding.EncodeToString(proofBuf.Bytes()),
		PublicWitness: base64.StdEncoding.EncodeToString(pubBuf.Bytes()),
	}

	writeJSON(w, http.StatusOK, resp)
}

func VerifyHandler(w http.ResponseWriter, r *http.Request) {
	setupOnce.Do(initCircuits)

	proofID := r.PathValue("id")
	if proofID == "" {
		writeError(w, http.StatusBadRequest, "proof id is required")
		return
	}

	mu.RLock()
	p, ok := proofs[proofID]
	mu.RUnlock()

	if !ok {
		writeError(w, http.StatusNotFound, "proof not found")
		return
	}

	if len(p.ProofData) == 0 || len(p.PublicWitness) == 0 {
		writeError(w, http.StatusBadRequest, "proof data is incomplete")
		return
	}

	proof := groth16.NewProof(ecc.BN254)
	if _, err := proof.ReadFrom(bytes.NewReader(p.ProofData)); err != nil {
		log.Printf("[zkp] proof deserialization error: %v", err)
		writeError(w, http.StatusInternalServerError, "failed to deserialize proof")
		return
	}

	publicWitness, err := witness.New(ecc.BN254.ScalarField())
	if err != nil {
		log.Printf("[zkp] witness allocation error: %v", err)
		writeError(w, http.StatusInternalServerError, "failed to allocate witness")
		return
	}
	if _, err = publicWitness.ReadFrom(bytes.NewReader(p.PublicWitness)); err != nil {
		log.Printf("[zkp] witness deserialization error: %v", err)
		writeError(w, http.StatusInternalServerError, "failed to deserialize public witness")
		return
	}

	verifyErr := groth16.Verify(proof, vk, publicWitness)
	now := time.Now()

	mu.Lock()
	if entry, exists := proofs[proofID]; exists {
		entry.VerifiedAt = &now
		if verifyErr == nil {
			entry.Status = "verified"
		} else {
			entry.Status = "failed"
		}
	}
	mu.Unlock()

	valid := verifyErr == nil
	message := "Proof verified successfully"
	if !valid {
		message = "Proof verification failed"
	}

	log.Printf("[zkp] proof verified: id=%s valid=%v", proofID, valid)

	resp := models.VerifyResponse{
		ProofID: proofID,
		Valid:   valid,
		Message: message,
	}

	writeJSON(w, http.StatusOK, resp)
}

func ListProofsHandler(w http.ResponseWriter, r *http.Request) {
	setupOnce.Do(initCircuits)

	tenantID := middleware.GetTenantID(r.Context())

	mu.RLock()
	defer mu.RUnlock()

	items := make([]models.ProofListItem, 0)
	for _, p := range proofs {
		if p.TenantID == tenantID || tenantID == "admin" {
			items = append(items, models.ProofListItem{
				ID:        p.ID,
				TenantID:  p.TenantID,
				ClaimType: p.ClaimType,
				Status:    p.Status,
				CreatedAt: p.CreatedAt,
			})
		}
	}

	writeJSON(w, http.StatusOK, map[string]interface{}{
		"proofs": items,
	})
}

func writeJSON(w http.ResponseWriter, status int, data interface{}) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(data)
}

func writeError(w http.ResponseWriter, status int, message string) {
	writeJSON(w, status, models.ErrorResponse{Error: message})
}
