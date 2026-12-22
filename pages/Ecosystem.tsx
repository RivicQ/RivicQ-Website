import { Badge } from '../components/Badge';
import { SectionHeader } from '../components/SectionHeader';
import { CTABlock } from '../components/CTABlock';
import AnimatedBackground from '../components/AnimatedBackground';
import {
  ExternalLink,
  MapPin,
  Users,
  BookOpen,
  Award,
  FlaskConical,
  Building2,
  Globe,
  GraduationCap,
} from 'lucide-react';

const ecosystemData = [
  {
    category: 'Academic & Research Partners',
    icon: FlaskConical,
    items: [
      {
        name: 'TU Berlin',
        type: 'Technical University',
        desc: 'Collaboration on post-quantum cryptography research, hardware security side-channel analysis, and FIPS 140-3 HSM security engineering. Joint research publications and student supervision.',
        link: 'https://www.tu.berlin/',
      },
      {
        name: 'Humboldt-Universität zu Berlin',
        type: 'Research University',
        desc: 'Partnership through Humboldt Innovation for technology transfer and deep-tech commercialization. Collaborative research on cryptographic protocols and quantum-safe infrastructure.',
        link: 'https://www.hu-berlin.de/',
      },
      {
        name: 'Berlin University Alliance',
        type: 'Cross-Institutional Alliance',
        desc: "Member of Berlin's leading university alliance advancing quantum-safe cryptography, post-quantum protocols, and encryption standards across FU Berlin, HU Berlin, TU Berlin, and Charité.",
        link: 'https://www.berlin-university-alliance.de/',
      },
    ],
  },
  {
    category: 'Standards Bodies & Policy',
    icon: Globe,
    items: [
      {
        name: 'ETSI — European Telecommunications Standards Institute',
        type: 'Standards Body',
        desc: 'Official ETSI / IQC Quantum-Safe Cryptography (QSC) delegate. Actively contributing to PQC encryption standards, hybrid protocol specifications (ETSI GR QSC 001), and industry-wide migration frameworks.',
        link: 'https://www.etsi.org/technologies/quantum-safe-cryptography',
      },
      {
        name: 'BSI — Bundesamt für Sicherheit in der Informationstechnik',
        type: 'National Cybersecurity Authority',
        desc: 'Presenter at BSI Congress on post-quantum encryption migration. Aligned with BSI TR-02102 technical guidelines for cryptographic procedures.',
        link: 'https://www.bsi.bund.de/',
      },
    ],
  },
  {
    category: 'Innovation & Ecosystem',
    icon: Building2,
    items: [
      {
        name: 'Leap Berlin',
        type: 'Quantum Technologies Hub',
        desc: "Member of Berlin's quantum technologies network connecting research, startups, industry, and funding for quantum-safe encryption and quantum computing applications.",
        link: 'https://leap-berlin.de/',
      },
      {
        name: 'Science and Startups',
        type: 'Research & Publishing Platform',
        desc: 'Selected for Science & Startups 100/100 program. Academic publisher and innovation platform for peer-reviewed cryptographic science and engineering.',
        link: 'https://scienceandstartups.com/',
      },
      {
        name: 'Berlin Partner für Wirtschaft und Technologie',
        type: 'Economic Development Agency',
        desc: "Supported by Berlin's economic development agency for startup ecosystem integration, funding programs, and enterprise partner connections.",
        link: 'https://www.berlin-partner.de/',
      },
      {
        name: 'Berlin Deep Tech Ecosystem',
        type: 'Deep Tech Community',
        desc: "Active member of Berlin's deep technology community, connecting PQC encryption startups, AI security ventures, and hardware security innovators with research institutions and enterprise pilots.",
        link: 'https://www.berlin.de/',
      },
      {
        name: 'OptecBB',
        type: 'Photonics & Optics Cluster',
        desc: 'Partner in Berlin-Brandenburg optics and photonics cluster for QRNG (quantum random number generation) and photonic encryption component research.',
        link: 'https://optecbb.de/',
      },
      {
        name: 'Venture Café Berlin',
        type: 'Innovation Community',
        desc: "Active participant in Berlin's innovation community hub, connecting entrepreneurs, researchers, and investors to advance deep-tech ventures in quantum-safe cryptography and cybersecurity.",
        link: 'https://www.venturecafeberlin.com/',
      },
      {
        name: 'Berlin Senate Department for Economics, Energy and Public Enterprises',
        type: 'Government & Policy',
        desc: "Engaged with Berlin's Senate administration to support the local quantum technology ecosystem, innovation funding programs, and the strategic positioning of Berlin as a European deep-tech capital.",
        link: 'https://www.berlin.de/sen/wirtschaft/',
      },
      {
        name: 'Berlin Quantum Alliance',
        type: 'Quantum Technologies Network',
        desc: "Connected to Berlin's quantum ecosystem initiative fostering collaboration between research institutions, startups, and industry in quantum computing, quantum communication, and quantum-safe encryption.",
        link: 'https://www.berlin-quantum.de/',
      },
    ],
  },
  {
    category: 'Industry Partners',
    icon: Users,
    items: [
      {
        name: 'EURA AG',
        type: 'Strategic Industry Partner',
        desc: 'Signed Letter of Intent for CloudHSM deployment in critical infrastructure and regulated environments. Developing joint go-to-market for PQC encryption solutions in the DACH region.',
        link: null,
      },
      {
        name: 'Horizenlabs',
        type: 'Blockchain & ZK Technology Partner',
        desc: "Strategic partnership to integrate RivicQ's PQC encryption and QBOM capabilities into next-generation blockchain and zero-knowledge proof infrastructure for long-term data protection.",
        link: null,
      },
    ],
  },
  {
    category: 'Security & Cyber Community',
    icon: Award,
    items: [
      {
        name: 'BSI Congress',
        type: 'Cybersecurity Conference',
        desc: "Presented research on post-quantum encryption migration strategies at the BSI Congress, Germany's premier cybersecurity event for critical infrastructure protection.",
        link: 'https://www.bsi.bund.de/',
      },
      {
        name: 'Berlin Cyber Security Alliance',
        type: 'Security Ecosystem',
        desc: "Member of Berlin's cybersecurity network for collaborative threat research, encryption standards development, and incident response coordination.",
        link: null,
      },
    ],
  },
];

