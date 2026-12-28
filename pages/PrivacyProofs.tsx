import { useState, useEffect, useCallback } from 'react';
import { Badge } from '../components/Badge';
import { Shield, CheckCircle, XCircle, Loader, Download, FileText, Eye, Lock } from 'lucide-react';
import {
  generateProof,
  verifyProof,
  listProofs,
  CLAIM_OPTIONS,
  ProveResponse,
  VerifyResponse,
  ProofListItem,
  formatDate,
  getStatusColor,
} from '../services/zkpService';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function PrivacyProofs() {
  const [claimType, setClaimType] = useState('pqc_migration_status');
  const [secretValue, setSecretValue] = useState('');
  const [proofStatus, setProofStatus] = useState<Status>('idle');
  const [proofResult, setProofResult] = useState<ProveResponse | null>(null);
  const [proofError, setProofError] = useState('');

  const [verifyId, setVerifyId] = useState('');
  const [verifyStatus, setVerifyStatus] = useState<Status>('idle');
  const [verifyResult, setVerifyResult] = useState<VerifyResponse | null>(null);
  const [verifyError, setVerifyError] = useState('');

  const [proofs, setProofs] = useState<ProofListItem[]>([]);
  const [proofsStatus, setProofsStatus] = useState<Status>('idle');

  const fetchProofs = useCallback(async () => {
    setProofsStatus('loading');
    try {
      const res = await listProofs();
      setProofs(res.proofs);
      setProofsStatus('success');
    } catch (err) {
      setProofsStatus('error');
    }
  }, []);

  useEffect(() => {
    fetchProofs();
  }, [fetchProofs]);

  const handleGenerate = async () => {
    if (!claimType || !secretValue.trim()) return;

    setProofStatus('loading');
    setProofError('');
    setProofResult(null);

    try {
      const res = await generateProof({
        claim_type: claimType as 'pqc_migration_status' | 'no_weak_keys' | 'compliant_status',
        secret_value: secretValue.trim(),
      });
      setProofResult(res);
      setProofStatus('success');
      setSecretValue('');
      fetchProofs();
    } catch (err) {
      setProofError(err instanceof Error ? err.message : 'Failed to generate proof');
      setProofStatus('error');
    }
  };

  const handleVerify = async () => {
    if (!verifyId.trim()) return;

    setVerifyStatus('loading');
    setVerifyError('');
    setVerifyResult(null);

    try {
      const res = await verifyProof(verifyId.trim());
      setVerifyResult(res);
      setVerifyStatus('success');
      fetchProofs();
    } catch (err) {
      setVerifyError(err instanceof Error ? err.message : 'Failed to verify proof');
      setVerifyStatus('error');
    }
  };

  const handleDownload = (data: string | undefined, filename: string) => {
    if (!data) return;
    const blob = new Blob([data], { type: 'application/octet-stream' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ padding: '80px 24px 60px' }}>
      <div className="page-container" style={{ maxWidth: 1100 }}>
        {/* ─── Header ─── */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: 16,
            marginBottom: 40,
          }}
        >
          <div>
            <Badge variant="encrypt">Privacy & Proofs</Badge>
            <h1
              style={{
                fontFamily: 'var(--rq-font-heading)',
                fontSize: '1.6rem',
                fontWeight: 700,
                marginTop: 10,
                letterSpacing: '-0.02em',
              }}
            >
              Zero-Knowledge Privacy Module
            </h1>
            <p style={{ color: 'var(--rq-text-secondary)', fontSize: '0.88rem', marginTop: 4 }}>
              Generate and verify zk-SNARK proofs of compliance without revealing sensitive
              cryptographic assets.
            </p>
          </div>
        </div>

        {/* ─── Two-column layout ─── */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 24,
            marginBottom: 32,
          }}
          className="md:grid-cols-2"
        >
          {/* ─── Generate Proof Panel ─── */}
          <div className="card animate-fade-in-up">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: 'var(--rq-primary-dim)',
                  color: 'var(--rq-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Lock size={16} />
              </div>
              <div>
                <h2
                  style={{
                    fontFamily: 'var(--rq-font-heading)',
                    fontSize: '1rem',
                    fontWeight: 700,
                  }}
                >
                  Generate Private Proof
                </h2>
                <p style={{ color: 'var(--rq-muted)', fontSize: '0.78rem' }}>
                  Select a claim and provide evidence to generate a zero-knowledge proof.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label className="label">Claim Type</label>
                <select
                  value={claimType}
                  onChange={e => setClaimType(e.target.value)}
                  className="input"
                  style={{ cursor: 'pointer' }}
                >
                  {CLAIM_OPTIONS.map(opt => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <p style={{ color: 'var(--rq-muted)', fontSize: '0.72rem', marginTop: 4 }}>
                  {CLAIM_OPTIONS.find(o => o.value === claimType)?.description}
                </p>
              </div>

              <div>
                <label className="label">Evidence Value</label>
                <input
                  type="text"
                  value={secretValue}
                  onChange={e => setSecretValue(e.target.value)}
                  placeholder="Enter evidence value (e.g., migration status, key ID)"
                  className="input"
                  style={{ fontFamily: 'var(--rq-font-mono)', fontSize: '0.82rem' }}
                />
              </div>

              <button
                onClick={handleGenerate}
                disabled={proofStatus === 'loading' || !secretValue.trim()}
                className="btn btn-primary"
                style={{ alignSelf: 'flex-start', marginTop: 4 }}
              >
                {proofStatus === 'loading' ? (
                  <>
                    <Loader size={14} className="animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Shield size={14} />
                    Generate Proof
                  </>
                )}
              </button>

              {proofStatus === 'error' && (
                <div
                  style={{
                    padding: '10px 14px',
                    background: 'rgba(220,38,38,0.06)',
                    border: '1px solid rgba(220,38,38,0.2)',
                    borderRadius: 8,
                    color: 'var(--rq-error)',
                    fontSize: '0.82rem',
                  }}
                >
                  <XCircle size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                  {proofError}
                </div>
              )}

              {proofResult && (
                <div
                  style={{
                    padding: 16,
                    background: 'rgba(5,150,105,0.06)',
                    border: '1px solid rgba(5,150,105,0.2)',
                    borderRadius: 10,
                    animation: 'slideUp 0.3s ease-out',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                    <CheckCircle size={16} style={{ color: 'var(--rq-success)' }} />
                    <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>Proof Generated</span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 6,
                      fontSize: '0.82rem',
                    }}
                  >
                    <div>
                      <span style={{ color: 'var(--rq-muted)' }}>Proof ID: </span>
                      <span
                        style={{
                          fontFamily: 'var(--rq-font-mono)',
                          fontSize: '0.75rem',
                          wordBreak: 'break-all',
                        }}
                      >
                        {proofResult.proof_id}
                      </span>
                    </div>
                    <div>
                      <span style={{ color: 'var(--rq-muted)' }}>Claim: </span>
                      {CLAIM_OPTIONS.find(o => o.value === proofResult.claim_type)?.label ||
                        proofResult.claim_type}
                    </div>
                    <div>
                      <span style={{ color: 'var(--rq-muted)' }}>Created: </span>
                      {formatDate(proofResult.created_at)}
                    </div>
                    <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                      <button
                        onClick={() =>
                          handleDownload(
                            proofResult.proof_data,
                            `proof-${proofResult.proof_id}.bin`
                          )
                        }
                        className="btn btn-secondary btn-sm"
                        disabled={!proofResult.proof_data}
                      >
                        <Download size={12} /> Proof
                      </button>
                      <button
                        onClick={() =>
                          handleDownload(
                            proofResult.public_witness,
                            `witness-${proofResult.proof_id}.bin`
                          )
                        }
                        className="btn btn-secondary btn-sm"
                        disabled={!proofResult.public_witness}
                      >
                        <FileText size={12} /> Witness
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ─── Verify Proof Panel ─── */}
          <div className="card animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: 'rgba(11,170,138,0.1)',
                  color: 'var(--rq-accent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Eye size={16} />
              </div>
              <div>
                <h2
                  style={{
                    fontFamily: 'var(--rq-font-heading)',
                    fontSize: '1rem',
                    fontWeight: 700,
                  }}
                >
                  Verifier Demo
                </h2>
                <p style={{ color: 'var(--rq-muted)', fontSize: '0.78rem' }}>
                  Verify a previously generated proof by its ID.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label className="label">Proof ID</label>
                <input
                  type="text"
                  value={verifyId}
                  onChange={e => setVerifyId(e.target.value)}
                  placeholder="Paste proof ID to verify..."
                  className="input"
                  style={{ fontFamily: 'var(--rq-font-mono)', fontSize: '0.82rem' }}
                />
              </div>

              <button
                onClick={handleVerify}
                disabled={verifyStatus === 'loading' || !verifyId.trim()}
                className="btn btn-accent"
                style={{ alignSelf: 'flex-start' }}
              >
                {verifyStatus === 'loading' ? (
                  <>
                    <Loader size={14} className="animate-spin" />
                    Verifying...
                  </>
                ) : (
                  <>
                    <CheckCircle size={14} />
                    Verify Proof
                  </>
                )}
              </button>

              {verifyStatus === 'error' && (
                <div
                  style={{
                    padding: '10px 14px',
                    background: 'rgba(220,38,38,0.06)',
                    border: '1px solid rgba(220,38,38,0.2)',
                    borderRadius: 8,
                    color: 'var(--rq-error)',
                    fontSize: '0.82rem',
                  }}
                >
                  <XCircle size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                  {verifyError}
                </div>
              )}

              {verifyResult && (
                <div
                  style={{
                    padding: 16,
                    background: verifyResult.valid
                      ? 'rgba(5,150,105,0.06)'
                      : 'rgba(220,38,38,0.06)',
                    border: `1px solid ${verifyResult.valid ? 'rgba(5,150,105,0.2)' : 'rgba(220,38,38,0.2)'}`,
                    borderRadius: 10,
                    animation: 'scaleIn 0.3s ease-out',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    {verifyResult.valid ? (
                      <CheckCircle size={18} style={{ color: 'var(--rq-success)' }} />
                    ) : (
                      <XCircle size={18} style={{ color: 'var(--rq-error)' }} />
                    )}
                    <span
                      style={{
                        fontWeight: 600,
                        fontSize: '0.9rem',
                        color: verifyResult.valid ? 'var(--rq-success)' : 'var(--rq-error)',
                      }}
                    >
                      {verifyResult.valid ? 'Valid Proof' : 'Invalid Proof'}
                    </span>
                  </div>
                  <p style={{ color: 'var(--rq-text-secondary)', fontSize: '0.82rem', margin: 0 }}>
                    {verifyResult.message}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ─── Proof History ─── */}
        <div>
          <h2
            style={{
              fontFamily: 'var(--rq-font-heading)',
              fontSize: '1.1rem',
              fontWeight: 700,
              marginBottom: 14,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <FileText size={16} style={{ color: 'var(--rq-muted)' }} />
            Proof History
          </h2>

          {proofsStatus === 'loading' && (
            <div
              className="card"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 40,
                color: 'var(--rq-muted)',
                fontSize: '0.85rem',
              }}
            >
              <Loader size={16} className="animate-spin" style={{ marginRight: 8 }} />
              Loading proofs...
            </div>
          )}

          {proofsStatus === 'error' && (
            <div
              className="card"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 40,
                color: 'var(--rq-muted)',
                fontSize: '0.85rem',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <XCircle size={20} style={{ color: 'var(--rq-error)' }} />
              <span>Could not load proofs. Ensure the ZKP backend is running on port 8081.</span>
              <button onClick={fetchProofs} className="btn btn-secondary btn-sm">
                Retry
              </button>
            </div>
          )}

          {proofsStatus === 'success' && proofs.length === 0 && (
            <div
              className="card"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 40,
                color: 'var(--rq-muted)',
                fontSize: '0.85rem',
              }}
            >
              No proofs generated yet. Use the panel above to create your first zk-SNARK proof.
            </div>
          )}

          {proofs.length > 0 && (
            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ overflowX: 'auto' }}>
                <table
                  style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    fontSize: '0.82rem',
                  }}
                >
                  <thead>
                    <tr
                      style={{
                        borderBottom: '1px solid var(--rq-border-light)',
                        color: 'var(--rq-muted)',
                        fontSize: '0.72rem',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em',
                      }}
                    >
                      <th style={{ padding: '12px 20px', textAlign: 'left' }}>Proof ID</th>
                      <th style={{ padding: '12px 20px', textAlign: 'left' }}>Claim Type</th>
                      <th style={{ padding: '12px 20px', textAlign: 'left' }}>Status</th>
                      <th style={{ padding: '12px 20px', textAlign: 'left' }}>Created</th>
                      <th style={{ padding: '12px 20px', textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {proofs.map(p => (
                      <tr
                        key={p.id}
                        style={{
                          borderBottom: '1px solid var(--rq-border-light)',
                          transition: 'background 150ms',
                        }}
                        onMouseEnter={e => {
                          e.currentTarget.style.background = 'var(--rq-surface)';
                        }}
                        onMouseLeave={e => {
                          e.currentTarget.style.background = 'transparent';
                        }}
                      >
                        <td
                          style={{
                            padding: '14px 20px',
                            fontFamily: 'var(--rq-font-mono)',
                            fontSize: '0.75rem',
                            maxWidth: 200,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {p.id}
                        </td>
                        <td style={{ padding: '14px 20px' }}>
                          {CLAIM_OPTIONS.find(o => o.value === p.claim_type)?.label || p.claim_type}
                        </td>
                        <td style={{ padding: '14px 20px' }}>
                          <span
                            className={
                              p.status === 'verified'
                                ? 'badge badge-accent'
                                : p.status === 'failed'
                                  ? 'badge badge-amber'
                                  : 'badge badge-primary'
                            }
                          >
                            {p.status}
                          </span>
                        </td>
                        <td
                          style={{
                            padding: '14px 20px',
                            color: 'var(--rq-text-secondary)',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {formatDate(p.created_at)}
                        </td>
                        <td style={{ padding: '14px 20px', textAlign: 'right' }}>
                          <button
                            onClick={() => {
                              setVerifyId(p.id);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="btn btn-ghost btn-sm"
                            style={{ fontSize: '0.72rem' }}
                          >
                            Verify
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* ─── Info Banner ─── */}
        <div
          style={{
            marginTop: 40,
            padding: '16px 20px',
            background: 'var(--rq-primary-dim)',
            borderRadius: 10,
            border: '1px solid rgba(26,86,219,0.15)',
            display: 'flex',
            gap: 12,
            alignItems: 'flex-start',
          }}
        >
          <Lock size={18} style={{ color: 'var(--rq-primary)', flexShrink: 0, marginTop: 2 }} />
          <div>
            <div
              style={{ fontWeight: 600, fontSize: '0.85rem', fontFamily: 'var(--rq-font-heading)' }}
            >
              Zero-Knowledge Proofs Explained
            </div>
            <div
              style={{
                color: 'var(--rq-text-secondary)',
                fontSize: '0.8rem',
                lineHeight: 1.6,
                marginTop: 4,
              }}
            >
              zk-SNARKs allow you to prove a statement is true without revealing the underlying
              data. In this demo, the circuit uses MiMC hashing to prove knowledge of a secret value
              that matches a public commitment. This enables compliance verification (e.g., 'all
              assets are PQ-migrated') without exposing your cryptographic asset inventory. Each
              proof is tenant-isolated and authenticated via JWT.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
