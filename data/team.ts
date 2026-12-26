export interface TeamMember {
  initials: string;
  name: string;
  role: string;
  bio: string;
  longBio: string;
  tags: string[];
  photo?: string;
  linkedin?: string;
  twitter?: string;
  website?: string;
}

export interface Advisor {
  initials: string;
  name: string;
  role: string;
  affiliation: string;
  bio: string;
  photo?: string;
  linkedin?: string;
}

export const founder: TeamMember = {
  initials: 'RA',
  name: 'Revan Sai Ande',
  role: 'Founder & CEO · PQC Ambassador',
  bio: 'MSc Computer Science (Information Security). ETSI PQC Ambassador, ETSI/IQC QSC Delegate. Building the post-quantum encryption stack from Berlin.',
  longBio: `Revan is a security researcher and entrepreneur with deep expertise in post-quantum cryptography and hardware security. He holds an MSc in Computer Science with a specialization in Information Security and has a proven track record in offensive security through bug bounty programs on HackerOne and Bugcrowd.

His research focuses on side-channel analysis of cryptographic implementations and post-quantum encryption standards. As an official ETSI PQC Ambassador and ETSI/IQC QSC Delegate, Revan actively contributes to the development of quantum-safe cryptography standards for European telecommunications and critical infrastructure.

Before founding RivicQ, Revan conducted cryptographic research at TU Berlin and presented at the BSI Congress on post-quantum encryption migration. He received the SIB Deep-Tech Grant in 2025 for the development of open-source cryptographic security posture management tools.`,
  tags: ['PQC', 'HSM', 'Side-Channel Analysis', 'ETSI Ambassador', 'QSC Delegate', 'BSI Congress'],
  photo: `${import.meta.env.BASE_URL}images/team/revan-sai-ande.svg`,
  linkedin: 'https://www.linkedin.com/in/revan-sai-ande',
};

export const regionalTeam: TeamMember[] = [
  {
    initials: 'SR',
    name: 'Sai Ram Chandra Reddy',
    role: 'Regional Lead — North America',
    bio: "Leading RivicQ's North American operations and enterprise encryption engagements from the US.",
    longBio: `Sai Ram leads RivicQ's North American expansion, driving enterprise encryption engagements and strategic partnerships across the United States. With deep expertise in enterprise security architecture, zero-trust implementation, and regulatory compliance frameworks, he helps US-based organizations navigate their post-quantum cryptography migration.

He brings extensive experience in SecOps, enterprise risk management, and cryptographic governance, working closely with Fortune 500 security teams to assess their encryption posture and design PQC migration roadmaps aligned with NIST guidelines and US regulatory requirements (EO 14028, CISA mandates).

Sai Ram is a published author on enterprise cryptographic agility and zero-trust architecture, contributing to RivicQ's research output and blog content on practical PQC migration strategies for North American enterprises.`,
    tags: ['Zero Trust', 'Enterprise Security', 'NIST', 'CISA', 'SecOps'],
    linkedin: 'https://linkedin.com/in/sai-ram-chandra-reddy',
  },
  {
    initials: 'SR',
    name: 'Srupen',
    role: 'Regional Lead — North America Operations',
    bio: "Driving RivicQ's US market presence and enterprise client delivery from North America.",
    longBio: `Srupen manages RivicQ's North American client delivery and operations, ensuring enterprise-grade deployment and support for US-based customers. He specializes in cloud security architecture, cryptographic infrastructure deployment, and managing cross-functional delivery teams.

His expertise spans cloud-native HSM deployments, Kubernetes security, and CI/CD integration of cryptographic tooling. Srupen works directly with enterprise customers to ensure smooth PQC migration execution, from initial cryptographic discovery through HSM-backed deployment.

He is passionate about building the bridge between cutting-edge cryptographic research and practical enterprise deployment, ensuring that RivicQ's North American clients receive world-class support and technical excellence.`,
    tags: ['Cloud Security', 'Delivery', 'Kubernetes', 'Enterprise', 'CI/CD'],
    linkedin: 'https://linkedin.com/in/srupen',
  },
  {
    initials: 'PR',
    name: 'Pratik Rughe',
    role: 'Head of AI Security Research',
    bio: "Bridging AI and post-quantum cryptography. Leading RivicQ's AI security research and LLM threat modeling.",
    longBio: `Pratik leads RivicQ's AI Security Research division, exploring the intersection of artificial intelligence and post-quantum cryptography. His work focuses on LLM security, AI supply chain protection, and the application of machine learning to cryptographic analysis and threat detection.

He is a recognized expert in OWASP Top 10 for LLM Applications, AI model poisoning, and secure deployment of generative AI in enterprise environments. Pratik authors RivicQ's AI security research output and contributes to industry standards for AI cryptographic safety.

Before RivicQ, Pratik conducted research on adversarial machine learning and AI system security, publishing findings on model extraction attacks and training data poisoning. He brings deep expertise in securing AI pipelines against both classical and quantum-enabled threats.`,
    tags: ['AI Security', 'LLM', 'ML', 'OWASP Top 10', 'AI Supply Chain'],
    linkedin: 'https://linkedin.com/in/pratik-rughe',
  },
  {
    initials: 'JS',
    name: 'Jessica S.',
    role: 'Ecosystem Ambassador — India',
    bio: "Advancing post-quantum encryption adoption and ecosystem building across India's deep tech landscape.",
    longBio: `Jessica serves as RivicQ's Ecosystem Ambassador for India, driving post-quantum encryption awareness, community building, and strategic partnerships across the Indian subcontinent. She connects RivicQ with India's vibrant deep tech ecosystem, including research institutions, enterprise partners, and government initiatives around cryptographic modernization.

Her work focuses on building RivicQ's presence in Indian markets, including engagement with CERT-In guidelines, UPI/Aadhaar cryptographic infrastructure discussions, and partnerships with Indian universities for PQC research collaboration.

Jessica advocates for quantum-safe encryption adoption across Indian financial services, government portals, and technology startups, ensuring that India's digital infrastructure is prepared for the post-quantum era.`,
    tags: ['India Ecosystem', 'CERT-In', 'Partnerships', 'Community', 'PQC Advocacy'],
    linkedin: 'https://linkedin.com/in/jessica-ecosystem',
  },
];

