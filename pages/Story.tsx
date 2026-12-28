import { Badge } from '../components/Badge';
import { SectionHeader } from '../components/SectionHeader';
import { MilestoneTimeline } from '../components/MilestoneTimeline';
import { CTABlock } from '../components/CTABlock';
import AnimatedBackground from '../components/AnimatedBackground';
import { milestones } from '../data/milestones';
import { ExternalLink } from 'lucide-react';

export default function Story() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <AnimatedBackground
        variant="mesh"
        intensity="low"
        gradient={['#1A56DB', '#2563EB', '#3B82F6']}
      />
      <div
        style={{
          maxWidth: 900,
          margin: '0 auto',
          padding: '60px 24px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <SectionHeader
          title="Our Story"
          subtitle="From a Berlin encryption research lab to ETSI PQC delegate and EURA AG partner — in two years."
          badge={<Badge variant="encrypt">The RivicQ Journey</Badge>}
        />
        <div
          style={{
            lineHeight: 1.8,
            color: 'var(--rq-text-secondary)',
            fontSize: '0.95rem',
            marginBottom: 40,
          }}
        >
          <p style={{ marginBottom: 16 }}>
            RivicQ was founded in 2024 by Revan Sai Ande, a security researcher and ETSI PQC
            Ambassador with a background in hardware security side-channel analysis and bug bounty
            hunting. The mission: make post-quantum encryption practical and auditable for every
            organization.
          </p>
          <p style={{ marginBottom: 16 }}>
            What started as cryptographic migration research at TU Berlin quickly became a
            recognized deep-tech venture. The SIB Deep-Tech Grant (2025) funded the CSPM Scanner —
            an open-source tool for cryptographic asset discovery. By mid-2025, the team had
            published the QBOM specification draft, adding quantum vulnerability scoring (Q-score)
            to every cryptographic asset.
          </p>
          <p style={{ marginBottom: 16 }}>
            By early 2026, RivicQ had presented at the BSI Congress (PQC encryption track), joined
            the Leap Berlin Quantum Hub, and was selected for Science & Startups 100/100. The
            CloudHSM beta launched with FIPS 140-3 Level 3 compliance in process and the
            Encryption-as-a-Service API live for enterprise pilots.
          </p>
          <p style={{ marginBottom: 16 }}>
            Today, RivicQ is an official ETSI / IQC QSC delegate driving post-quantum encryption
            standards for European telecommunications, has a signed LOI with EURA AG for HSM
            deployment in critical infrastructure, and is partnering with Horizenlabs on
            PQC-blockchain integration. Our ecosystem spans 10+ research institutions, universities,
            and industry partners across Berlin's quantum-safe encryption landscape.
          </p>
          <p>
            Our mission remains constant: make PQC encryption, HSM key management, and cryptographic
            auditing accessible to every organization — from open-source tooling to FIPS 140-3
            certified hardware.
          </p>
        </div>

        {/* Ecosystem and standards involvement */}
        <div
          style={{
            border: '1px solid var(--rq-border)',
            borderRadius: 12,
            padding: 28,
            marginBottom: 40,
            background: 'var(--rq-white)',
          }}
        >
          <h3
            style={{
              fontFamily: 'var(--rq-font-heading)',
              fontSize: '1rem',
              fontWeight: 700,
              marginBottom: 16,
            }}
          >
            Standards & Ecosystem Involvement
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
                title: 'ETSI / IQC QSC Delegate',
                desc: 'Contributing to quantum-safe cryptography standards for European telecom',
                year: '2026',
                link: 'https://www.etsi.org/technologies/quantum-safe-cryptography',
              },
              {
                title: 'BSI Congress Presenter',
                desc: 'Research on PQC encryption migration strategies for critical infrastructure',
                year: '2025',
                link: 'https://www.bsi.bund.de/',
              },
              {
                title: 'SIB Deep-Tech Grant',
                desc: 'Funding for open-source CSPM+QBOM cryptographic discovery tools',
                year: '2025',
                link: null,
              },
              {
                title: 'Leap Berlin Quantum Hub',
                desc: "Member of Berlin's quantum technologies network",
                year: '2026',
                link: 'https://leap-berlin.de/',
              },
              {
                title: 'Science & Startups 100/100',
                desc: 'Selected for top 100 deep-tech startups in Europe',
                year: '2026',
                link: 'https://scienceandstartups.com/',
              },
              {
                title: 'TU Berlin Research Collaboration',
                desc: 'PQC encryption research and HSM security engineering',
                year: '2024–2026',
                link: 'https://www.tu.berlin/',
              },
            ].map(item => (
              <div
                key={item.title}
                style={{
                  padding: '14px 16px',
                  borderRadius: 8,
                  background: 'var(--rq-primary-dim)',
                  border: '1px solid rgba(26,86,219,0.12)',
                }}
              >
                <div
                  style={{
                    fontSize: '0.68rem',
                    color: 'var(--rq-primary)',
                    fontWeight: 600,
                    fontFamily: 'var(--rq-font-heading)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    marginBottom: 4,
                  }}
                >
                  {item.year}
                </div>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: 4 }}>
                  {item.title}
                </h4>
                <p
                  style={{
                    fontSize: '0.78rem',
                    color: 'var(--rq-text-secondary)',
                    margin: 0,
                    lineHeight: 1.5,
                  }}
                >
                  {item.desc}
                </p>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 3,
                      marginTop: 6,
                      fontSize: '0.75rem',
                      color: 'var(--rq-primary)',
                      fontWeight: 600,
                    }}
                  >
                    Learn more <ExternalLink size={10} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        <SectionHeader title="Timeline" />
        <MilestoneTimeline items={milestones} />
        <div style={{ marginTop: 40 }}>
          <CTABlock
            title="Partner With Us"
            text="Partnerships, encryption pilots, and investment inquiries welcome."
            label="Get in Touch"
            href="/enterprise"
          />
        </div>
      </div>
    </div>
  );
}
