import { Badge } from '../components/Badge';
import { SectionHeader } from '../components/SectionHeader';
import { AlgoTable } from '../components/AlgoTable';
import { ComplianceBadge } from '../components/ComplianceBadge';
import { CTABlock } from '../components/CTABlock';
import AnimatedBackground from '../components/AnimatedBackground';
import { regulations, encryptionStandards, pqcStandards } from '../data/standards';
import { Link } from 'react-router-dom';
import { ExternalLink, BookOpen, Calendar, Clock, AlertTriangle } from 'lucide-react';

const deadlines: { label: string; value: string; note: string; highlight?: boolean }[] = [
  {
    label: 'DORA',
    value: 'EU Digital Operational Resilience Act — in effect',
    note: 'Jan 2025',
    highlight: true,
  },
  {
    label: 'NIS2',
    value: 'EU Network & Information Security Directive — in effect',
    note: 'Oct 2024',
    highlight: true,
  },
  {
    label: 'NIST PQC Mandate',
    value: 'FIPS 203/204/205 migration for US federal agencies',
    note: '2035',
    highlight: true,
  },
  {
    label: 'BSI TR-02102',
    value: 'German cryptographic guideline — annual updates',
    note: '2026',
    highlight: true,
  },
  {
    label: 'PCI DSS v4.0',
    value: 'Payment card industry encryption standard',
    note: '2025',
    highlight: false,
  },
  {
    label: 'EU AI Act',
    value: 'AI cryptographic security requirements',
    note: '2026 phased',
    highlight: false,
  },
  {
    label: 'FDA Cybersecurity',
    value: 'Medical device security (CSPM/SBOM required)',
    note: '2026',
    highlight: false,
  },
  {
    label: 'EO 14028',
    value: 'US software supply chain security',
    note: 'In effect',
    highlight: false,
  },
];

const deadlineDetails = [
  {
    reg: 'DORA (EU)',
    body: 'European Union',
    description:
      'The Digital Operational Resilience Act mandates cryptographic agility for EU financial institutions. Article 9 requires documented, testable processes for algorithm migration. Financial entities must maintain cryptographic inventory (CSPM), conduct regular risk assessments, and implement compensating controls.',
    deadline: 'In effect since January 2025',
    impact: 'Banks, fintech, payment processors, insurers',
    penalty: 'Up to 2% of annual global turnover',
    source: 'https://www.digital-operational-resilience-act.com/',
    blogRef: '/blog/dora-compliance-pqc',
  },
  {
    reg: 'NIS2 (EU)',
    body: 'European Union',
    description:
      'Expands cybersecurity requirements to critical infrastructure sectors. Requires supply chain security, cryptographic compliance, and incident reporting. All essential and important entities must implement state-of-the-art encryption.',
    deadline: 'In effect since October 2024',
    impact: 'Energy, transport, healthcare, digital infrastructure',
    penalty: 'Up to €10M or 2% of turnover',
    source: 'https://www.nisdirective.eu/',
    blogRef: '/blog/dora-compliance-pqc',
  },
  {
    reg: 'NIST PQC Mandate',
    body: 'United States',
    description:
      'Executive Order 14306 mandates US federal agencies to migrate to NIST-approved PQC algorithms (FIPS 203: ML-KEM, FIPS 204: ML-DSA, FIPS 205: SLH-DSA) by 2035. This sets the global timeline for cryptographic transition.',
    deadline: '2035 — agency-wide PQC adoption',
    impact: 'All US federal agencies and their contractors',
    penalty: 'Non-compliant systems decommissioned',
    source: 'https://www.cisa.gov/quantum',
    blogRef: '/blog/nist-pqc-standards-2024',
  },
  {
    reg: 'BSI TR-02102',
    body: 'Germany',
    description:
      'German Federal Office for Information Security (BSI) technical guideline for cryptographic procedures. Recommends PQC migration timeline aligned with NIST FIPS standards. Annual updates reflect evolving threat landscape.',
    deadline: 'Updated annually — 2026 edition in progress',
    impact: 'German government, critical infrastructure',
    penalty: 'Regulatory audit findings',
    source:
      'https://www.bsi.bund.de/DE/Themen/Unternehmen-und-Organisationen/Standards-und-Zertifizierung/Technische-Richtlinien/TR-nach-Thema-sortiert/tr02102.html',
    blogRef: null,
  },
  {
    reg: 'PCI DSS v4.0',
    body: 'Industry Standard',
    description:
      'Payment Card Industry Data Security Standard v4.0 requires documented cryptographic implementations, key management procedures, and risk assessments. New requirements for cryptographic agility and quantum readiness.',
    deadline: '2025 enforcement',
    impact: 'All payment card processors and merchants',
    penalty: 'Fines, loss of processing privileges',
    source: 'https://www.pcisecuritystandards.org/',
    blogRef: null,
  },
  {
    reg: 'CERT-In (India)',
    body: 'India',
    description:
      'Indian Computer Emergency Response Team guidelines for cryptographic security in government and critical infrastructure. Recommends transition to quantum-safe algorithms for long-term data protection.',
    deadline: 'Ongoing guidance',
    impact: 'Indian government, financial, telecom sectors',
    penalty: 'Compliance notices',
    source: 'https://www.cert-in.org.in/',
    blogRef: null,
  },
];

