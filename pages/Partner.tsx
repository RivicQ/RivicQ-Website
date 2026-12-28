import React from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '../components/Badge';
import { SectionHeader } from '../components/SectionHeader';

import AnimatedBackground from '../components/AnimatedBackground';
import {
  ExternalLink,
  Shield,
  Users,
  Building2,
  ArrowRight,
  CheckCircle,
  Star,
  Award,
  Globe,
} from 'lucide-react';

function PartnerLogo({ name, width = 80 }: { name: string; width?: number }) {
  const s = width;
  const c = 'var(--rq-text-secondary)';
  const p = 'var(--rq-primary)';
  const a = 'var(--rq-accent)';

  const logos: Record<string, React.JSX.Element> = {
    ETSI: (
      <svg width={s} height={s * 0.4} viewBox="0 0 120 48" fill="none">
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="8"
          stroke={p}
          strokeWidth="1.5"
          fill="var(--rq-primary-dim)"
        />
        <text
          x="24"
          y="32"
          textAnchor="middle"
          fill={p}
          fontSize="18"
          fontWeight="700"
          fontFamily="var(--rq-font-heading)"
        >
          E
        </text>
        <text
          x="52"
          y="30"
          fill={c}
          fontSize="14"
          fontWeight="700"
          fontFamily="var(--rq-font-heading)"
        >
          ETSI
        </text>
        <text x="52" y="44" fill="var(--rq-muted)" fontSize="8" fontFamily="var(--rq-font-heading)">
          Standards
        </text>
      </svg>
    ),
    NIST: (
      <svg width={s} height={s * 0.4} viewBox="0 0 120 48" fill="none">
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="8"
          stroke={p}
          strokeWidth="1.5"
          fill="var(--rq-primary-dim)"
        />
        <text
          x="24"
          y="32"
          textAnchor="middle"
          fill={p}
          fontSize="18"
          fontWeight="700"
          fontFamily="var(--rq-font-heading)"
        >
          N
        </text>
        <text
          x="52"
          y="30"
          fill={c}
          fontSize="14"
          fontWeight="700"
          fontFamily="var(--rq-font-heading)"
        >
          NIST
        </text>
        <text x="52" y="44" fill="var(--rq-muted)" fontSize="8" fontFamily="var(--rq-font-heading)">
          Standards
        </text>
      </svg>
    ),
    BSI: (
      <svg width={s} height={s * 0.4} viewBox="0 0 120 48" fill="none">
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="8"
          stroke={p}
          strokeWidth="1.5"
          fill="var(--rq-primary-dim)"
        />
        <text
          x="24"
          y="32"
          textAnchor="middle"
          fill={p}
          fontSize="18"
          fontWeight="700"
          fontFamily="var(--rq-font-heading)"
        >
          B
        </text>
        <text
          x="52"
          y="30"
          fill={c}
          fontSize="14"
          fontWeight="700"
          fontFamily="var(--rq-font-heading)"
        >
          BSI
        </text>
        <text x="52" y="44" fill="var(--rq-muted)" fontSize="8" fontFamily="var(--rq-font-heading)">
          Security
        </text>
      </svg>
    ),
    TUBerlin: (
      <svg width={s} height={s * 0.4} viewBox="0 0 140 48" fill="none">
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="8"
          stroke={a}
          strokeWidth="1.5"
          fill="var(--rq-accent-light)"
        />
        <text
          x="24"
          y="32"
          textAnchor="middle"
          fill={a}
          fontSize="16"
          fontWeight="700"
          fontFamily="var(--rq-font-heading)"
        >
          TU
        </text>
        <text
          x="52"
          y="30"
          fill={c}
          fontSize="13"
          fontWeight="700"
          fontFamily="var(--rq-font-heading)"
        >
          TU Berlin
        </text>
        <text x="52" y="44" fill="var(--rq-muted)" fontSize="8" fontFamily="var(--rq-font-heading)">
          Research
        </text>
      </svg>
    ),
    Humboldt: (
      <svg width={s} height={s * 0.4} viewBox="0 0 140 48" fill="none">
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="8"
          stroke={a}
          strokeWidth="1.5"
          fill="var(--rq-accent-light)"
        />
        <text
          x="24"
          y="32"
          textAnchor="middle"
          fill={a}
          fontSize="14"
          fontWeight="700"
          fontFamily="var(--rq-font-heading)"
        >
          HU
        </text>
        <text
          x="52"
          y="30"
          fill={c}
          fontSize="13"
          fontWeight="700"
          fontFamily="var(--rq-font-heading)"
        >
          Humboldt
        </text>
        <text x="52" y="44" fill="var(--rq-muted)" fontSize="8" fontFamily="var(--rq-font-heading)">
          Innovation
        </text>
      </svg>
    ),
    Horizenlabs: (
      <svg width={s} height={s * 0.4} viewBox="0 0 140 48" fill="none">
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="8"
          stroke={a}
          strokeWidth="1.5"
          fill="var(--rq-accent-light)"
        />
        <text
          x="24"
          y="32"
          textAnchor="middle"
          fill={a}
          fontSize="14"
          fontWeight="700"
          fontFamily="var(--rq-font-heading)"
        >
          Hz
        </text>
        <text
          x="52"
          y="30"
          fill={c}
          fontSize="13"
          fontWeight="700"
          fontFamily="var(--rq-font-heading)"
        >
          Horizenlabs
        </text>
        <text x="52" y="44" fill="var(--rq-muted)" fontSize="8" fontFamily="var(--rq-font-heading)">
          ZK & Blockchain
        </text>
      </svg>
    ),
    EURA: (
      <svg width={s} height={s * 0.4} viewBox="0 0 130 48" fill="none">
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="8"
          stroke={p}
          strokeWidth="1.5"
          fill="var(--rq-primary-dim)"
        />
        <text
          x="24"
          y="32"
          textAnchor="middle"
          fill={p}
          fontSize="16"
          fontWeight="700"
          fontFamily="var(--rq-font-heading)"
        >
          E
        </text>
        <text
          x="52"
          y="30"
          fill={c}
          fontSize="13"
          fontWeight="700"
          fontFamily="var(--rq-font-heading)"
        >
          EURA AG
        </text>
        <text x="52" y="44" fill="var(--rq-muted)" fontSize="8" fontFamily="var(--rq-font-heading)">
          Critical Infra
        </text>
      </svg>
    ),
    LeapBerlin: (
      <svg width={s} height={s * 0.4} viewBox="0 0 130 48" fill="none">
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="8"
          stroke={a}
          strokeWidth="1.5"
          fill="var(--rq-accent-light)"
        />
        <text
          x="24"
          y="32"
          textAnchor="middle"
          fill={a}
          fontSize="14"
          fontWeight="700"
          fontFamily="var(--rq-font-heading)"
        >
          LB
        </text>
        <text
          x="52"
          y="30"
          fill={c}
          fontSize="13"
          fontWeight="700"
          fontFamily="var(--rq-font-heading)"
        >
          Leap Berlin
        </text>
        <text x="52" y="44" fill="var(--rq-muted)" fontSize="8" fontFamily="var(--rq-font-heading)">
          Quantum Hub
        </text>
      </svg>
    ),
    OptecBB: (
      <svg width={s} height={s * 0.4} viewBox="0 0 130 48" fill="none">
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="8"
          stroke={p}
          strokeWidth="1.5"
          fill="var(--rq-primary-dim)"
        />
        <text
          x="24"
          y="32"
          textAnchor="middle"
          fill={p}
          fontSize="14"
          fontWeight="700"
          fontFamily="var(--rq-font-heading)"
        >
          OB
        </text>
        <text
          x="52"
          y="30"
          fill={c}
          fontSize="13"
          fontWeight="700"
          fontFamily="var(--rq-font-heading)"
        >
          OptecBB
        </text>
        <text x="52" y="44" fill="var(--rq-muted)" fontSize="8" fontFamily="var(--rq-font-heading)">
          Photonics
        </text>
      </svg>
    ),
    BerlinPartner: (
      <svg width={s} height={s * 0.4} viewBox="0 0 140 48" fill="none">
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="8"
          stroke={p}
          strokeWidth="1.5"
          fill="var(--rq-primary-dim)"
        />
        <text
          x="24"
          y="32"
          textAnchor="middle"
          fill={p}
          fontSize="14"
          fontWeight="700"
          fontFamily="var(--rq-font-heading)"
        >
          BP
        </text>
        <text
          x="52"
          y="30"
          fill={c}
          fontSize="13"
          fontWeight="700"
          fontFamily="var(--rq-font-heading)"
        >
          Berlin Partner
        </text>
        <text x="52" y="44" fill="var(--rq-muted)" fontSize="8" fontFamily="var(--rq-font-heading)">
          Econ. Dev.
        </text>
      </svg>
    ),
    ScienceStartups: (
      <svg width={s} height={s * 0.4} viewBox="0 0 140 48" fill="none">
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="8"
          stroke={a}
          strokeWidth="1.5"
          fill="var(--rq-accent-light)"
        />
        <text
          x="24"
          y="32"
          textAnchor="middle"
          fill={a}
          fontSize="14"
          fontWeight="700"
          fontFamily="var(--rq-font-heading)"
        >
          S
        </text>
        <text
          x="52"
          y="30"
          fill={c}
          fontSize="12"
          fontWeight="700"
          fontFamily="var(--rq-font-heading)"
        >
          Science&Startups
        </text>
        <text x="52" y="44" fill="var(--rq-muted)" fontSize="8" fontFamily="var(--rq-font-heading)">
          Research Platform
        </text>
      </svg>
    ),
    BerlinCyber: (
      <svg width={s} height={s * 0.4} viewBox="0 0 140 48" fill="none">
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="8"
          stroke={p}
          strokeWidth="1.5"
          fill="var(--rq-primary-dim)"
        />
        <text
          x="24"
          y="32"
          textAnchor="middle"
          fill={p}
          fontSize="14"
          fontWeight="700"
          fontFamily="var(--rq-font-heading)"
        >
          BC
        </text>
        <text
          x="52"
          y="30"
          fill={c}
          fontSize="12"
          fontWeight="700"
          fontFamily="var(--rq-font-heading)"
        >
          Berlin Cyber Sec.
        </text>
        <text x="52" y="44" fill="var(--rq-muted)" fontSize="8" fontFamily="var(--rq-font-heading)">
          Alliance
        </text>
      </svg>
    ),
  };

  return (
    logos[name] || (
      <svg width={s} height={s * 0.4} viewBox="0 0 120 48" fill="none">
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="8"
          stroke={c}
          strokeWidth="1"
          fill="var(--rq-surface)"
        />
        <text x="24" y="32" textAnchor="middle" fill={c} fontSize="12" fontWeight="700">
          {name.charAt(0)}
        </text>
        <text x="52" y="30" fill={c} fontSize="11">
          {name}
        </text>
      </svg>
    )
  );
}

