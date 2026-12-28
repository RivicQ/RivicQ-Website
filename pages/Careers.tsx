import { Badge } from '../components/Badge';
import { SectionHeader } from '../components/SectionHeader';
import { CTABlock } from '../components/CTABlock';
import AnimatedBackground from '../components/AnimatedBackground';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Users,
  Globe,
  Zap,
  Target,
  Send,
  Code,
  BookOpen,
  Shield,
  Bot,
  Building2,
  GraduationCap,
  Headphones,
  Megaphone,
  Paintbrush,
  Briefcase,
  Heart,
  Coffee,
  Sparkles,
} from 'lucide-react';

const ecosystemRoles = [
  {
    category: 'Engineering & Research',
    icon: Code,
    color: '#2563EB',
    roles: [
      {
        title: 'Cryptography Engineer',
        type: 'Full-time',
        locations: 'Berlin / Remote EU',
        desc: 'Implement and optimize NIST PQC algorithms (ML-KEM, ML-DSA) for production HSM and SDK deployments. Constant-time programming, side-channel analysis.',
      },
      {
        title: 'Cloud Infrastructure Engineer',
        type: 'Full-time',
        locations: 'Berlin / Remote',
        desc: "Architect and operate RivicQ's CloudHSM platform. Kubernetes, Terraform, zero-downtime deployments, multi-region HSM infrastructure.",
      },
      {
        title: 'AI Security Researcher',
        type: 'Full-time / Contract',
        locations: 'Remote / Berlin',
        desc: 'Lead research at the intersection of AI and PQC. LLM security, AI supply chain protection, ML-driven cryptographic analysis.',
      },
      {
        title: 'Security Researcher — PQC',
        type: 'Full-time',
        locations: 'Berlin / Remote',
        desc: 'Conduct research on post-quantum cryptography, side-channel analysis, and cryptographic protocol security. Publish findings and contribute to standards.',
      },
      {
        title: 'Software Development Engineer — SDK',
        type: 'Full-time',
        locations: 'Berlin / Remote EU',
        desc: "Build and maintain RivicQ's developer SDKs for Python, Go, Rust, Java, and TypeScript. Developer experience focused.",
      },
    ],
  },
  {
    category: 'Business & Sales',
    icon: Briefcase,
    color: '#0BAA8A',
    roles: [
      {
        title: 'Enterprise Sales — DACH',
        type: 'Full-time',
        locations: 'Berlin / Remote DE',
        desc: 'Drive enterprise encryption sales in Germany, Austria, and Switzerland. Government, finance, and critical infrastructure focus.',
      },
      {
        title: 'Enterprise Sales — North America',
        type: 'Full-time',
        locations: 'USA (Remote)',
        desc: 'Lead US enterprise sales for PQC encryption and CloudHSM. NIST mandate, federal, and Fortune 500 focus.',
      },
      {
        title: 'Enterprise Sales — India',
        type: 'Full-time',
        locations: 'India (Remote)',
        desc: 'Drive PQC encryption adoption in Indian markets. Government portals, fintech, UPI infrastructure, and CERT-In compliance.',
      },
      {
        title: 'Sales Development Representative',
        type: 'Full-time',
        locations: 'Berlin / Remote',
        desc: "Generate qualified leads, manage outbound campaigns, and support the enterprise sales pipeline for RivicQ's encryption solutions.",
      },
      {
        title: 'Business Development — Ecosystem',
        type: 'Full-time',
        locations: 'Berlin / Remote',
        desc: 'Build strategic partnerships with HSM vendors, cloud providers, system integrators, and research institutions globally.',
      },
    ],
  },
  {
    category: 'Ambassador Network',
    icon: Users,
    color: '#7C3AED',
    roles: [
      {
        title: 'Business Ambassador',
        type: 'Part-time / Contract',
        locations: 'Global / Remote',
        desc: 'Represent RivicQ at industry events. Build relationships with potential enterprise partners and promote PQC encryption adoption.',
      },
      {
        title: 'AI Ambassador',
        type: 'Part-time / Contract',
        locations: 'Global / Remote',
        desc: 'Bridge AI and PQC encryption communities. Create content on AI-driven cryptographic analysis and quantum-safe ML applications.',
      },
      {
        title: 'Quantum Ambassador',
        type: 'Part-time / Contract',
        locations: 'Global / Remote',
        desc: 'Engage quantum research communities, organize PQC workshops, and contribute to open-source cryptographic tooling.',
      },
      {
        title: 'Cyber Security Ambassador',
        type: 'Part-time / Contract',
        locations: 'Global / Remote',
        desc: 'Connect with cybersecurity professionals. Share expertise on post-quantum migration, CSPM/QBOM frameworks, and encryption compliance.',
      },
      {
        title: 'Sales Ambassador',
        type: 'Part-time / Contract',
        locations: 'Global / Remote',
        desc: "Generate enterprise sales leads for RivicQ's encryption solutions. Support demo scheduling and regional pipeline development.",
      },
      {
        title: 'India Ecosystem Ambassador',
        type: 'Part-time / Contract',
        locations: 'India (Remote)',
        desc: "Build RivicQ's presence in India's deep tech ecosystem. Connect with research institutions, enterprise partners, and government initiatives.",
      },
      {
        title: 'North America Ecosystem Ambassador',
        type: 'Part-time / Contract',
        locations: 'USA / Canada (Remote)',
        desc: 'Drive PQC awareness and partnerships across North America. Engage with federal agencies, enterprise security teams, and university research groups.',
      },
    ],
  },
  {
    category: 'Marketing & Community',
    icon: Megaphone,
    color: '#DC2626',
    roles: [
      {
        title: 'Technical Content Writer',
        type: 'Full-time / Contract',
        locations: 'Remote',
        desc: 'Create technical blog posts, documentation, and educational content on PQC encryption, HSM security, and compliance.',
      },
      {
        title: 'Developer Relations Engineer',
        type: 'Full-time',
        locations: 'Berlin / Remote',
        desc: 'Build and nurture the RivicQ developer community. Create tutorials, speak at conferences, and gather developer feedback.',
      },
      {
        title: 'Community Manager',
        type: 'Part-time / Contract',
        locations: 'Remote',
        desc: "Manage RivicQ's Discord, GitHub discussions, and social media presence. Foster the PQC community ecosystem.",
      },
    ],
  },
  {
    category: 'Operations & Growth',
    icon: Heart,
    color: '#E11D48',
    roles: [
      {
        title: 'Chief of Staff',
        type: 'Full-time',
        locations: 'Berlin',
        desc: 'Support the CEO in strategic initiatives, investor relations, and operational execution across the RivicQ ecosystem.',
      },
      {
        title: 'Grant Writer — EU Funding',
        type: 'Contract',
        locations: 'Remote EU',
        desc: 'Identify and apply for EU deep-tech grants, innovation funding, and research collaboration programs (Horizon Europe, EIC, SIB).',
      },
      {
        title: 'Legal Counsel — IP & Contracts',
        type: 'Contract',
        locations: 'Berlin / Remote',
        desc: 'Manage IP strategy, patent filings, enterprise contracts, and regulatory compliance for a deep-tech cryptography startup.',
      },
    ],
  },
];