export default function Compliance() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <AnimatedBackground
        variant="mesh"
        intensity="low"
        gradient={['#2563EB', '#3B82F6', '#60A5FA']}
      />
      <div
        style={{
          maxWidth: 960,
          margin: '0 auto',
          padding: '60px 24px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <SectionHeader
          title="Regulatory Compliance & Deadlines"
          subtitle="Your cryptographic migration deadlines are already in effect. DORA, NIS2, NIST PQC mandate, and BSI guidelines all require cryptographic agility today. Map your compliance obligations with our deadline tracker."
          badge={<Badge variant="amber">Compliance Deadlines</Badge>}
        />

        {/* Urgent alert */}
        <div
          style={{
            display: 'flex',
            gap: 12,
            alignItems: 'flex-start',
            padding: '16px 20px',
            borderRadius: 12,
            marginBottom: 32,
            background: 'rgba(217,119,6,0.08)',
            border: '1px solid rgba(217,119,6,0.2)',
          }}
        >
          <AlertTriangle
            size={20}
            style={{ color: 'var(--rq-warning)', flexShrink: 0, marginTop: 2 }}
          />
          <div>
            <div
              style={{
                fontWeight: 700,
                fontFamily: 'var(--rq-font-heading)',
                fontSize: '0.9rem',
                marginBottom: 4,
              }}
            >
              HNDL Threat Active — Your Encrypted Data Is Being Harvested Today
            </div>
            <p
              style={{
                margin: 0,
                color: 'var(--rq-text-secondary)',
                fontSize: '0.82rem',
                lineHeight: 1.6,
              }}
            >
              Nation-state actors are collecting encrypted data now for future decryption. Any data
              that must remain confidential beyond 10 years is at risk. Read our deep dive:{' '}
              <Link to="/blog/harvest-now-decrypt-later" style={{ fontWeight: 600 }}>
                Harvest Now, Decrypt Later: The Quantum Threat Already Underway
              </Link>
            </p>
          </div>
        </div>

        {/* Deadline overview table */}
        <h3
          style={{
            fontFamily: 'var(--rq-font-heading)',
            fontSize: '1rem',
            fontWeight: 700,
            marginBottom: 12,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <Clock size={18} style={{ color: 'var(--rq-primary)' }} />
          Regulatory Deadline Overview
        </h3>
        <AlgoTable data={deadlines} />

        {/* Detailed regulatory breakdown */}
        <h3
          style={{
            fontFamily: 'var(--rq-font-heading)',
            fontSize: '1rem',
            fontWeight: 700,
            marginTop: 40,
            marginBottom: 16,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <BookOpen size={18} style={{ color: 'var(--rq-primary)' }} />
          Regulatory Deep Dive
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 40 }}>
          {deadlineDetails.map(d => (
            <div
              key={d.reg}
              style={{
                border: '1px solid var(--rq-border)',
                borderRadius: 12,
                padding: 24,
                background: 'var(--rq-white)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                  gap: 8,
                  marginBottom: 8,
                }}
              >
                <div>
                  <h4
                    style={{
                      fontFamily: 'var(--rq-font-heading)',
                      fontSize: '1rem',
                      fontWeight: 700,
                      display: 'inline',
                    }}
                  >
                    {d.reg}
                  </h4>
                  <span style={{ color: 'var(--rq-muted)', fontSize: '0.8rem', marginLeft: 8 }}>
                    {d.body}
                  </span>
                </div>
                <ComplianceBadge text={d.deadline} />
              </div>
              <p
                style={{
                  color: 'var(--rq-text-secondary)',
                  fontSize: '0.85rem',
                  lineHeight: 1.7,
                  margin: '0 0 10px',
                }}
              >
                {d.description}
              </p>
              <div
                style={{
                  display: 'flex',
                  gap: 16,
                  flexWrap: 'wrap',
                  fontSize: '0.8rem',
                  marginBottom: 10,
                }}
              >
                <span style={{ color: 'var(--rq-muted)' }}>
                  <strong>Scope:</strong> {d.impact}
                </span>
                {d.penalty && (
                  <span style={{ color: 'var(--rq-warning)' }}>
                    <strong>Penalty:</strong> {d.penalty}
                  </span>
                )}
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                <a
                  href={d.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    fontSize: '0.8rem',
                    color: 'var(--rq-primary)',
                    fontWeight: 600,
                  }}
                >
                  Official Source <ExternalLink size={12} />
                </a>
                {d.blogRef && (
                  <Link
                    to={d.blogRef}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      fontSize: '0.8rem',
                      color: 'var(--rq-accent-dark)',
                      fontWeight: 600,
                    }}
                  >
                    Read Blog Analysis <BookOpen size={12} />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* PQC Standards Reference */}
        <div style={{ marginBottom: 40 }}>
          <h3
            style={{
              fontFamily: 'var(--rq-font-heading)',
              fontSize: '1rem',
              fontWeight: 700,
              marginBottom: 12,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <Calendar size={18} style={{ color: 'var(--rq-primary)' }} />
            NIST PQC Standards Reference
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {pqcStandards.map(s => (
              <div
                key={s.standard}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '12px 16px',
                  border: '1px solid var(--rq-border)',
                  borderRadius: 8,
                  fontSize: '0.85rem',
                }}
              >
                <ComplianceBadge text={s.standard} />
                <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{s.algorithm}</span>
                <span style={{ color: 'var(--rq-muted)', fontSize: '0.8rem' }}>
                  → replaces {s.replaces}
                </span>
                <span
                  style={{
                    marginLeft: 'auto',
                    fontSize: '0.7rem',
                    fontFamily: 'var(--rq-font-mono)',
                    color: s.status === 'live' ? 'var(--rq-success)' : 'var(--rq-warning)',
                  }}
                >
                  {s.status === 'live' ? '✓ Standardized' : '○ Selected'}
                </span>
              </div>
            ))}
          </div>
          <Link
            to="/blog/nist-pqc-standards-2024"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              marginTop: 12,
              fontSize: '0.85rem',
              fontWeight: 600,
              color: 'var(--rq-primary)',
            }}
          >
            Read: NIST PQC Standards — A Complete Guide for 2026 <ExternalLink size={12} />
          </Link>
        </div>

        {/* Encryption Standards */}
        <div style={{ marginBottom: 40 }}>
          <h3
            style={{
              fontFamily: 'var(--rq-font-heading)',
              fontSize: '1rem',
              fontWeight: 700,
              marginBottom: 12,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <BookOpen size={18} style={{ color: 'var(--rq-primary)' }} />
            PQ-Safe Encryption Standards
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {encryptionStandards
              .filter(s => s.pqcReady)
              .map(s => (
                <div
                  key={s.name}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '10px 16px',
                    border: '1px solid var(--rq-border)',
                    borderRadius: 8,
                    fontSize: '0.85rem',
                  }}
                >
                  <ComplianceBadge text={s.name} />
                  <span style={{ color: 'var(--rq-text)', fontSize: '0.8rem', fontWeight: 500 }}>
                    {s.family}
                  </span>
                  <span style={{ color: 'var(--rq-muted)', flex: 1, fontSize: '0.78rem' }}>
                    {s.use}
                  </span>
                  <span
                    style={{
                      color: 'var(--rq-success)',
                      fontSize: '0.7rem',
                      fontFamily: 'var(--rq-font-mono)',
                    }}
                  >
                    ✓ PQ-Safe
                  </span>
                </div>
              ))}
          </div>
        </div>

        {/* Key Regulations */}
        <div style={{ marginBottom: 40 }}>
          <h3
            style={{
              fontFamily: 'var(--rq-font-heading)',
              fontSize: '1rem',
              fontWeight: 700,
              marginBottom: 12,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <ExternalLink size={18} style={{ color: 'var(--rq-primary)' }} />
            Full Regulatory References
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {regulations.map(r => (
              <div
                key={r.name}
                style={{ border: '1px solid var(--rq-border)', borderRadius: 8, padding: 16 }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <ComplianceBadge text={r.name} />
                  <span style={{ color: 'var(--rq-muted)', fontSize: '0.8rem' }}>{r.body}</span>
                </div>
                <p
                  style={{
                    margin: 0,
                    color: 'var(--rq-text-secondary)',
                    fontSize: '0.85rem',
                    lineHeight: 1.6,
                  }}
                >
                  {r.summary}
                </p>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: 8,
                    flexWrap: 'wrap',
                    gap: 8,
                  }}
                >
                  <span
                    style={{
                      color: 'var(--rq-amber)',
                      fontSize: '0.8rem',
                      fontFamily: 'var(--rq-font-mono)',
                    }}
                  >
                    Deadline: {r.deadline}
                  </span>
                  <a
                    href={r.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      fontSize: '0.78rem',
                      color: 'var(--rq-primary)',
                      fontWeight: 500,
                    }}
                  >
                    View Regulation <ExternalLink size={11} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <CTABlock
          title="Assess Your Encryption Compliance"
          text="Free CSPM+QBOM pilot includes a regulatory gap analysis report mapped to DORA, NIS2, NIST, and BSI requirements."
          label="Request Compliance Audit"
          href="/enterprise"
        />
      </div>
    </div>
  );
}