const partnerTiers = [
  {
    tier: 'Technology Partners',
    icon: Shield,
    color: 'var(--rq-primary)',
    desc: 'Integrate RivicQ encryption into your platform. ISV-friendly licensing with revenue share on EaaS.',
    partners: ['Horizenlabs', 'EURA AG', 'OptecBB'],
  },
  {
    tier: 'Research & Standards',
    icon: Award,
    color: 'var(--rq-accent)',
    desc: 'Academic collaboration and standards development. Joint publications, protocol design, and compliance frameworks.',
    partners: ['ETSI', 'NIST', 'BSI', 'TU Berlin', 'Humboldt', 'ScienceStartups'],
  },
  {
    tier: 'Ecosystem & Channel',
    icon: Globe,
    color: 'var(--rq-amber)',
    desc: 'Co-selling, co-marketing, and regional channel partnerships. Training, certification, and joint delivery.',
    partners: ['LeapBerlin', 'BerlinPartner', 'BerlinCyber'],
  },
];

const partnerLogos = [
  {
    name: 'ETSI',
    label: 'Standards Body',
    tags: ['ETSI QSC Delegate', 'PQC Standards', 'Telecom Security'],
  },
  {
    name: 'NIST',
    label: 'Standards Body',
    tags: ['FIPS 203/204/205', 'PQC Standardization', 'Crypto Agility'],
  },
  {
    name: 'BSI',
    label: 'National Security',
    tags: ['BSI Congress', 'TR-02102', 'Critical Infrastructure'],
  },
  {
    name: 'TUBerlin',
    label: 'Research University',
    tags: ['PQC Research', 'Side-Channel Analysis', 'HSM Security'],
  },
  {
    name: 'Humboldt',
    label: 'Innovation Transfer',
    tags: ['Deep-Tech Transfer', 'Commercialization', 'Startup Support'],
  },
  {
    name: 'Horizenlabs',
    label: 'ZK & Blockchain',
    tags: ['ZK Proofs', 'Blockchain Security', 'Long-term Data Protection'],
  },
  {
    name: 'EURA',
    label: 'Critical Infrastructure',
    tags: ['CloudHSM LOI', 'DACH Region', 'Regulated Environments'],
  },
  {
    name: 'LeapBerlin',
    label: 'Quantum Hub',
    tags: ['Quantum Technologies', 'Networking', 'Research-Industry Bridge'],
  },
  {
    name: 'BerlinPartner',
    label: 'Economic Dev.',
    tags: ['Startup Ecosystem', 'Funding Programs', 'Enterprise Connections'],
  },
  {
    name: 'OptecBB',
    label: 'Photonics Cluster',
    tags: ['QRNG Research', 'Photonic Encryption', 'Optical Components'],
  },
  {
    name: 'ScienceStartups',
    label: 'Research Platform',
    tags: ['Peer-Reviewed Pub.', '100/100 Program', 'Crypto Science'],
  },
  {
    name: 'BerlinCyber',
    label: 'Security Ecosystem',
    tags: ['Threat Research', 'Incident Response', 'Cyber Standards'],
  },
];

