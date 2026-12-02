export const hero = {
  title: 'Lead Platform Engineer',
  firstName: 'Tadas',
  lastName: 'Juška',
  bio: "Platform engineer with 10+ years of experience building multi-cloud infrastructure and AI-enabled systems across AWS, GCP, and Azure. Hands-on first, leading by example and guiding the team on architecture and delivery. Focused on Kubernetes, GitOps, IaC, zero-trust networking, and shipping production-grade agentic systems and MCP integrations that expose real system context to LLMs.",
  email: 'tadas@juska.it',
  siteUrl: 'cv.juska.it',
  github: 'https://github.com/TadasJuska',
  githubShort: 'github.com/TadasJuska',
  linkedin: 'https://www.linkedin.com/in/tadasjuska',
  location: 'Remote · Lithuania',
  languages: 'Lithuanian · English',
  availability: 'Open to opportunities · Remote',
};

export const skills = [
  { category: 'Cloud & IaC', items: ['AWS', 'Azure', 'GCP', 'Terraform', 'OpenTofu', 'Terragrunt', 'Pulumi', 'Ansible', 'SaltStack', 'Chef', 'Puppet'] },
  { category: 'Containers & Platform', items: ['Kubernetes', 'OpenShift', 'Cilium', 'Karpenter', 'Helm', 'Docker', 'Podman', 'containerd', 'k3s', 'OPA', 'Gatekeeper', 'cert-manager'] },
  { category: 'CI/CD & GitOps', items: ['ArgoCD', 'Kargo', 'Flux', 'GitHub Actions', 'GitLab CI', 'Jenkins', 'Tekton', 'Renovate', 'Playwright'] },
  { category: 'Observability', items: ['Prometheus', 'Grafana', 'Loki', 'OpenTelemetry', 'SigNoz', 'Sentry', 'Elasticsearch', 'Kibana', 'Zabbix', 'Icinga2'] },
  { category: 'Security', items: ['Trivy', 'Aikido', 'Vault', 'OpenBao', 'mTLS', 'SPIFFE/SPIRE', 'Cloudflare Zero Trust'] },
  { category: 'Networking', items: ['eBPF', 'WireGuard', 'VPN', 'Traefik', 'Nginx', 'Envoy', 'Istio'] },
  { category: 'Data & Messaging', items: ['PostgreSQL', 'MySQL', 'Vitess', 'Redis', 'RabbitMQ', 'Kafka', 'Zookeeper', 'Apache Solr', 'Oracle DB', 'Elasticsearch'] },
  { category: 'AI & Agents', items: ['LLMs', 'AI agents', 'MCP', 'AIOps', 'AI-assisted incident response', 'Agentic PR review', 'CodeRabbit', 'Codex', 'OpenCode', 'OpenClaw', 'RTK', 'Headroom'] },
  { category: 'Languages', items: ['Python', 'Go', 'Bash', 'TypeScript', 'SQL', 'PromQL', 'HCL', 'YAML'] },
];

