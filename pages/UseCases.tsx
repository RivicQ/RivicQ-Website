import { Badge } from '../components/Badge';
import { SectionHeader } from '../components/SectionHeader';
import { CTABlock } from '../components/CTABlock';
import AnimatedBackground from '../components/AnimatedBackground';
import { useCases } from '../data/useCases';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Globe,
  Shield,
  Database,
  Smartphone,
  Network,
  Banknote,
  Server,
  Wifi,
  HardDrive,
  ExternalLink,
} from 'lucide-react';

const industryUseCases = [
  {
    icon: Banknote,
    industry: 'Financial Services',
    challenges: [
      'DORA compliance mandates',
      'UPI/RTGS inter-bank encryption',
      '50+ year transaction data retention',
      'HSM key management at scale',
    ],
    solutions: [
      'CSPM+QBOM for cryptographic inventory',
      'CloudHSM with FIPS 140-3 key protection',
      'RQSP hybrid PQC for inter-bank TLS',
      'EaaS API for encryption modernization',
    ],
    blog: '/blog/dora-compliance-pqc',
  },
  {
    icon: Building2,
    industry: 'Government & Public Sector',
    challenges: [
      'NIST PQC mandate by 2035',
      'Aadhaar/GSTN portal encryption',
      'BSI TR-02102 compliance',
      'Sovereign key management',
    ],
    solutions: [
      'FIPS 140-3 certified HSM deployment',
      'On-prem and air-gapped configurations',
      'QBOM compliance reporting',
      'Citizen services encryption audit',
    ],
    blog: '/blog/harvest-now-decrypt-later',
  },
  {
    icon: Network,
    industry: 'Telecommunications',
    challenges: [
      '5G core network encryption',
      'SIM/eSIM key provisioning',
      'ETSI QSC 001 compliance',
      'Network slicing security',
    ],
    solutions: [
      'CloudHSM for subscriber authentication',
      'ETSI QSC-compliant PQC migration',
      'vHSM for distributed network functions',
      'QRNG entropy for key generation',
    ],
    blog: null,
  },
  {
    icon: Shield,
    industry: 'Critical Infrastructure',
    challenges: [
      'NIS2 compliance requirements',
      'Energy sector encryption',
      'SCADA/ICS communication security',
      'Long-term operational data protection',
    ],
    solutions: [
      'Cryptographic discovery across OT/IT',
      'QBOM risk scoring for legacy systems',
      'Hybrid PQC migration without downtime',
      'Regulatory gap analysis',
    ],
    blog: '/blog/enterprise-crypto-agility',
  },
  {
    icon: Smartphone,
    industry: 'Digital Identity & PKI',
    challenges: [
      'Certificate authority PQC migration',
      'Code signing key protection',
      'mTLS certificate chain modernization',
      'Zero-trust architecture enablement',
    ],
    solutions: [
      'ML-DSA-65 for post-quantum signatures',
      'CloudHSM for CA key custody',
      'Hybrid certificate chains (PQ+classical)',
      'PKI CSPM scanning and remediation',
    ],
    blog: '/blog/zero-trust-architecture',
  },
  {
    icon: HardDrive,
    industry: 'Healthcare & Life Sciences',
    challenges: [
      '50+ year data confidentiality requirement',
      'FDA cybersecurity guidelines',
      'Clinical trial data protection',
      'Patient records quantum-safe storage',
    ],
    solutions: [
      'CSPM for healthcare encryption audit',
      'AES-256-GCM + ML-KEM hybrid encryption',
      'QBOM for data-at-risk prioritization',
      'HSM-backed key lifecycle management',
    ],
    blog: null,
  },
  {
    icon: Globe,
    industry: 'Cloud & SaaS Providers',
    challenges: [
      'Multi-tenant key isolation',
      'BYOK (Bring Your Own Key) support',
      'Global regulatory compliance',
      'API-first encryption integration',
    ],
    solutions: [
      'EaaS API with per-tenant key domains',
      'PKCS#11 and KMIP HSM integration',
      'Multi-region key replication',
      'Developer SDK for frictionless PQC adoption',
    ],
    blog: '/blog/enterprise-crypto-agility',
  },
  {
    icon: Server,
    industry: 'Blockchain & Web3',
    challenges: [
      'Smart contract key protection',
      'Validator key quantum vulnerability',
      'Cross-chain bridge encryption',
      'Long-term asset custody',
    ],
    solutions: [
      'HSM-backed validator key storage',
      'PQC-enhanced wallet infrastructure',
      'ZK-proof integration with PQ security',
      'QBOM for blockchain crypto inventory',
    ],
    blog: '/blog/smart-contract-auditing',
  },
  {
    icon: Wifi,
    industry: 'IoT & Edge Computing',
    challenges: [
      'Resource-constrained device encryption',
      'Over-the-air (OTA) update signing',
      'Device identity and attestation',
      'Long device lifecycle (10+ years)',
    ],
    solutions: [
      'Lightweight PQC for constrained devices',
      'ML-DSA for OTA firmware signing',
      'CloudHSM for device key management',
      'CSPM for edge fleet crypto visibility',
    ],
    blog: null,
  },
];

