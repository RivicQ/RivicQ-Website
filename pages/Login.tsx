import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import Logo from '../components/Logo';
import { Lock, Info, Github } from 'lucide-react';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');
const GITHUB_AUTH_URL = `${API_BASE}/api/auth/github`;

function useAuthToken() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const token = searchParams.get('token');
    const redirect = searchParams.get('redirect') || '/dashboard';
    if (token) {
      sessionStorage.setItem('rq_token', token);
      navigate(redirect, { replace: true });
    }
  }, [searchParams, navigate]);

  return searchParams.get('error') === 'auth_failed';
}

export default function Login() {
  const cancelled = useAuthToken();
  const [busy, setBusy] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  const handleGitHubLogin = async () => {
    setBusy(true);
    setUnavailable(false);
    try {
      const response = await fetch(`${API_BASE}/api/health`, {
        signal: AbortSignal.timeout(6000),
        cache: 'no-store',
      });
      const checks = response.ok ? (await response.json()).checks : null;
      // Older API deployments report build status but omit the login capability.
      const legacy = checks?.githubLogin === undefined && typeof checks?.build === 'string';
      if (checks?.githubLogin === true || legacy) {
        window.location.assign(`${GITHUB_AUTH_URL}?redirect=%2Fdashboard`);
        return;
      }
    } catch {
      // A static deployment may have no authentication service at this origin.
    }
    setUnavailable(true);
    setBusy(false);
  };

  return (
    <div
      style={{
        minHeight: 'calc(100vh - 68px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 24px',
        background: 'linear-gradient(135deg, var(--rq-bg) 0%, var(--rq-primary-dim) 100%)',
      }}
    >
      <div style={{ width: '100%', maxWidth: 420 }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Logo size="md" />
          </div>
        </div>

        <div className="card" style={{ padding: 36 }}>
          <div
            style={{
              background: 'rgba(217,119,6,0.08)',
              border: '1px solid rgba(217,119,6,0.2)',
              borderRadius: 8,
              padding: '10px 14px',
              marginBottom: 20,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              fontSize: '0.78rem',
              color: 'var(--rq-warning)',
            }}
          >
            <Info size={16} style={{ flexShrink: 0 }} />
            <span>Dashboard data is for demo purposes.</span>
          </div>

          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                margin: '0 auto 14px',
                background: 'var(--rq-primary-dim)',
                color: 'var(--rq-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Lock size={22} />
            </div>
            <h1
              style={{ fontFamily: 'var(--rq-font-heading)', fontSize: '1.3rem', fontWeight: 700 }}
            >
              Welcome back
            </h1>
            <p style={{ color: 'var(--rq-text-secondary)', fontSize: '0.85rem', marginTop: 4 }}>
              Sign in to your RivicQ dashboard
            </p>
          </div>

          <button
            type="button"
            className="btn btn-lg"
            onClick={handleGitHubLogin}
            disabled={busy}
            aria-busy={busy}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              background: '#24292e',
              color: '#fff',
              border: 'none',
              padding: '12px 20px',
              borderRadius: 8,
              cursor: busy ? 'wait' : 'pointer',
              fontSize: '0.9rem',
              fontWeight: 600,
            }}
          >
            <Github size={20} />
            {busy ? 'Checking sign-in…' : 'Sign in with GitHub'}
          </button>

          {!busy && (unavailable || cancelled) && (
            <p role="alert" style={{ marginTop: 16, fontSize: '0.9rem' }}>
              {unavailable
                ? 'GitHub sign-in is unavailable right now. Please try again later.'
                : 'GitHub sign-in was cancelled or could not be completed. Please try again.'}
            </p>
          )}

          <p style={{ color: 'var(--rq-text-secondary)', marginTop: 16, textAlign: 'center' }}>
            Email and password sign-in is unavailable.
          </p>

          <div
            style={{
              marginTop: 24,
              textAlign: 'center',
              fontSize: '0.85rem',
              color: 'var(--rq-text-secondary)',
            }}
          >
            Interested in early access?{' '}
            <Link to="/beta-signup" style={{ color: 'var(--rq-primary)', fontWeight: 600 }}>
              Request beta access
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
