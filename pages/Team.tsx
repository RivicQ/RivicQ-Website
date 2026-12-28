import { Badge } from '../components/Badge';
import { founder, foundingTeam, regionalTeam, advisors } from '../data/team';
import { SectionHeader } from '../components/SectionHeader';
import AnimatedBackground from '../components/AnimatedBackground';
import { MapPin, Linkedin, ExternalLink, Quote } from 'lucide-react';

function Avatar({
  src,
  initials,
  size = 44,
  rounded = 12,
}: {
  src?: string;
  initials: string;
  size?: number;
  rounded?: number;
}) {
  if (src) {
    return (
      <img
        src={src}
        alt={initials}
        style={{
          width: size,
          height: size,
          borderRadius: rounded,
          objectFit: 'cover',
          flexShrink: 0,
        }}
        onError={e => {
          (e.currentTarget as HTMLImageElement).style.display = 'none';
          (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
        }}
      />
    );
  }
  return null;
}

function InitialsPlaceholder({
  initials,
  size = 44,
  rounded = 12,
  bg,
  color,
}: {
  initials: string;
  size?: number;
  rounded?: number;
  bg?: string;
  color?: string;
}) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: rounded,
        background: bg || 'var(--rq-primary-dim)',
        color: color || 'var(--rq-primary)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--rq-font-heading)',
        fontWeight: 700,
        fontSize: `${size * 0.35}px`,
        flexShrink: 0,
      }}
    >
      {initials}
    </div>
  );
}

