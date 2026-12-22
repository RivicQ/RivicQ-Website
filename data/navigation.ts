export interface NavItem {
  label: string;
  path: string;
  children?: { label: string; path: string; description?: string }[];
}

export const navItems: NavItem[] = [
  {
    label: 'Products',
    path: '#',
    children: [
      {
        label: 'CSPM Scanner',
        path: '/products',
        description: 'Cryptographic asset discovery & QBOM',
      },
      {
        label: 'ZKP Privacy Protocol',
        path: '/privacy-proofs',
        description: 'Zero-knowledge proof compliance',
      },
      {
        label: 'AI Agentic Security',
        path: '/platform',
        description: 'AI-driven posture monitoring',
      },
      { label: 'Resilient AI Systems', path: '/platform', description: 'PQ-hardened ML pipelines' },
      {
        label: 'CloudHSM',
        path: '/cloud-hsm',
        description: 'FIPS 140-3 HSM Encryption-as-a-Service',
      },
      { label: 'RQSP Protocol', path: '/rqsp', description: 'Hybrid PQC transport encryption' },
      { label: 'SDK & APIs', path: '/sdk', description: 'Python, Go, Rust, TypeScript bindings' },
      { label: 'Platform', path: '/platform', description: 'Enterprise encryption architecture' },
    ],
  },
  { label: 'Solutions', path: '/solutions' },
  { label: 'Use Cases', path: '/use-cases' },
  {
    label: 'Resources',
    path: '#',
    children: [
      { label: 'Blog', path: '/blog', description: 'PQC insights, research & updates' },
      { label: 'Compliance', path: '/compliance', description: 'Regulatory deadlines & standards' },
      { label: 'Research', path: '/research', description: 'Quantum cryptography R&D' },
      { label: 'Learning Center', path: '/learning', description: 'Tutorials & documentation' },
      { label: 'Glossary', path: '/glossary', description: 'PQC & encryption terminology' },
    ],
  },
  { label: 'Ecosystem', path: '/ecosystem' },
  { label: 'Pricing', path: '/pricing' },
  {
    label: 'Company',
    path: '#',
    children: [
      { label: 'Partners', path: '/partner', description: 'Technology & channel partners' },
      { label: 'Vision & Mission', path: '/vision', description: 'A quantum-safe world' },
      { label: 'Story', path: '/story', description: 'Our journey & milestones' },
      { label: 'Team', path: '/team', description: 'Meet the team & ambassadors' },
      { label: 'Ambassadors', path: '/careers', description: 'Join our ambassador network' },
      { label: 'Investors', path: '/investors', description: 'Investor relations & materials' },
    ],
  },
];

export const socialLinks = {
  linkedin: 'https://www.linkedin.com/company/rivicq',
  github: 'https://github.com/rivicq/cbom',
  substack: 'https://rivicq.substack.com',
  discord: 'https://discord.gg/rivicq',
  youtube: 'https://youtube.com/@rivicq',
  community: 'https://github.com/rivicq/cbom/discussions',
};