export const experience = [
  {
    title: 'Lead Platform Engineer',
    company: 'SameSystem',
    location: 'Lithuania',
    employment: 'Full-time · Hybrid',
    period: 'Aug 2026 – Present',
    bullets: [
      'Leading a complex MySQL sharding project for the Ruby platform, designing a Vitess architecture to scale a large database',
      'Built the OpenTelemetry observability platform on SigNoz from scratch and onboarded the logs, traces, and metrics the teams needed into it',
      'Introduced status.samesystem.com, a customer-facing status page that did not exist before, backed by monitoring and Playwright browser checks of critical systems, managed with Terraform and run from GitHub Actions as automated tests before every frontend release',
    ],
  },
  {
    title: 'Senior → Staff DevSecOps Engineer',
    company: 'Wise',
    location: 'Iceland',
    employment: 'Contract · Remote',
    period: 'Aug 2023 – Aug 2026',
    summary: 'Owned the platform end to end. Networking, cloud infrastructure, Kubernetes, and the delivery pipeline for every product team.',
    clients: [
      {
        name: 'Staff DevSecOps Engineer',
        period: 'Aug 2024 – Aug 2026',
        bullets: [
          'Re-architected the Kubernetes data plane: replaced kube-proxy with eBPF-based Cilium CNI, introduced an Envoy API gateway, and rolled out zero-trust encryption with WireGuard + ztunnel across all production clusters.',
          'Led the CI/CD migration from Jenkins to GitHub Actions and a GitOps model with ArgoCD + Kargo, moving releases from manual, ticket-driven deploys to promoted, auditable pipelines.',
          'Reduced AWS spend by about 30%. Moved provisioning to Karpenter with Spot capacity and consolidation, migrated workloads to Graviton/ARM64, bought Savings Plans, and scaled non-prod down outside working hours. Also switched to distroless multi-stage images, routed traffic through VPC endpoints to cut data transfer costs, and added ECR lifecycle policies.',
          'Modernised the observability platform end to end — migrated legacy Prometheus deployments to the Prometheus Operator, codified Grafana dashboards and Alertmanager routing as code, re-engineered the Fluentd → Elasticsearch → Kibana log pipeline for structured logging and lifecycle retention, and integrated Sentry across all services, giving every team one source of truth for metrics, logs, and errors.',
        ],
      },
      {
        name: 'Senior DevSecOps Engineer',
        period: 'Aug 2023 – Aug 2024',
        bullets: [
          'Parameterised Terraform modules with Terragrunt so onboarding a new customer was a single apply — no env duplication.',
          'Hardened security posture with least-privilege IAM, Cilium network policies, and image scanning in CI.',
          'Wrote runbooks and internal docs and paired with developers so product teams could self-serve on the platform instead of filing tickets.',
        ],
      },
    ],
  },
  {
    title: 'Senior → Lead Infrastructure Engineer',
    company: 'Swedbank',
    location: 'Sweden',
    employment: 'Full-time · Hybrid',
    period: 'Apr 2018 – Aug 2023',
    clients: [
      {
        name: 'Lead Infrastructure Engineer',
        period: 'Jun 2020 – Aug 2023',
        bullets: [
          'Led 4 engineers on platform architecture and delivery.',
          'Owned TLS, LDAP, Kerberos, NTLM, and SSO. Led external security audits and coordinated remediation across partner teams.',
          'Operated a card data platform processing about 10M files per day for internal and external banking channels.',
          'Ran a containerd-based container environment for Java services, cron jobs, APIs, data lakes, and message queues.',
          'Introduced Terraform and Ansible to a bank with no IaC, automating deployments and making scale-up low-maintenance.',
          'Built Zabbix with push/pull monitoring and incident-level triggers that paged on-call automatically.',
        ],
      },
      {
        name: 'Senior Infrastructure Engineer',
        period: 'Apr 2018 – Jun 2020',
        bullets: [
          'Managed Linux and Windows server patching, vulnerability remediation, and network security.',
          'Automated tasks with Python, Bash, Jenkins, and Azure Pipelines.',
          'Set up TLS, LDAP, Kerberos, NTLM, and SSO authentication and encryption.',
        ],
      },
    ],
  },
  {
    title: 'System Administrator → Senior System Administrator',
    company: 'Rubineta',
    location: 'Lithuania',
    employment: 'Full-time · Hybrid',
    period: 'May 2015 – Apr 2018',
    clients: [
      {
        name: 'Senior System Administrator',
        period: 'Jan 2016 – Apr 2018',
        bullets: [
          'Ran the IT department end to end — budget, procurement, and mentoring a team of two.',
          'Handled Linux and Windows server administration, patching, security, disaster recovery, and backup testing.',
          'Installed and maintained applications across Linux and Windows servers; handled hardware repairs, upgrades, and inventory.',
        ],
      },
      {
        name: 'System Administrator',
        period: 'May 2015 – Jan 2016',
        bullets: [
          'Provided daily support for servers and computers used by customers.',
        ],
      },
    ],
  },
];