export default function Team() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <AnimatedBackground
        variant="mesh"
        intensity="medium"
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
          title="Meet the Team"
          subtitle="Security researchers, cryptography engineers, and PQC ambassadors building the post-quantum encryption stack from Berlin."
          badge={<Badge variant="primary">PQC Ambassadors</Badge>}
        />

        {/* Founder section */}
        <div
          className="card"
          style={{
            padding: 36,
            marginBottom: 48,
            background: 'linear-gradient(135deg, var(--rq-white) 0%, var(--rq-primary-dim) 100%)',
            borderColor: 'var(--rq-primary)',
          }}
        >
          <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative' }}>
              <Avatar src={founder.photo} initials={founder.initials} size={100} rounded={20} />
              <InitialsPlaceholder
                initials={founder.initials}
                size={100}
                rounded={20}
                bg="linear-gradient(135deg, var(--rq-primary), var(--rq-accent))"
                color="#FFFFFF"
              />
            </div>
            <div style={{ flex: 1, minWidth: 280 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  flexWrap: 'wrap',
                  marginBottom: 4,
                }}
              >
                <h2 style={{ fontSize: '1.4rem', fontWeight: 700 }}>{founder.name}</h2>
                {founder.linkedin && (
                  <a
                    href={founder.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--rq-muted)', display: 'inline-flex' }}
                  >
                    <Linkedin size={18} />
                  </a>
                )}
              </div>
              <div
                style={{
                  fontFamily: 'var(--rq-font-heading)',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  color: 'var(--rq-primary)',
                  marginBottom: 12,
                }}
              >
                {founder.role}
              </div>
              <p
                style={{
                  color: 'var(--rq-text-secondary)',
                  fontSize: '0.88rem',
                  lineHeight: 1.7,
                  margin: '0 0 12px',
                }}
              >
                {founder.longBio.split('\n\n').map((para, i) => (
                  <span key={i}>
                    {para}
                    {i < founder.longBio.split('\n\n').length - 1 ? (
                      <>
                        <br />
                        <br />
                      </>
                    ) : (
                      ''
                    )}
                  </span>
                ))}
              </p>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {founder.tags.map(t => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Founding Team */}
        <div style={{ marginBottom: 48 }}>
          <div style={{ marginBottom: 24 }}>
            <Badge variant="accent">Founding Team</Badge>
            <h2
              style={{
                fontFamily: 'var(--rq-font-heading)',
                fontSize: '1.3rem',
                fontWeight: 700,
                marginTop: 10,
                letterSpacing: '-0.02em',
              }}
            >
              Core Team
            </h2>
            <p
              style={{
                color: 'var(--rq-text-secondary)',
                fontSize: '0.88rem',
                marginTop: 6,
                lineHeight: 1.6,
              }}
            >
              Cryptography engineers and security researchers building the post-quantum stack from
              Berlin.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
              gap: 16,
            }}
          >
            {foundingTeam.map(m => (
              <div key={m.name} className="card" style={{ padding: 24 }}>
                <div style={{ display: 'flex', gap: 16, marginBottom: 14 }}>
                  <Avatar src={m.photo} initials={m.initials} size={52} rounded={14} />
                  <InitialsPlaceholder initials={m.initials} size={52} rounded={14} />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <h3
                        style={{
                          fontFamily: 'var(--rq-font-heading)',
                          fontWeight: 600,
                          fontSize: '0.95rem',
                        }}
                      >
                        {m.name}
                      </h3>
                      {m.linkedin && (
                        <a
                          href={m.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: 'var(--rq-muted)', display: 'inline-flex' }}
                        >
                          <Linkedin size={14} />
                        </a>
                      )}
                    </div>
                    <div
                      style={{
                        fontSize: '0.75rem',
                        color: 'var(--rq-primary)',
                        fontWeight: 600,
                        fontFamily: 'var(--rq-font-heading)',
                      }}
                    >
                      {m.role}
                    </div>
                  </div>
                </div>
                <p
                  style={{
                    color: 'var(--rq-text-secondary)',
                    fontSize: '0.82rem',
                    lineHeight: 1.7,
                    margin: '0 0 12px',
                  }}
                >
                  {m.longBio.split('\n\n')[0]}
                </p>
                <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                  {m.tags.map(t => (
                    <span key={t} className="tag" style={{ fontSize: '0.6rem' }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Regional Team & Ambassadors */}
        {regionalTeam.length > 0 && (
          <div style={{ marginBottom: 48 }}>
            <div style={{ marginBottom: 24 }}>
              <Badge variant="primary">Regional Team & Ambassadors</Badge>
              <h2
                style={{
                  fontFamily: 'var(--rq-font-heading)',
                  fontSize: '1.3rem',
                  fontWeight: 700,
                  marginTop: 10,
                  letterSpacing: '-0.02em',
                }}
              >
                Global Presence
              </h2>
              <p
                style={{
                  color: 'var(--rq-text-secondary)',
                  fontSize: '0.88rem',
                  marginTop: 6,
                  lineHeight: 1.6,
                }}
              >
                Driving PQC adoption across North America, India, and AI security research.
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
                gap: 16,
              }}
            >
              {regionalTeam.map(m => (
                <div key={m.name} className="card" style={{ padding: 24 }}>
                  <div style={{ display: 'flex', gap: 16, marginBottom: 14 }}>
                    <InitialsPlaceholder
                      initials={m.initials}
                      size={52}
                      rounded={14}
                      bg="linear-gradient(135deg, var(--rq-primary), var(--rq-accent))"
                      color="#FFFFFF"
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <h3
                          style={{
                            fontFamily: 'var(--rq-font-heading)',
                            fontWeight: 600,
                            fontSize: '0.95rem',
                          }}
                        >
                          {m.name}
                        </h3>
                        {m.linkedin && (
                          <a
                            href={m.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: 'var(--rq-muted)', display: 'inline-flex' }}
                          >
                            <Linkedin size={14} />
                          </a>
                        )}
                      </div>
                      <div
                        style={{
                          fontSize: '0.75rem',
                          color: 'var(--rq-primary)',
                          fontWeight: 600,
                          fontFamily: 'var(--rq-font-heading)',
                        }}
                      >
                        {m.role}
                      </div>
                    </div>
                  </div>
                  <p
                    style={{
                      color: 'var(--rq-text-secondary)',
                      fontSize: '0.82rem',
                      lineHeight: 1.7,
                      margin: '0 0 12px',
                    }}
                  >
                    {m.longBio.split('\n\n')[0]}
                  </p>
                  <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                    {m.tags.map(t => (
                      <span key={t} className="tag" style={{ fontSize: '0.6rem' }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Advisors */}
        {advisors.length > 0 && (
          <div>
            <div style={{ marginBottom: 24 }}>
              <Badge variant="accent">Advisory Network</Badge>
              <h2
                style={{
                  fontFamily: 'var(--rq-font-heading)',
                  fontSize: '1.3rem',
                  fontWeight: 700,
                  marginTop: 10,
                  letterSpacing: '-0.02em',
                }}
              >
                Advisors
              </h2>
              <p
                style={{
                  color: 'var(--rq-text-secondary)',
                  fontSize: '0.88rem',
                  marginTop: 6,
                  lineHeight: 1.6,
                }}
              >
                Guided by leading experts from academia, industry, and policy.
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
                gap: 16,
                marginBottom: 48,
              }}
            >
              {advisors.map(a => (
                <div key={a.name} className="card" style={{ padding: 24 }}>
                  <div style={{ display: 'flex', gap: 16, marginBottom: 12 }}>
                    <Avatar src={a.photo} initials={a.initials} size={52} rounded={14} />
                    <InitialsPlaceholder
                      initials={a.initials}
                      size={52}
                      rounded={14}
                      bg="var(--rq-accent-light)"
                      color="var(--rq-accent-dark)"
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <h3
                          style={{
                            fontFamily: 'var(--rq-font-heading)',
                            fontWeight: 600,
                            fontSize: '0.95rem',
                          }}
                        >
                          {a.name}
                        </h3>
                        {a.linkedin && (
                          <a
                            href={a.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: 'var(--rq-muted)', display: 'inline-flex' }}
                          >
                            <Linkedin size={14} />
                          </a>
                        )}
                      </div>
                      <div
                        style={{
                          fontSize: '0.75rem',
                          color: 'var(--rq-primary)',
                          fontWeight: 600,
                          fontFamily: 'var(--rq-font-heading)',
                        }}
                      >
                        {a.role}
                      </div>
                      <div
                        style={{
                          color: 'var(--rq-muted)',
                          fontSize: '0.73rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 4,
                          marginTop: 2,
                        }}
                      >
                        <MapPin size={12} /> {a.affiliation}
                      </div>
                    </div>
                  </div>
                  <p
                    style={{
                      color: 'var(--rq-text-secondary)',
                      fontSize: '0.82rem',
                      lineHeight: 1.7,
                      margin: 0,
                    }}
                  >
                    {a.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