export const foundingTeam: TeamMember[] = [
  {
    initials: 'HE',
    name: 'Helen E.',
    role: 'Head of Cryptographic Standards',
    bio: 'Driving post-quantum encryption adoption and cryptographic standards across European infrastructure.',
    longBio: `Helen leads RivicQ's cryptographic standards and policy work, driving post-quantum encryption adoption across European critical infrastructure. She represents RivicQ at ETSI and ISO standardization meetings and works closely with regulatory bodies including BSI and ENISA.

Her expertise spans cryptographic protocol design, security certification (FIPS 140, Common Criteria), and regulatory compliance frameworks (DORA, NIS2, GDPR). Helen has contributed to multiple cryptographic standards publications and coordinates RivicQ's responses to regulatory consultations.

She leads the development of RivicQ's compliance automation tools, enabling organizations to map their cryptographic posture against evolving regulatory requirements.`,
    tags: ['PQC Standards', 'DORA/NIS2', 'FIPS 140', 'Regulatory Strategy'],
    photo: `${import.meta.env.BASE_URL}images/team/helen.svg`,
    linkedin: 'https://linkedin.com/in/helen-encryption',
  },
  {
    initials: 'AY',
    name: 'Aya Y.',
    role: 'Head of Security Architecture',
    bio: 'Designing quantum-safe security architectures for critical infrastructure and enterprise deployments.',
    longBio: `Aya is responsible for RivicQ's security architecture, designing quantum-safe encryption frameworks for critical infrastructure, government, and enterprise deployments. Her work spans zero-trust architectures, HSM integration patterns, and cryptographic migration strategies.

With deep expertise in hardware security module deployment, Aya has architected HSM-backed key management solutions for telecommunications, financial services, and government sectors. She focuses on practical, deployable architectures that balance security requirements with operational realities.

Aya leads RivicQ's technical advisory engagements, helping enterprise customers design their post-quantum migration roadmaps and select appropriate cryptographic controls for their threat models.`,
    tags: ['Zero Trust', 'HSM Architecture', 'Cloud Security', 'PKI'],
    photo: `${import.meta.env.BASE_URL}images/team/aya.svg`,
    linkedin: 'https://linkedin.com/in/aya-security',
  },
  {
    initials: 'OK',
    name: 'Okan K.',
    role: 'Lead Cryptography Engineer',
    bio: 'Building the core PQC encryption engine and HSM integration layer for production-scale deployments.',
    longBio: `Okan is the lead engineer behind RivicQ's core cryptographic engine, implementing NIST FIPS 203 (ML-KEM) and FIPS 204 (ML-DSA) algorithms for production deployment. He specializes in high-performance, constant-time cryptographic implementations for both software and hardware environments.

His work includes the HSM integration layer that bridges RivicQ's CloudHSM with enterprise key management systems via PKCS#11, KMIP, and REST APIs. Okan has deep expertise in cryptographic performance optimization, achieving sub-millisecond encryption operations even in virtualized HSM environments.

Before RivicQ, Okan built cryptographic libraries for embedded systems and contributed to open-source crypto projects. He is a recognized expert in constant-time programming and side-channel attack countermeasures.`,
    tags: ['ML-KEM', 'ML-DSA', 'Constant-Time', 'PKCS#11', 'Performance'],
    photo: `${import.meta.env.BASE_URL}images/team/okan.svg`,
    linkedin: 'https://linkedin.com/in/okan-crypto',
  },
  {
    initials: 'PA',
    name: 'Patrik A.',
    role: 'Head of Cloud Infrastructure',
    bio: 'Scaling cloud-native HSM infrastructure and encryption-as-a-service platforms for global enterprises.',
    longBio: `Patrik architects and operates RivicQ's cloud infrastructure, delivering the CloudHSM and Encryption-as-a-Service platform at scale. He specializes in Kubernetes-native security deployments, infrastructure-as-code, and zero-downtime cryptographic service operations.

His expertise includes designing multi-region HSM deployments with automated key rotation, disaster recovery, and FIPS 140-3 compliance boundary enforcement in cloud environments. Patrik has built the deployment tooling that enables customers to deploy RivicQ's stack on-premises, in cloud VPCs, or in hybrid configurations.

Patrik is a strong advocate for immutable infrastructure and security automation, ensuring that RivicQ's platform meets the operational requirements of Tier 1 financial institutions and critical infrastructure operators.`,
    tags: ['Kubernetes', 'Terraform', 'CloudHSM', 'SRE', 'Zero-Downtime'],
    photo: `${import.meta.env.BASE_URL}images/team/patrik.svg`,
    linkedin: 'https://linkedin.com/in/patrik-infra',
  },
];