export default function UseCases() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <AnimatedBackground
        variant="mesh"
        intensity="low"
        gradient={['#1A56DB', '#0BAA8A', '#2563EB']}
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
          title="Encryption Use Cases"
          subtitle="Real post-quantum migration scenarios across industries. Engineer-to-engineer, HSM-backed, and QBOM-assessed."
          badge={<Badge variant="encrypt">PQC Scenarios</Badge>}
        />

        {/* Industry deep-dive */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {industryUseCases.map((uc, i) => {
            const Icon = uc.icon;
            return (
              <div key={uc.industry} className="card" style={{ padding: 24 }}>
                <div
                  style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: 'var(--rq-primary-dim)',
                      color: 'var(--rq-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={20} />
                  </div>
                  <div style={{ flex: 1, minWidth: 250 }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        flexWrap: 'wrap',
                        marginBottom: 10,
                      }}
                    >
                      <h3
                        style={{
                          fontFamily: 'var(--rq-font-heading)',
                          fontSize: '1.05rem',
                          fontWeight: 700,
                        }}
                      >
                        {uc.industry}
                      </h3>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                      <div>
                        <div
                          style={{
                            fontSize: '0.72rem',
                            color: 'var(--rq-warning)',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                            marginBottom: 6,
                          }}
                        >
                          Challenges
                        </div>
                        <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                          {uc.challenges.map(c => (
                            <li
                              key={c}
                              style={{
                                fontSize: '0.82rem',
                                color: 'var(--rq-text-secondary)',
                                padding: '2px 0',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 6,
                              }}
                            >
                              <span style={{ color: 'var(--rq-warning)' }}>•</span> {c}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <div
                          style={{
                            fontSize: '0.72rem',
                            color: 'var(--rq-primary)',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                            marginBottom: 6,
                          }}
                        >
                          RivicQ Solutions
                        </div>
                        <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                          {uc.solutions.map(s => (
                            <li
                              key={s}
                              style={{
                                fontSize: '0.82rem',
                                color: 'var(--rq-text-secondary)',
                                padding: '2px 0',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 6,
                              }}
                            >
                              <span style={{ color: 'var(--rq-primary)' }}>→</span> {s}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    {uc.blog && (
                      <Link
                        to={uc.blog}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          marginTop: 10,
                          fontSize: '0.8rem',
                          color: 'var(--rq-primary)',
                          fontWeight: 600,
                        }}
                      >
                        Read related article <ExternalLink size={12} />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Standard use cases */}
        <div style={{ marginTop: 48 }}>
          <h3
            style={{
              fontFamily: 'var(--rq-font-heading)',
              fontSize: '1rem',
              fontWeight: 700,
              marginBottom: 14,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <Database size={18} style={{ color: 'var(--rq-primary)' }} />
            Standard Encryption Scenarios
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {useCases.map(uc => (
              <div
                key={uc.title}
                style={{
                  border: '1px solid var(--rq-border)',
                  borderRadius: 8,
                  padding: 16,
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
                    marginBottom: 4,
                  }}
                >
                  <h4
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: '0.9rem',
                      fontWeight: 700,
                      margin: 0,
                    }}
                  >
                    {uc.title}
                  </h4>
                  <Badge variant="primary">{uc.rq}</Badge>
                </div>
                <p
                  style={{
                    color: 'var(--rq-muted)',
                    fontSize: '0.82rem',
                    margin: 0,
                    lineHeight: 1.6,
                  }}
                >
                  {uc.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 48 }}>
          <CTABlock
            title="Have a Different Use Case?"
            text="Contact us to discuss your specific cryptographic migration requirements. We offer free CSPM+QBOM pilots for qualified engagements."
            label="Start Your PQC Assessment"
            href="/enterprise"
          />
        </div>
      </div>
    </div>
  );
}
