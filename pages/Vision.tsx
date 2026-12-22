import { Badge } from '../components/Badge';
import { SectionHeader } from '../components/SectionHeader';
import AnimatedBackground from '../components/AnimatedBackground';
import {
  Target,
  Eye,
  Shield,
  Zap,
  Globe,
  Code,
  BookOpen,
  Users,
  Award,
  ArrowRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Vision() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <AnimatedBackground
        variant="mesh"
        intensity="low"
        gradient={['#1A56DB', '#0BAA8A', '#2563EB']}
      />
      <div
        style={{
          maxWidth: 960,
          margin: '0 auto',
          padding: '80px 24px 60px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <SectionHeader
          title="Vision & Mission"
          subtitle="A quantum-safe world where every piece of encrypted data remains confidential — today, tomorrow, and in the quantum era. We make post-quantum cryptography practical, auditable, and deployable."
          badge={<Badge variant="primary">Vision & Mission</Badge>}
        />

        {/* Vision */}
        <div style={{ marginBottom: 56 }}>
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
              <Eye size={18} />
            </div>
            <h2
              style={{ fontFamily: 'var(--rq-font-heading)', fontSize: '1.3rem', fontWeight: 700 }}
            >
              Our Vision: A Quantum-Safe World
            </h2>
          </div>
          <div
            style={{
              lineHeight: 1.8,
              color: 'var(--rq-text-secondary)',
              fontSize: '0.95rem',
              marginBottom: 24,
            }}
          >
            <p style={{ marginBottom: 16 }}>
              The arrival of fault-tolerant quantum computers will render most of today's public-key
              cryptography obsolete. This is not a question of <em>if</em>, but <em>when</em>. At
              RivicQ, we are building the encryption infrastructure that makes the transition to
              post-quantum security seamless, auditable, and accessible to every organization.
            </p>
            <p style={{ marginBottom: 16 }}>
              We envision a world where cryptographic migration is no longer a crisis-driven
              scramble but a continuous, automated process — where every encryption key is
              quantum-safe, every cryptographic asset is inventoried and risk-scored, and every
              organization can prove its cryptographic posture to regulators, auditors, and
              customers.
            </p>
            <p>
              We believe that strong encryption is a fundamental right and a cornerstone of digital
              trust. By building open standards, developer-friendly tooling, and FIPS-validated
              hardware security, we are laying the foundation for the next 50 years of digital
              security.
            </p>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 14,
            }}
          >
            {[
              {
                icon: Shield,
                title: 'PQC for Everyone',
                desc: 'Post-quantum encryption should not be limited to tech giants. Every organization deserves quantum-safe protection.',
              },
              {
                icon: Zap,
                title: 'Automated Migration',
                desc: 'Cryptographic discovery, risk scoring, and remediation should be continuous and automated — not a manual audit every few years.',
              },
              {
                icon: Globe,
                title: 'Open Standards',
                desc: 'We contribute to ETSI, NIST, and IETF standards to ensure interoperability and transparency across the ecosystem.',
              },
              {
                icon: Eye,
                title: 'Cryptographic Visibility',
                desc: 'Every organization should have full visibility into its encryption posture — what algorithms, where, and at what risk.',
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="card" style={{ textAlign: 'center', padding: 24 }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 10,
                      margin: '0 auto 12px',
                      background: 'var(--rq-primary-dim)',
                      color: 'var(--rq-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon size={18} />
                  </div>
                  <h3 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: 6 }}>
                    {item.title}
                  </h3>
                  <p
                    style={{
                      color: 'var(--rq-text-secondary)',
                      fontSize: '0.8rem',
                      lineHeight: 1.6,
                      margin: 0,
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mission */}
        <div style={{ borderTop: '1px solid var(--rq-border)', paddingTop: 48 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: 'var(--rq-accent-light)',
                color: 'var(--rq-accent-dark)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Target size={18} />
            </div>
            <h2
              style={{ fontFamily: 'var(--rq-font-heading)', fontSize: '1.3rem', fontWeight: 700 }}
            >
              Our Mission: Make PQC Practical
            </h2>
          </div>
          <div
            style={{
              lineHeight: 1.8,
              color: 'var(--rq-text-secondary)',
              fontSize: '0.95rem',
              marginBottom: 24,
            }}
          >
            <p style={{ marginBottom: 16 }}>
              RivicQ exists to solve one problem: the world is not ready for quantum decryption, and
              the migration is too complex for most organizations to tackle alone. We bridge the gap
              between NIST PQC standards and real-world deployment.
            </p>
            <p style={{ marginBottom: 16 }}>
              We achieve this through three pillars: <strong>discovery</strong> (CSPM+QBOM scanning
              to know your encryption posture), <strong>hardware security</strong> (FIPS 140-3
              CloudHSM for quantum-safe key management), and <strong>migration</strong> (PQC
              transport protocols and developer SDKs).
            </p>
            <p>
              Everything we build is engineer-to-engineer — designed by security researchers for
              security teams. We are committed to open-source where possible, standards-driven
              development, and regulatory compliance by default. We measure our success by how many
              organizations we help migrate to quantum-safe encryption.
            </p>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 14,
            }}
          >
            {[
              {
                icon: Code,
                title: 'Open-Source First',
                desc: 'CSPM Scanner and QBOM specification are open-source. Cryptographic tooling should be transparent and community-driven.',
              },
              {
                icon: Shield,
                title: 'FIPS 140-3 Security',
                desc: 'Hardware-backed key management with FIPS 140-3 Level 3 HSM. Enterprise-grade security for every deployment.',
              },
              {
                icon: Target,
                title: 'Standards Leadership',
                desc: 'Active contributions to ETSI, NIST, and BSI standards. We help shape the regulations we comply with.',
              },
              {
                icon: Award,
                title: 'Regulatory Readiness',
                desc: 'DORA, NIS2, BSI TR-02102, PCI DSS v4.0 — compliance built into every product from day one.',
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="card" style={{ textAlign: 'center', padding: 24 }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 10,
                      margin: '0 auto 12px',
                      background: 'var(--rq-accent-light)',
                      color: 'var(--rq-accent-dark)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon size={18} />
                  </div>
                  <h3 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: 6 }}>
                    {item.title}
                  </h3>
                  <p
                    style={{
                      color: 'var(--rq-text-secondary)',
                      fontSize: '0.8rem',
                      lineHeight: 1.6,
                      margin: 0,
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <Link to="/story" className="btn btn-primary">
              Read Our Story <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