export default function Careers() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <AnimatedBackground
        variant="mesh"
        intensity="medium"
        gradient={['#0BAA8A', '#0E141B', '#1A56DB']}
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
        {/* We Are Hiring banner */}
        <div
          style={{
            background: 'linear-gradient(135deg, var(--rq-primary) 0%, var(--rq-accent) 100%)',
            borderRadius: 16,
            padding: '44px 36px',
            marginBottom: 40,
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '-50%',
              right: '-10%',
              width: 400,
              height: 400,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.06)',
            }}
          />
          <div style={{ position: 'relative' }}>
            <span
              className="badge"
              style={{
                background: 'rgba(255,255,255,0.15)',
                color: '#FFFFFF',
                borderColor: 'rgba(255,255,255,0.3)',
                fontSize: '0.72rem',
                padding: '4px 14px',
              }}
            >
              <Sparkles size={12} style={{ marginRight: 4 }} />
              We Are Hiring — Multiple Positions
            </span>
            <h2
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                fontWeight: 700,
                color: '#FFFFFF',
                marginTop: 16,
                marginBottom: 10,
                letterSpacing: '-0.02em',
              }}
            >
              Join the RivicQ Ecosystem
            </h2>
            <p
              style={{
                color: 'rgba(255,255,255,0.85)',
                fontSize: '0.95rem',
                maxWidth: 600,
                margin: '0 auto 20px',
                lineHeight: 1.7,
              }}
            >
              We are hiring across engineering, research, sales, marketing, and operations — plus
              our global ambassador network. Berlin-founded deep tech with a global mission.
              Remote-friendly.
            </p>
            <div
              style={{
                display: 'flex',
                gap: 12,
                justifyContent: 'center',
                flexWrap: 'wrap',
              }}
            >
              {[
                { icon: Globe, label: 'Berlin · EU · USA · India' },
                { icon: Users, label: '20+ Open Roles' },
                { icon: Zap, label: 'Full-time + Contract' },
                { icon: Target, label: 'Remote-Friendly' },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      background: 'rgba(255,255,255,0.1)',
                      borderRadius: 8,
                      padding: '6px 14px',
                      fontSize: '0.78rem',
                      color: '#FFFFFF',
                    }}
                  >
                    <Icon size={14} />
                    {item.label}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Why join us */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 12,
            marginBottom: 40,
          }}
        >
          {[
            {
              icon: Target,
              title: 'Mission-Driven',
              desc: 'Work on the most important cryptographic migration of our generation. Your code will protect data for decades.',
            },
            {
              icon: Users,
              title: 'Global Team',
              desc: 'Berlin, EU, USA, India — work with a distributed team across time zones and cultures.',
            },
            {
              icon: BookOpen,
              title: 'Standards Impact',
              desc: 'Contribute to ETSI, NIST, and BSI standards. Your work shapes the global PQC landscape.',
            },
            {
              icon: Zap,
              title: 'Deep Tech R&D',
              desc: 'Work at the frontier of PQC encryption, HSM security, and cryptographic research.',
            },
            {
              icon: Coffee,
              title: 'Flexible Culture',
              desc: 'Remote-first, async communication, real ownership. Results over hours.',
            },
            {
              icon: Sparkles,
              title: 'Open Source',
              desc: 'Our CSPM Scanner and QBOM spec are open source. Contribute to the community you love.',
            },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="card" style={{ textAlign: 'center', padding: 20 }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 8,
                    margin: '0 auto 10px',
                    background: 'var(--rq-primary-dim)',
                    color: 'var(--rq-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={16} />
                </div>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: 4 }}>
                  {item.title}
                </h4>
                <p
                  style={{
                    fontSize: '0.75rem',
                    color: 'var(--rq-text-secondary)',
                    lineHeight: 1.5,
                    margin: 0,
                  }}
                >
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* All roles by category */}
        {ecosystemRoles.map(category => {
          const Icon = category.icon;
          return (
            <div key={category.category} style={{ marginBottom: 36 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  marginBottom: 14,
                }}
              >
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 8,
                    background: `${category.color}15`,
                    color: category.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={16} />
                </div>
                <h3
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '1rem',
                    fontWeight: 700,
                  }}
                >
                  {category.category}
                </h3>
                <span
                  style={{
                    fontSize: '0.72rem',
                    color: 'var(--rq-muted)',
                    background: 'var(--rq-surface)',
                    padding: '2px 8px',
                    borderRadius: 4,
                  }}
                >
                  {category.roles.length} open
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {category.roles.map(role => (
                  <div
                    key={role.title}
                    style={{
                      border: '1px solid var(--rq-border)',
                      borderRadius: 10,
                      padding: '16px 20px',
                      background: 'rgba(255,255,255,0.6)',
                      backdropFilter: 'blur(4px)',
                      transition: 'border-color 200ms',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = category.color;
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = 'var(--rq-border)';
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
                        {role.title}
                      </h4>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <Badge variant="primary">{role.type}</Badge>
                      </div>
                    </div>
                    <div style={{ color: 'var(--rq-muted)', fontSize: '0.78rem', marginBottom: 6 }}>
                      <Globe size={12} style={{ marginRight: 4, verticalAlign: 'middle' }} />
                      {role.locations}
                    </div>
                    <p
                      style={{
                        color: 'var(--rq-text-secondary)',
                        fontSize: '0.82rem',
                        margin: 0,
                        lineHeight: 1.6,
                      }}
                    >
                      {role.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        <div style={{ marginTop: 32 }}>
          <CTABlock
            title="Apply to Join RivicQ"
            text="Send your application to hello@rivicq.de with the role title in the subject line. We review applications on a rolling basis. Remote-friendly, global team."
            label="Apply — hello@rivicq.de"
            href="mailto:hello@rivicq.de"
            external
          />
        </div>

        <div
          style={{
            textAlign: 'center',
            marginTop: 32,
            padding: '20px',
            borderTop: '1px solid var(--rq-border)',
          }}
        >
          <p style={{ fontSize: '0.82rem', color: 'var(--rq-muted)' }}>
            Don't see the right role? We're always looking for talented people passionate about
            post-quantum cryptography.{' '}
            <a
              href="mailto:hello@rivicq.de"
              style={{ fontWeight: 600, color: 'var(--rq-primary)' }}
            >
              Send us your CV anyway
            </a>
            .
          </p>
          <p style={{ fontSize: '0.78rem', color: 'var(--rq-muted)', marginTop: 8 }}>
            RivicQ is an equal opportunity employer. We celebrate diversity and are committed to
            creating an inclusive environment for all team members.
          </p>
        </div>
      </div>
    </div>
  );
}
