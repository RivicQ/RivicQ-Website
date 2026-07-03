package circuits

import "github.com/consensys/gnark/frontend"

// ComplianceCircuit proves knowledge of a secret value whose square
// equals a public commitment. This is a classic ZKP pattern:
// prove you know x such that x² = y without revealing x.
//
// In this module, the secret encodes compliance evidence (e.g.,
// migration status, key strength score) and the commitment is the
// public verification token.
type ComplianceCircuit struct {
	SecretValue frontend.Variable `gnark:"secret,secret"`
	Commitment  frontend.Variable `gnark:"commitment,public"`
}

func (c *ComplianceCircuit) Define(api frontend.API) error {
	squared := api.Mul(c.SecretValue, c.SecretValue)
	api.AssertIsEqual(squared, c.Commitment)
	return nil
}