export const projects = [
  {
    name: 'This Website · CV',
    description: 'A single-page Astro CV wired to a full AI-authored, security-scanned, GitOps-deployed pipeline. Here is how it works.',
    bullets: [
      'Written with Claude Code, and every pull request is reviewed by CodeRabbit before it can merge.',
      'Each change is gated on a passing build and a Trivy security scan that blocks on CRITICAL/HIGH CVEs.',
      'On merge to main, the version auto-bumps and a multi-arch Docker image is published to ghcr.io.',
      'The homelab runs on k3s, where ArgoCD and Kargo pick up the new image and roll out the CV on their own.',
    ],
    tech: ['Astro', 'Docker', 'GitHub Actions', 'Trivy', 'ghcr.io', 'Claude Code', 'CodeRabbit', 'ArgoCD', 'Kargo'],
    url: 'https://github.com/TadasJuska/cv',
  },
  {
    name: 'GitOps-ready Kubernetes Platform',
    description: 'Kubernetes cluster built entirely as code. Every component self-managed and reconciled from Git.',
    bullets: [
      'ArgoCD app-of-apps GitOps with ApplicationSet templates — scales Helm deployments across environments without duplication.',
      'Kargo chart promotion with per-PR preview environments and approval gates into stg and prod.',
      'Cilium CNI with pod-to-pod mTLS and SPIFFE/SVID identity — zero-trust encryption for all in-cluster traffic, no sidecars.',
      'Karpenter node autoscaling, OpenBao + ESO for secrets, cert-manager for TLS, external-dns for automatic Route53 management.',
    ],
    tech: ['EKS', 'Terraform', 'OpenTofu', 'ArgoCD', 'Kargo', 'Cilium', 'Karpenter', 'OpenBao', 'ESO', 'Helm', 'external-dns', 'Route53'],
    private: true,
    arch: true,
  },
  {
    name: 'Cilium',
    description: 'Beta tested Cilium releases on Kubernetes, validating new features in real cluster environments before they ship.',
    bullets: [
      'Tested the ztunnel ambient proxy model — zero-trust, sidecar-free mTLS for production Kubernetes.',
      'Validated end-to-end encryption with WireGuard and SPIFFE/SVID identity across in-cluster traffic, providing feedback on edge cases ahead of stable release.',
    ],
    tech: ['Kubernetes', 'eBPF', 'Cilium', 'WireGuard', 'Zero Trust'],
    url: 'https://github.com/cilium/cilium',
  },
  {
    name: 'Homelab',
    description: 'Personal lab for running things I actually use.',
    bullets: [
      'Media server, home automation, and a custom OpenWrt router.',
      'Cloudflare Zero Trust tunnel points to a Traefik reverse proxy running in Docker that handles routing and TLS for all services — secure external access with no inbound ports exposed.',
      'k3s cluster running ArgoCD and Kargo — watches and promotes this CV into the homelab environment.',
      'Practical environment for testing infra patterns before applying them at work.',
    ],
    tech: ['Docker', 'Traefik', 'Cloudflare Zero Trust', 'Home Assistant', 'OpenWrt', "Let's Encrypt"],
  },
];

export const certifications = [
  { name: 'Claude Certified Architect', issuer: 'Anthropic', issued: 'Aug 2026' },
  { name: 'Certified Kubernetes Administrator (CKA)', issuer: 'The Linux Foundation', issued: 'Feb 2024' },
  { name: 'Azure Architect Design (AZ-301)', issuer: 'Microsoft', issued: 'May 2020' },
  { name: 'Agile Expert Certificate of Proficiency', issuer: 'Swedbank', issued: 'Apr 2020' },
  { name: 'Red Hat Certified System Administrator (RHCSA)', issuer: 'Red Hat', issued: '2020' },
  { name: 'CompTIA A+', issuer: 'Linux Academy', issued: 'Apr 2018' },
  { name: 'Cyberoam Certified Network & Security Professional', issuer: 'Cyberoam', issued: 'May 2016' },
];

export const education = [
  {
    degree: "Bachelor's degree, Computer Sciences & Computer Engineering",
    institution: 'Vilnius University of Applied Sciences',
    period: '2013 – 2017',
  },
];
