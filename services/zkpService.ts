const ZKP_BASE = import.meta.env.VITE_ZKP_API_URL || '/api/v1/zkp';

export interface ProveRequest {
  claim_type: 'pqc_migration_status' | 'no_weak_keys' | 'compliant_status';
  secret_value: string;
}

export interface ProveResponse {
  proof_id: string;
  claim_type: string;
  status: string;
  created_at: string;
  proof_data?: string;
  public_witness?: string;
}

export interface VerifyResponse {
  proof_id: string;
  valid: boolean;
  message: string;
}

export interface ProofListItem {
  id: string;
  tenant_id: string;
  claim_type: string;
  status: string;
  created_at: string;
}

export interface ListProofsResponse {
  proofs: ProofListItem[];
}

export const CLAIM_OPTIONS: { value: string; label: string; description: string }[] = [
  {
    value: 'pqc_migration_status',
    label: 'PQC Migration Status',
    description:
      'Proves migration of cryptographic assets to post-quantum standards without revealing asset details.',
  },
  {
    value: 'no_weak_keys',
    label: 'No Weak Keys',
    description:
      'Proves absence of weak cryptographic keys (RSA-1024, MD5, etc.) without exposing the key inventory.',
  },
  {
    value: 'compliant_status',
    label: 'Compliance Status',
    description:
      'Proves regulatory compliance (DORA, NIS2) without disclosing specific control evidence.',
  },
];

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  const url = `${ZKP_BASE}${path}`;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };

  const token = typeof window !== 'undefined' ? sessionStorage.getItem('zkp_token') : null;
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(err.error || `HTTP ${res.status}`);
  }

  return res.json();
}

export async function generateProof(req: ProveRequest): Promise<ProveResponse> {
  return request<ProveResponse>('POST', '/prove', req);
}

export async function verifyProof(proofId: string): Promise<VerifyResponse> {
  return request<VerifyResponse>('GET', `/verify/${encodeURIComponent(proofId)}`);
}

export async function listProofs(): Promise<ListProofsResponse> {
  return request<ListProofsResponse>('GET', '/proofs');
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'generated':
      return 'var(--rq-primary)';
    case 'verified':
      return 'var(--rq-success)';
    case 'failed':
      return 'var(--rq-error)';
    default:
      return 'var(--rq-muted)';
  }
}

export function getStatusBadgeClass(status: string): string {
  switch (status) {
    case 'generated':
      return 'badge badge-primary';
    case 'verified':
      return 'badge badge-accent';
    case 'failed':
      return 'badge badge-amber';
    default:
      return 'badge badge-gray';
  }
}