const categoryIcons: Record<string, React.ComponentType<any>> = {
  'Academic & Research Partners': FlaskConical,
  'Standards Bodies & Policy': Globe,
  'Innovation & Ecosystem': Building2,
  'Industry Partners': Users,
  'Security & Cyber Community': Award,
};

export default function Ecosystem() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <AnimatedBackground
        variant="mesh"
        intensity="medium"
        gradient={['#1A56DB', '#2563EB', '#3B82F6']}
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
          title="Research Ecosystem & Partners"
          subtitle="RivicQ collaborates with leading research institutions, standards bodies, and industry partners across Berlin\'s quantum-safe encryption ecosystem. From TU Berlin to ETSI — we are building the PQC infrastructure together."
          badge={<Badge variant="encrypt">Research & Partners</Badge>}
        />

        {/* Ecosystem stats */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: 12,
            marginBottom: 40,
          }}
        >
          {[
            { value: '10+', label: 'Research Partners' },
            { value: '3', label: 'Standards Bodies' },
            { value: '2', label: 'Industry Partners' },
            { value: '5', label: 'University Collaborations' },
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

        {/* Ecosystem categories */}
        {ecosystemData.map(category => {
          const Icon = category.icon;
          return (
            <div key={category.category} style={{ marginBottom: 36 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  marginBottom: 14,
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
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
                <h3
                  style={{
                    fontFamily: 'var(--rq-font-heading)',
                    fontSize: '1rem',
                    fontWeight: 700,
                  }}
                >
                  {category.category}
                </h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {category.items.map(inst => (
                  <div
                    key={inst.name}
                    style={{
                      border: '1px solid var(--rq-border)',
                      borderRadius: 10,
                      padding: '18px 20px',
                      background: 'rgba(255,255,255,0.6)',
                      backdropFilter: 'blur(4px)',
                      transition: 'border-color 200ms, box-shadow 200ms',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = 'var(--rq-primary)';
                      e.currentTarget.style.boxShadow = 'var(--rq-shadow-sm)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = 'var(--rq-border)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        flexWrap: 'wrap',
                        gap: 8,
                        marginBottom: 6,
                      }}
                    >
                      <h4
                        style={{
                          fontFamily: 'var(--rq-font-heading)',
                          fontSize: '0.9rem',
                          fontWeight: 700,
                          margin: 0,
                        }}
                      >
                        {inst.link ? (
                          <a
                            href={inst.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              color: 'var(--rq-text)',
                              textDecoration: 'none',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 6,
                            }}
                          >
                            {inst.name}{' '}
                            <ExternalLink size={12} style={{ color: 'var(--rq-muted)' }} />
                          </a>
                        ) : (
                          inst.name
                        )}
                      </h4>
                      <Badge variant="primary">{inst.type}</Badge>
                    </div>
                    <p
                      style={{
                        color: 'var(--rq-text-secondary)',
                        fontSize: '0.82rem',
                        margin: 0,
                        lineHeight: 1.7,
                      }}
                    >
                      {inst.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {/* Publications & Research Output */}
        <div
          style={{
            border: '1px solid var(--rq-border)',
            borderRadius: 12,
            padding: 28,
            background: 'var(--rq-white)',
            marginBottom: 40,
          }}
        >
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
            Research Output & Publications
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              {
                title: 'QBOM Cryptographic Bill of Materials Specification v0.1',
                venue: 'Internal Publication',
                year: '2025',
                link: null,
              },
              {
                title: 'PQC Migration Strategies for Critical Infrastructure',
                venue: 'BSI Congress',
                year: '2025',
                link: null,
              },
              {
                title: 'Side-Channel Analysis of Lattice-Based KEM Implementations',
                venue: 'TU Berlin Research',
                year: '2025',
                link: null,
              },
              {
                title: 'ETSI GR QSC 001 — Quantum-Safe Cryptography Framework',
                venue: 'ETSI Contribution',
                year: '2026',
                link: 'https://www.etsi.org/technologies/quantum-safe-cryptography',
              },
              {
                title: 'Harvest Now, Decrypt Later: Risk Assessment Framework',
                venue: 'RivicQ Blog',
                year: '2026',
                link: '/blog/harvest-now-decrypt-later',
              },
              {
                title: 'Cryptographic Agility: Enterprise Migration Architecture',
                venue: 'RivicQ Blog',
                year: '2026',
                link: '/blog/enterprise-crypto-agility',
              },
            ].map(pub => (
              <div
                key={pub.title}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '8px 0',
                  borderBottom: '1px solid var(--rq-border-light)',
                  gap: 12,
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{pub.title}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--rq-muted)', marginTop: 2 }}>
                    {pub.venue} · {pub.year}
                  </div>
                </div>
                {pub.link && (
                  <a
                    href={pub.link}
                    target={pub.link.startsWith('http') ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    style={{
                      fontSize: '0.75rem',
                      color: 'var(--rq-primary)',
                      fontWeight: 600,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    Read <ExternalLink size={11} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        <CTABlock
          title="Partner With Us"
          text="Academic institutions, research labs, and industry partners — reach out to explore collaboration opportunities in quantum-safe encryption, HSM security, and PQC standards development."
          label="Contact Research Team"
          href="/enterprise"
        />
      </div>
    </div>
  );
}