export default function Partner() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <AnimatedBackground
        variant="mesh"
        intensity="medium"
        gradient={['#1A56DB', '#0BAA8A', '#3B82F6']}
      />
      <div
        style={{
          maxWidth: 1000,
          margin: '0 auto',
          padding: '60px 24px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <SectionHeader
          title="Partner Program"
          subtitle="Technology alliances, research collaborations, and channel partnerships. Build on RivicQ's open-source PQC encryption platform and bring quantum-safe security to every organization."
          badge={<Badge variant="encrypt">Encryption Partners</Badge>}
        />

        {/* Stats bar */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: 12,
            marginBottom: 40,
          }}
        >
          {[
            { value: '12+', label: 'Ecosystem Partners' },
            { value: '3', label: 'Standards Bodies' },
            { value: '5', label: 'Research Partners' },
            { value: '3', label: 'Partner Tiers' },
          ].map(s => (
            <div
              key={s.label}
              style={{
                textAlign: 'center',
                padding: '20px 12px',
                background: 'rgba(255,255,255,0.6)',
                backdropFilter: 'blur(4px)',
                borderRadius: 12,
                border: '1px solid var(--rq-border-light)',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--rq-font-heading)',
                  fontSize: '1.6rem',
                  fontWeight: 700,
                  color: 'var(--rq-primary)',
                  letterSpacing: '-0.03em',
                }}
              >
                {s.value}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--rq-text-secondary)', marginTop: 4 }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Partner Tiers */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 16,
            marginBottom: 48,
          }}
        >
          {partnerTiers.map(t => {
            const Icon = t.icon;
            return (
              <div key={t.tier} className="card" style={{ borderTop: `3px solid ${t.color}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      background: `${t.color}12`,
                      color: t.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon size={18} />
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--rq-font-heading)',
                      fontSize: '0.95rem',
                      fontWeight: 700,
                      margin: 0,
                    }}
                  >
                    {t.tier}
                  </h3>
                </div>
                <p
                  style={{
                    color: 'var(--rq-text-secondary)',
                    fontSize: '0.85rem',
                    lineHeight: 1.6,
                    margin: '0 0 12px',
                  }}
                >
                  {t.desc}
                </p>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {t.partners.map(p => (
                    <span key={p} className="tag">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* What We Do — expanded section */}
        <div style={{ marginBottom: 48 }}>
          <h2
            style={{
              fontFamily: 'var(--rq-font-heading)',
              fontSize: '1.2rem',
              fontWeight: 700,
              marginBottom: 16,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <Star size={18} style={{ color: 'var(--rq-primary)' }} />
            What We Do
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 14,
            }}
          >
            {[
              {
                icon: Shield,
                title: 'Post-Quantum Encryption',
                desc: 'NIST PQC algorithms (ML-KEM, ML-DSA, SLH-DSA), hybrid classical+PQC key derivation, and FIPS 140-3 HSM-backed key management for the quantum-safe era.',
              },
              {
                icon: Award,
                title: 'ZKP Privacy & Compliance',
                desc: 'Zero-knowledge proof engine for privacy-preserving compliance. Prove PQC migration status, weak key absence, and regulatory conformance without exposing sensitive cryptographic assets.',
              },
              {
                icon: Users,
                title: 'AI Agentic Security',
                desc: 'Autonomous AI security agents for continuous cryptographic posture monitoring, ML-driven threat detection, and self-healing encryption policy enforcement across your infrastructure.',
              },
              {
                icon: Building2,
                title: 'Resilient AI Systems',
                desc: 'Tamper-proof AI pipelines with quantum-safe authentication, encrypted model weights, and verifiable inference. Protecting critical ML infrastructure against quantum and classical threats.',
              },
            ].map((w, i) => {
              const Icon = w.icon;
              return (
                <div key={i} className="card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                    <div
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 8,
                        background: 'var(--rq-primary-dim)',
                        color: 'var(--rq-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon size={16} />
                    </div>
                    <h3 style={{ fontSize: '0.9rem', fontWeight: 700 }}>{w.title}</h3>
                  </div>
                  <p
                    style={{
                      color: 'var(--rq-text-secondary)',
                      fontSize: '0.82rem',
                      lineHeight: 1.6,
                      margin: 0,
                    }}
                  >
                    {w.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* All Partners with Logos */}
        <div style={{ marginBottom: 48 }}>
          <h2
            style={{
              fontFamily: 'var(--rq-font-heading)',
              fontSize: '1.2rem',
              fontWeight: 700,
              marginBottom: 16,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <Users size={18} style={{ color: 'var(--rq-primary)' }} />
            Our Ecosystem & Partners
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: 14,
            }}
          >
            {partnerLogos.map(p => (
              <div
                key={p.name}
                className="card"
                style={{ display: 'flex', gap: 16, alignItems: 'center' }}
              >
                <div style={{ flexShrink: 0 }}>
                  <PartnerLogo name={p.name} width={100} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      flexWrap: 'wrap',
                      marginBottom: 4,
                    }}
                  >
                    <h4
                      style={{
                        fontFamily: 'var(--rq-font-heading)',
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        margin: 0,
                      }}
                    >
                      {p.label}
                    </h4>
                    <ExternalLink size={11} style={{ color: 'var(--rq-muted)' }} />
                  </div>
                  <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                    {p.tags.map(t => (
                      <span key={t} className="tag" style={{ fontSize: '0.62rem' }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Partner Benefits */}
        <div
          className="card card-accent"
          style={{ marginBottom: 40, borderColor: 'var(--rq-primary)', padding: 32 }}
        >
          <h3
            style={{
              fontFamily: 'var(--rq-font-heading)',
              fontSize: '1.1rem',
              fontWeight: 700,
              marginBottom: 16,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <CheckCircle size={20} style={{ color: 'var(--rq-primary)' }} />
            Why Partner with RivicQ
          </h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 16,
            }}
          >
            {[
              {
                title: 'Revenue Share',
                desc: 'Competitive margins on EaaS, HSM, and enterprise license resell. Recurring revenue from encryption-as-a-service consumption.',
              },
              {
                title: 'Co-Marketing',
                desc: "Joint case studies, webinars, and event participation. Access to RivicQ's research network and standards body relationships.",
              },
              {
                title: 'Training & Certification',
                desc: 'Partner certification program for PQC migration consulting, HSM deployment, and CSPM+QBOM scanning services.',
              },
              {
                title: 'Early Access',
                desc: 'Private beta access to new products — ZKP Privacy Protocol, AI Agentic Security, and Resilient AI Systems before general availability.',
              },
              {
                title: 'Joint R&D',
                desc: 'Collaborate on PQC research, standards contributions, and co-developed solutions for critical infrastructure and regulated industries.',
              },
              {
                title: 'Dedicated Support',
                desc: 'SLA-backed engineering support, solutions architecture, and security review services for partner-delivered deployments.',
              },
            ].map(b => (
              <div key={b.title}>
                <h4
                  style={{
                    fontFamily: 'var(--rq-font-heading)',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    marginBottom: 4,
                  }}
                >
                  {b.title}
                </h4>
                <p
                  style={{
                    color: 'var(--rq-text-secondary)',
                    fontSize: '0.78rem',
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {b.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Join Section */}
        <div
          style={{
            border: '1px solid var(--rq-border)',
            borderRadius: 12,
            padding: 32,
            background: 'rgba(255,255,255,0.6)',
            backdropFilter: 'blur(4px)',
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <Badge variant="accent">Join Our Partner Network</Badge>
            <h3
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '1.2rem',
                fontWeight: 700,
                marginTop: 12,
                marginBottom: 8,
              }}
            >
              Become an Encryption Partner
            </h3>
            <p
              style={{
                color: 'var(--rq-text-secondary)',
                fontSize: '0.88rem',
                maxWidth: 500,
                margin: '0 auto 20px',
                lineHeight: 1.6,
              }}
            >
              Technology, integration, research, or channel partnership inquiries. We work with
              organizations of all sizes — from research labs to global system integrators.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
              <Link to="/enterprise?product=Partnership" className="btn btn-primary">
                Apply for Partnership <ArrowRight size={16} />
              </Link>
              <Link to="/ecosystem" className="btn btn-secondary">
                View Ecosystem <ExternalLink size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