export const advisors: Advisor[] = [
  {
    initials: 'JP',
    name: 'Prof. Jean-Pierre Seifert',
    role: 'Cryptographic Hardware Security Advisor',
    affiliation: 'TU Berlin · Security in Telecommunications',
    bio: 'Leading researcher in hardware security, side-channel analysis, and post-quantum cryptography. Professor at TU Berlin and head of the Security in Telecommunications research group. His work on HSM security and physical attacks is foundational to the field.',
    photo: `${import.meta.env.BASE_URL}images/team/advisor-jean-pierre.svg`,
    linkedin: 'https://linkedin.com/in/jean-pierre-seifert',
  },
  {
    initials: 'AN',
    name: 'André Nikolski',
    role: 'Innovation & Commercialization Advisor',
    affiliation: 'Humboldt Innovation',
    bio: 'Technology transfer and innovation management expert at Humboldt Innovation, Humboldt-Universität zu Berlin. Specializes in deep-tech commercialization, spin-out creation, and research-to-market strategies for quantum technologies.',
    photo: `${import.meta.env.BASE_URL}images/team/advisor-andre.svg`,
    linkedin: 'https://linkedin.com/in/andre-nikolski',
  },
  {
    initials: 'SG',
    name: 'Sebastian Grodzietzki',
    role: 'Quantum Computing Advisor',
    affiliation: 'IBM Quantum',
    bio: 'Quantum computing expert at IBM Quantum, advising on quantum-safe cryptography integration and quantum algorithm development. Deep experience in the intersection of quantum computing and cryptographic infrastructure.',
    photo: `${import.meta.env.BASE_URL}images/team/advisor-sebastian.svg`,
    linkedin: 'https://linkedin.com/in/sebastian-grodzietzki',
  },
  {
    initials: 'NH',
    name: 'Norbert Herrmann',
    role: 'Ecosystem & Policy Advisor',
    affiliation: 'Berlin Partner für Wirtschaft und Technologie',
    bio: "Startup ecosystem and innovation policy expert at Berlin Partner. Advises on Berlin's deep tech landscape, funding programs, and connects startups with enterprise partners and government stakeholders.",
    photo: `${import.meta.env.BASE_URL}images/team/advisor-norbert.svg`,
    linkedin: 'https://linkedin.com/in/norbert-herrmann',
  },
];
