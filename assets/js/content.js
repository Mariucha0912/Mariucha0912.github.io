/*
 * ============================================================================
 * CONTEÚDO BILÍNGUE (PT / EN) — PORTFÓLIO MARIUCHA DE PAULA ROCHA
 * ============================================================================
 * Para atualizar textos, certificações, experiências ou projetos no futuro,
 * edite apenas este arquivo e faça git push na branch main.
 */

window.PORTFOLIO_CONFIG = {
  email: "mariuchadepaula@gmail.com",
  linkedin: "https://www.linkedin.com/in/mariucha-rocha-937b3b8b",
  githubProfile: "https://github.com/Mariucha0912",
  githubPortfolio: "https://github.com/Mariucha0912/cloud-sre-automation-portfolio",
  profilePhoto: "assets/img/profile.jpg",
  // Quando quiser habilitar o botão de download de CV público (sem telefone pessoal),
  // coloque os PDFs em assets/cv/ e mude enableCvDownload para true.
  enableCvDownload: false,
  cvFiles: {
    pt: "assets/cv/Curriculo_Mariucha_Rocha_Publico_PT.pdf",
    en: "assets/cv/Resume_Mariucha_Rocha_Public_EN.pdf"
  }
};

window.PORTFOLIO_CONTENT = {
  pt: {
    meta: {
      title: "Mariucha Rocha — SRE, DevOps & Cloud Operations",
      description:
        "Portfólio de Engenharia de Confiabilidade (SRE), DevOps, Linux, Terraform, SecOps e Automação Multi-Cloud (GCP, AWS e Portal Azure/Entra ID) de Mariucha de Paula Rocha."
    },
    nav: {
      projects: "Projetos",
      stack: "Stack",
      experience: "Trajetória",
      certifications: "Certificações",
      contact: "Contato"
    },
    controls: {
      langLabel: "EN",
      langAria: "Switch language to English",
      themeToLight: "Alternar para modo claro",
      themeToDark: "Alternar para modo escuro",
      menuAria: "Abrir menu de navegação"
    },
    hero: {
      status: "Disponível para oportunidades remotas · SRE / DevOps / Cloud",
      role: "SRE · DevOps · Cloud & Linux Operations",
      name: "Mariucha de Paula Rocha",
      headline:
        "Construo automação, observabilidade e confiabilidade para ambientes SaaS multi-tenant em produção.",
      summary:
        "Mais de 4 anos de trajetória em tecnologia (de Suporte e Sustentação à Engenharia de Operações Cloud). Experiência prática em releases diárias de CI/CD, Linux (x86 e Axion ARM64), IaC com Terraform no GCP, bancos MySQL/Percona, MongoDB e PostgreSQL (Cloud SQL), observabilidade multi-cloud (GCP e AWS SES/SMTP/CloudWatch), Portal Azure / Entra ID, Cloudflare (DNS/WAF/Logpush), SecOps (Wazuh e Google SecOps) e workflows SRE assistidos por IA.",
      ctaProjects: "Ver cases em produção",
      ctaContact: "Entrar em contato",
      ctaCv: "Baixar CV (PT)",
      location: "São Paulo, Brasil · 100% Remoto",
      terminalTitle: "sre-profile.sh — status",
      terminalLines: [
        { key: "cloud", val: "GCP (Compute, Cloud Run, IAM/IAP, Cloud SQL) · AWS (SES/SMTP, CloudWatch, IAM) · Azure (Entra ID/M365)" },
        { key: "ops", val: "Linux Ubuntu/Debian (x86 & ARM64) · Terraform (GCP) · Docker · CI/CD (+25 pipelines)" },
        { key: "sec", val: "Cloudflare (DNS/WAF/Logpush) · Zero-Trust IAP · Wazuh SIEM · Google SecOps" },
        { key: "code", val: "Python · Bash · Prometheus/Grafana · OpenAI GPT · Antigravity/Gemini/Claude + 9 MCPs" }
      ]
    },
    metrics: [
      { value: "4+ anos", label: "Trajetória contínua em tecnologia e operações produtivas" },
      { value: "2–3 / dia", label: "Janelas de release conduzidas em +25 pipelines de CI/CD" },
      { value: "9+ hosts", label: "Instâncias Linux/DB automatizadas via túneis Zero-Trust IAP" },
      { value: "7 cases", label: "Arquiteturas autorais de SRE, observabilidade, containers e hardening" }
    ],
    projects: {
      eyebrow: "Engenharia na Prática",
      title: "Cases & Arquiteturas em Produção",
      subtitle:
        "Projetos autorais desenvolvidos para reduzir trabalho manual (toil), acelerar diagnóstico (MTTD/MTTR) e blindar operações críticas. Código completo demonstrado ao vivo em entrevistas técnicas.",
      filters: [
        { id: "all", label: "Todos (7)" },
        { id: "sre", label: "SRE & Observabilidade" },
        { id: "automation", label: "Automação & Dados" },
        { id: "security", label: "Segurança & Linux" },
        { id: "ai", label: "IA Agêntica" }
      ],
      labels: {
        problem: "Desafio",
        solution: "Solução",
        impact: "Impacto",
        viewGithub: "Ver arquitetura no GitHub"
      },
      items: [
        {
          id: "01",
          category: ["automation", "security"],
          title: "Orquestrador de Migrações MySQL via IAP",
          codeName: "run.migrate v3.3",
          problem:
            "Scripts remotos legados falhavam em DDLs/DMLs (ex.: ERROR 1062, 1142, 1146) mas retornavam exit code 0, gerando falsos positivos em produção.",
          solution:
            "CLI central em Bash operando via túneis criptografados GCP IAP com modos OnDemand, agendado (at/atd), painel global de filas (atq), pre-flight checks em 4 etapas e auditoria em tempo real do stream de erros MySQL.",
          impact:
            "Eliminou falsos positivos em 9+ instâncias (x86 e Axion ARM64) e automatizou start/stop de VMs de template (FinOps).",
          tags: ["Bash", "MySQL/Percona", "GCP IAP", "Linux at/atd", "FinOps"],
          url: "https://github.com/Mariucha0912/cloud-sre-automation-portfolio/tree/main/01-mysql-iap-migrator"
        },
        {
          id: "02",
          category: ["sre"],
          title: "Monitor Serverless Multi-Cloud & Command Center",
          codeName: "gce-daily-monitor",
          problem:
            "Monitoramento disperso entre projetos GCP e reputação de disparo de e-mails na AWS dificultava detecção rápida de degradação.",
          solution:
            "Job serverless em Python (boto3) e Docker no Google Cloud Run Jobs + Cloud Scheduler, integrando GCP Cloud Monitoring, Cloud Logging e AWS SESv2/SMTP/CloudWatch/IAM com alertas estruturados em Google Chat Cards V2.",
          impact:
            "Heartbeats silenciosos a cada 30 min, 3 boletins diários consolidados e visibilidade unificada em painéis Command Center 360°.",
          tags: ["Python", "Docker", "Cloud Run Jobs", "GCP Monitoring", "AWS SES/CloudWatch"],
          url: "https://github.com/Mariucha0912/cloud-sre-automation-portfolio/tree/main/02-multicloud-sre-monitor"
        },
        {
          id: "03",
          category: ["sre", "automation"],
          title: "Daemon de Auto-Healing para Workers Supervisor",
          codeName: "supervisor_monitor.py",
          problem:
            "Workers críticos travavam fora do horário comercial exigindo intervenção manual e gerando tempestades de alertas repetidos.",
          solution:
            "Daemon local em Python via Crontab (5 em 5 min) que inspeciona supervisorctl, executa restart limpo em 2 etapas, coleta logs stderr e mantém máquina de estados JSON com cooldown anti-ruído de 20 min.",
          impact:
            "Reduziu MTTD/MTTR em falhas transitórias e escalonou automaticamente apenas falhas crônicas (3 tentativas sem recuperação).",
          tags: ["Python", "Supervisor", "Linux Cron", "Self-Healing", "SRE"],
          url: "https://github.com/Mariucha0912/cloud-sre-automation-portfolio/tree/main/03-supervisor-self-healing"
        },
        {
          id: "04",
          category: ["security", "automation"],
          title: "Gestor de Túneis Zero-Trust GCP IAP",
          codeName: "iap.proxy.all",
          problem:
            "Acesso administrativo a bancos MySQL e MongoDB exigia múltiplos túneis simultâneos sem expor IPs públicos ou portas na internet.",
          solution:
            "Orquestrador Bash para gcloud compute start-iap-tunnel com verificação instantânea de sockets via descritor nativo /dev/tcp/127.0.0.1/<PORT> e inicialização idempotente em background.",
          impact:
            "Zero exposição de portas públicas, prevenção de processos duplicados e onboarding rápido de acessos seguros para operação.",
          tags: ["Bash", "GCP IAP", "Zero-Trust", "MySQL", "MongoDB"],
          url: "https://github.com/Mariucha0912/cloud-sre-automation-portfolio/tree/main/04-gcp-iap-tunnel-manager"
        },
        {
          id: "05",
          category: ["security"],
          title: "Linux Tarball Auto-Updater & Hardening APT/SUID",
          codeName: "opt_tarball_updater & apt_keyring_guard",
          problem:
            "Atualizações manuais de binários em /opt quebravam permissões SUID de sandbox, e scripts .postinst de pacotes .deb sobrescreviam chaves GPG causando loops de falso update.",
          solution:
            "Rotinas Bash com cache TTL de 48h, backup automático, restauração SUID 4755 via PolicyKit (pkexec) e isolamento criptográfico de keyrings em /etc/apt/keyrings/ com signed-by.",
          impact:
            "Eliminou loops silenciosos de atualização APT e padronizou upgrades seguros em estações Linux.",
          tags: ["Bash", "Linux Hardening", "SUID 4755", "APT GPG", "PolicyKit"],
          url: "https://github.com/Mariucha0912/cloud-sre-automation-portfolio/tree/main/05-linux-system-updater-and-hardening"
        },
        {
          id: "06",
          category: ["ai", "sre"],
          title: "Workflows SRE Agênticos com 9 Servidores MCP",
          codeName: "Agentic SRE & HITL Governance",
          problem:
            "Diagnósticos cross-service exigiam cruzar manualmente logs, bancos, pipelines de CI/CD e DNS sob pressão de incidente.",
          solution:
            "Camada operacional integrando OpenAI/GPT, Google Antigravity, Gemini CLI, Claude Code e 9 servidores MCP (GCP, BigQuery, Cloud SQL, Tabularis via IAP, CI/CD e Cloudflare) com injeção Zero-Secrets e travas Human-in-the-Loop (HITL).",
          impact:
            "Acelerou investigações, documentação e validações de release mantendo revisão técnica humana obrigatória em produção.",
          tags: ["OpenAI/GPT", "MCP", "Google Antigravity", "Gemini CLI", "Claude Code"],
          url: "https://github.com/Mariucha0912/cloud-sre-automation-portfolio/tree/main/06-agentic-sre-workflows-mcp"
        },
        {
          id: "07",
          category: ["sre", "security"],
          title: "Stack Observabilidade & Containers (Prometheus, Grafana & NGINX)",
          codeName: "desafio-devops-korp",
          problem:
            "Necessidade de subir aplicação containerizada com segurança de borda, testes automatizados no build e observabilidade Golden Signals sem configuração manual.",
          solution:
            "Multi-stage Dockerfile com testes unitários no build, Docker Compose com rede bridge isolada, reverse proxy NGINX (bloqueio de /metrics com HTTP 403 e headers OWASP), Prometheus e dashboard Grafana provisionado como código (PromQL).",
          impact:
            "Ambiente 100% reproduzível via código com HEALTHCHECK, graceful shutdown e métricas P50/P95, taxa de requisições e uptime prontas no boot.",
          tags: ["Docker", "NGINX OWASP", "Prometheus", "Grafana as Code", "PromQL"],
          url: "https://github.com/Mariucha0912/desafio-devops-korp"
        }
      ],
      ipNote:
        "Nota de segurança: os repositórios públicos apresentam arquitetura, diagramas, análises de causa raiz e snippets sanitizados. Execuções completas são demonstradas ao vivo durante entrevistas técnicas."
    },
    stack: {
      eyebrow: "Competências Técnicas",
      title: "Stack & Ecossistema",
      subtitle:
        "Separação transparente entre tecnologias operadas diariamente em produção e trilhas práticas em evolução ativa.",
      groups: [
        {
          title: "Cloud, Linux & Redes",
          badge: "Produção",
          items: [
            "Linux (Ubuntu/Debian · x86 & Axion ARM64 · hardening SUID/APT)",
            "Google Cloud Platform (Compute, Cloud Run 13+ serviços/jobs, Build, Artifact Registry, IAM/IAP, Secret Manager, Cloud SQL, Cloud Armor)",
            "Amazon Web Services (Amazon SES / SESv2 + credenciais SMTP, CloudWatch, IAM e SDK boto3; prep CLF-C02)",
            "Microsoft Azure & M365 (Portal Azure, Microsoft Entra ID / Azure AD — acessos e SSO/OAuth)",
            "Cloudflare (DNS, SSL/TLS Origin, WAF, Rate Limiting, Logpush) · Apache & NGINX"
          ]
        },
        {
          title: "CI/CD, IaC & Containers",
          badge: "Produção + Estudos",
          items: [
            "CI/CD (+25 pipelines YAML Buddy Works, Git, Bitbucket, GitHub Actions, Smoke Tests E2E)",
            "Terraform em produção no GCP (HCL: VMs Axion ARM64, Hyperdisk, VPC/Subnets, OS Login)",
            "Docker (multi-stage Dockerfile, imagens, Docker Compose) & Cloud Run",
            "Python, Bash / Shell Script, YAML, Supervisor e Linux Cron (at / atd)",
            "Kubernetes (GKE/K8s), Helm, Azure DevOps e Ansible (projetos práticos / estudo ativo)"
          ]
        },
        {
          title: "Dados, SRE & Observabilidade",
          badge: "Produção",
          items: [
            "MySQL / Percona Server (Multi-tenant & Dedicado, DDLs/DMLs, migrações, rollback, tuning)",
            "MongoDB & PostgreSQL (Cloud SQL)",
            "GCP Cloud Monitoring/Logging (Command Center 360º) · Prometheus & Grafana (PromQL as Code)",
            "SLIs/SLOs/SLAs, MTTD/MTTR, Auto-Healing, Gestão de Incidentes, RCA & Runbooks",
            "FinOps (certificação FOCUS, CUDs de 3 anos e automação de ciclo de vida de VMs)"
          ]
        },
        {
          title: "SecOps & IA Aplicada a Ops",
          badge: "Produção",
          items: [
            "Zero-Trust Networking (GCP IAP TCP/SSH sem IPs públicos) & Secret Manager",
            "Wazuh Agent (SIEM, deploy em lote zero downtime) & telemetria Google SecOps",
            "Provisionamento automatizado de VPC e ambiente isolado para testes White-Box",
            "OpenAI / GPT, Google Antigravity, Gemini CLI, Claude Code & 9 servidores MCP (HITL)",
            "Jira, Kanban & Scrum"
          ]
        }
      ]
    },
    experience: {
      eyebrow: "Trajetória",
      title: "Evolução Profissional & Formação",
      subtitle:
        "Crescimento contínuo da linha de frente de suporte até engenharia de operações cloud, automação, IaC e segurança operacional.",
      timeline: [
        {
          period: "Fev 2025 – Nov 2026",
          role: "DevOps & SRE Engineer (Cloud, Releases & Segurança Operacional)",
          company: "Blue Service® BPM Platform · Remoto",
          highlights: [
            "Condução de 2 a 3 janelas diárias de release em +25 pipelines de CI/CD em 6 projetos GCP (promoção Homologação → PoC/Showcase → Produção, MySQL/Percona, Docker, 13+ recursos Cloud Run, Smoke Tests E2E e automação de code review integrada ao Jira).",
            "Provisionamento em Terraform (HCL) no GCP para VMs Google Axion ARM64, discos Hyperdisk, VPC/Subnets, firewall e OS Login.",
            "Observabilidade serverless multi-cloud (GCP Cloud Monitoring/Logging + AWS SESv2/SMTP/CloudWatch/IAM via boto3), Command Center 360º, FinOps CUD e daemon Python de auto-healing para workers Supervisor.",
            "Automação de migrações MySQL (run.migrate v3.3) em 9+ hosts via túneis Zero-Trust IAP (iap.proxy.all), borda Cloudflare (DNS/SSL/WAF/Rate Limiting/Logpush), Wazuh Agent (SIEM), telemetria Google SecOps, ambiente White-Box, Portal Azure / Microsoft Entra ID (Azure AD) e workflows assistidos por IA (OpenAI/GPT, Antigravity, Gemini CLI, Claude Code e 9 MCPs)."
          ]
        },
        {
          period: "Jul 2023 – Fev 2025",
          role: "Analista de Suporte de TI Júnior e Sustentação",
          company: "Blue Service® BPM Platform · Remoto",
          highlights: [
            "Gestão de incidentes em produção, investigação técnica junto a Dev/QA e cumprimento de SLAs.",
            "Ponte entre sustentação e janelas de deploy, iniciando a transição técnica para Linux, Bash, MySQL, IAP e CI/CD."
          ]
        },
        {
          period: "Set 2022 – Jul 2023",
          role: "Estagiária de Suporte de TI e Sustentação",
          company: "Blue Service® BPM Platform · Remoto",
          highlights: [
            "Triagem técnica (Freshdesk e To Go), diagnóstico de falhas, documentação estruturada em Jira Kanban e validação com QA — efetivada em menos de 1 ano."
          ]
        },
        {
          period: "Jul 2020 – Jul 2025",
          role: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
          company: "FATEC Americana \"Ministro Ralph Biasi\" (Ensino Superior Concluído)",
          highlights: [
            "Base sólida em engenharia de software, banco de dados, redes e sistemas operacionais."
          ]
        }
      ]
    },
    certifications: {
      eyebrow: "Aprendizado Contínuo",
      title: "Certificações & Trilhas",
      completedTitle: "Concluídas",
      inProgressTitle: "Em andamento",
      completed: [
        "The FinOps Foundation — Introduction to FOCUS (Nov/2026)",
        "Google Cloud — Launchpad for Women 2026 (Gen AI Leader Edition)",
        "Google Cloud — Funções Serverless no Cloud Run",
        "Alura — Carreira SRE (Site Reliability Engineering)",
        "PMI-ACP — Kanban",
        "Linux Essentials & Redes · Docker · GCP · AWS · SQL & MongoDB"
      ],
      inProgress: [
        "Google Cloud (TecHub Brasil) — Preparação Associate Cloud Engineer (ACE) & Generative AI Leader (GAIL)",
        "AWS Skill Builder — Preparação AWS Certified Cloud Practitioner (CLF-C02)",
        "Alura — Infraestrutura como Código e IA (Terraform, Kubernetes e Helm)",
        "Alura — FinOps e Containers Docker em Produção"
      ]
    },
    contact: {
      eyebrow: "Vamos conversar",
      title: "Aberta a conexões e oportunidades remotas",
      subtitle:
        "Buscando desafios em SRE, DevOps, Operações Cloud ou Infraestrutura Linux. Se quiser ver alguma das arquiteturas funcionando ao vivo ou trocar uma ideia técnica, me chame por aqui:",
      copyEmail: "Copiar e-mail",
      copiedEmail: "E-mail copiado!",
      openLinkedin: "Abrir LinkedIn",
      openGithub: "Explorar GitHub"
    },
    footer: {
      built: "Site estático de alta performance · CI/CD automático via GitHub Actions & GitHub Pages.",
      rights: "© 2026 Mariucha de Paula Rocha."
    }
  },

  en: {
    meta: {
      title: "Mariucha Rocha — SRE, DevOps & Cloud Operations",
      description:
        "Site Reliability Engineering (SRE), DevOps, Linux, Terraform, SecOps, and Multi-Cloud Automation (GCP, AWS & Azure Portal/Entra ID) portfolio of Mariucha de Paula Rocha."
    },
    nav: {
      projects: "Projects",
      stack: "Stack",
      experience: "Experience",
      certifications: "Certifications",
      contact: "Contact"
    },
    controls: {
      langLabel: "PT",
      langAria: "Mudar idioma para Português",
      themeToLight: "Switch to light mode",
      themeToDark: "Switch to dark mode",
      menuAria: "Open navigation menu"
    },
    hero: {
      status: "Open to remote roles · SRE / DevOps / Cloud",
      role: "SRE · DevOps · Cloud & Linux Operations",
      name: "Mariucha de Paula Rocha",
      headline:
        "I build automation, observability, and reliability for production multi-tenant SaaS environments.",
      summary:
        "4+ years in tech, growing from Technical Support & Sustaining into Cloud Operations Engineering. Hands-on experience leading daily CI/CD releases, Linux administration (x86 & Axion ARM64), Terraform IaC on GCP, MySQL/Percona, MongoDB and PostgreSQL (Cloud SQL), multi-cloud observability (GCP & AWS SES/SMTP/CloudWatch), Azure Portal / Entra ID, Cloudflare (DNS/WAF/Logpush), SecOps (Wazuh & Google SecOps), and AI-assisted SRE workflows.",
      ctaProjects: "Explore production cases",
      ctaContact: "Get in touch",
      ctaCv: "Download Resume (EN)",
      location: "São Paulo, Brazil · 100% Remote",
      terminalTitle: "sre-profile.sh — status",
      terminalLines: [
        { key: "cloud", val: "GCP (Compute, Cloud Run, IAM/IAP, Cloud SQL) · AWS (SES/SMTP, CloudWatch, IAM) · Azure (Entra ID/M365)" },
        { key: "ops", val: "Linux Ubuntu/Debian (x86 & ARM64) · Terraform (GCP) · Docker · CI/CD (25+ pipelines)" },
        { key: "sec", val: "Cloudflare (DNS/WAF/Logpush) · Zero-Trust IAP · Wazuh SIEM · Google SecOps" },
        { key: "code", val: "Python · Bash · Prometheus/Grafana · OpenAI GPT · Antigravity/Gemini/Claude + 9 MCPs" }
      ]
    },
    metrics: [
      { value: "4+ yrs", label: "Continuous track record in tech and production operations" },
      { value: "2–3 / day", label: "Production release windows across 25+ CI/CD pipelines" },
      { value: "9+ hosts", label: "Linux/DB instances automated over Zero-Trust IAP tunnels" },
      { value: "7 cases", label: "Self-built SRE, observability, container, and hardening systems" }
    ],
    projects: {
      eyebrow: "Hands-on Engineering",
      title: "Production Case Studies & Architectures",
      subtitle:
        "Real-world engineering tools built to eliminate manual toil, reduce MTTD/MTTR, and harden production workflows. Full runnable code is demonstrated live during technical interviews.",
      filters: [
        { id: "all", label: "All (7)" },
        { id: "sre", label: "SRE & Observability" },
        { id: "automation", label: "Automation & Data" },
        { id: "security", label: "Security & Linux" },
        { id: "ai", label: "Agentic AI" }
      ],
      labels: {
        problem: "Challenge",
        solution: "Solution",
        impact: "Impact",
        viewGithub: "View architecture on GitHub"
      },
      items: [
        {
          id: "01",
          category: ["automation", "security"],
          title: "MySQL Migration Orchestrator over GCP IAP",
          codeName: "run.migrate v3.3",
          problem:
            "Legacy remote scripts hit native MySQL errors (e.g., ERROR 1062, 1142, 1146) yet exited with status 0, masking failed production deployments.",
          solution:
            "Central Bash CLI operating over encrypted GCP IAP tunnels featuring OnDemand and scheduled modes (at/atd), global queue control (atq), 4-stage pre-flight checks, and real-time MySQL error stream auditing.",
          impact:
            "Eliminated false-positive deployments across 9+ hosts (x86 & Axion ARM64) and automated template VM start/stop lifecycle (FinOps).",
          tags: ["Bash", "MySQL/Percona", "GCP IAP", "Linux at/atd", "FinOps"],
          url: "https://github.com/Mariucha0912/cloud-sre-automation-portfolio/tree/main/01-mysql-iap-migrator"
        },
        {
          id: "02",
          category: ["sre"],
          title: "Multi-Cloud Serverless Monitor & Command Center",
          codeName: "gce-daily-monitor",
          problem:
            "Fragmented visibility across GCP projects and AWS email reputation metrics slowed down early incident detection.",
          solution:
            "Serverless Python (boto3) + Docker job on Google Cloud Run Jobs & Cloud Scheduler aggregating GCP Cloud Monitoring, Cloud Logging, and AWS SESv2/SMTP/CloudWatch/IAM metrics into interactive Google Chat Cards V2.",
          impact:
            "30-minute silent heartbeats, 3 daily executive health reports, and unified 360° Command Center dashboards.",
          tags: ["Python", "Docker", "Cloud Run Jobs", "GCP Monitoring", "AWS SES/CloudWatch"],
          url: "https://github.com/Mariucha0912/cloud-sre-automation-portfolio/tree/main/02-multicloud-sre-monitor"
        },
        {
          id: "03",
          category: ["sre", "automation"],
          title: "Self-Healing Watchdog for Supervisor Workers",
          codeName: "supervisor_monitor.py",
          problem:
            "Critical background workers stalled off-hours, requiring manual restarts and triggering noisy duplicate alerts.",
          solution:
            "Local Python daemon scheduled via Cron (every 5 min) inspecting supervisorctl, performing 2-step clean restarts, capturing stderr tails, and enforcing a 20-min JSON cooldown state machine.",
          impact:
            "Cut MTTD/MTTR on transient crashes and escalated only chronic failures after 3 consecutive unsuccessful recoveries.",
          tags: ["Python", "Supervisor", "Linux Cron", "Self-Healing", "SRE"],
          url: "https://github.com/Mariucha0912/cloud-sre-automation-portfolio/tree/main/03-supervisor-self-healing"
        },
        {
          id: "04",
          category: ["security", "automation"],
          title: "Zero-Trust GCP IAP Tunnel Manager",
          codeName: "iap.proxy.all",
          problem:
            "Administrative access to MySQL and MongoDB clusters required multiple concurrent tunnels without exposing public IPs or open ports.",
          solution:
            "Bash wrapper around gcloud compute start-iap-tunnel using native /dev/tcp/127.0.0.1/<PORT> probing for instant health checks and idempotent background startup.",
          impact:
            "Zero public database exposure, prevention of duplicate tunnel daemons, and fast secure onboarding for ops.",
          tags: ["Bash", "GCP IAP", "Zero-Trust", "MySQL", "MongoDB"],
          url: "https://github.com/Mariucha0912/cloud-sre-automation-portfolio/tree/main/04-gcp-iap-tunnel-manager"
        },
        {
          id: "05",
          category: ["security"],
          title: "Linux Tarball Auto-Updater & APT/SUID Hardening",
          codeName: "opt_tarball_updater & apt_keyring_guard",
          problem:
            "Manual updates under /opt broke SUID sandbox permissions, and .deb .postinst scripts reverted GPG keys causing infinite false-update loops.",
          solution:
            "Bash automation with 48h TTL caching, atomic backups, PolicyKit (pkexec) SUID 4755 restoration, and cryptographic keyring isolation in /etc/apt/keyrings/ using signed-by.",
          impact:
            "Eliminated silent APT verification loops and standardized safe Linux workstation upgrades.",
          tags: ["Bash", "Linux Hardening", "SUID 4755", "APT GPG", "PolicyKit"],
          url: "https://github.com/Mariucha0912/cloud-sre-automation-portfolio/tree/main/05-linux-system-updater-and-hardening"
        },
        {
          id: "06",
          category: ["ai", "sre"],
          title: "Agentic SRE Workflows with 9 MCP Servers",
          codeName: "Agentic SRE & HITL Governance",
          problem:
            "Cross-service incident triage required manually correlating logs, databases, CI/CD pipelines, and DNS under pressure.",
          solution:
            "Operational layer connecting OpenAI/GPT, Google Antigravity, Gemini CLI, Claude Code, and 9 MCP servers (GCP, BigQuery, Cloud SQL, Tabularis over IAP, CI/CD, Cloudflare) with Zero-Secrets injection and Human-in-the-Loop (HITL) approval gates.",
          impact:
            "Accelerated root-cause analysis, documentation, and release checks while preserving strict human approval on production actions.",
          tags: ["OpenAI/GPT", "MCP", "Google Antigravity", "Gemini CLI", "Claude Code"],
          url: "https://github.com/Mariucha0912/cloud-sre-automation-portfolio/tree/main/06-agentic-sre-workflows-mcp"
        },
        {
          id: "07",
          category: ["sre", "security"],
          title: "Observability & Containers Stack (Prometheus, Grafana & NGINX)",
          codeName: "desafio-devops-korp",
          problem:
            "Needed a production-hardened containerized app with build-time unit tests, edge security, and Golden Signals observability without manual UI clicks.",
          solution:
            "Multi-stage Dockerfile with build-time tests, isolated Docker Compose bridge network, NGINX reverse proxy (HTTP 403 block on external /metrics + OWASP headers), Prometheus scraping, and Grafana dashboard provisioned as code (PromQL).",
          impact:
            "100% reproducible infrastructure-as-code stack featuring HEALTHCHECK, graceful shutdown, and instant P50/P95 latency, RPS, and uptime metrics.",
          tags: ["Docker", "NGINX OWASP", "Prometheus", "Grafana as Code", "PromQL"],
          url: "https://github.com/Mariucha0912/desafio-devops-korp"
        }
      ],
      ipNote:
        "Security & IP notice: public repositories present architecture diagrams, RCAs, and sanitized snippets. Full runnable systems are demonstrated live during technical interviews."
    },
    stack: {
      eyebrow: "Technical Skills",
      title: "Stack & Ecosystem",
      subtitle:
        "Clear distinction between daily production technologies and active hands-on study tracks.",
      groups: [
        {
          title: "Cloud, Linux & Networking",
          badge: "Production",
          items: [
            "Linux (Ubuntu/Debian · x86 & Axion ARM64 · SUID/APT hardening)",
            "Google Cloud Platform (Compute, Cloud Run 13+ services/jobs, Build, Artifact Registry, IAM/IAP, Secret Manager, Cloud SQL, Cloud Armor)",
            "Amazon Web Services (Amazon SES / SESv2 + SMTP credentials, CloudWatch, IAM & boto3 SDK; CLF-C02 prep)",
            "Microsoft Azure & M365 (Azure Portal, Microsoft Entra ID / Azure AD — access & SSO/OAuth)",
            "Cloudflare (DNS, Origin SSL/TLS, WAF, Rate Limiting, Logpush) · Apache & NGINX"
          ]
        },
        {
          title: "CI/CD, IaC & Containers",
          badge: "Production + Study",
          items: [
            "CI/CD (25+ Buddy Works YAML pipelines, Git, Bitbucket, GitHub Actions, E2E Smoke Tests)",
            "Terraform in GCP production (HCL: Axion ARM64 VMs, Hyperdisk, VPC/Subnets, OS Login)",
            "Docker (multi-stage Dockerfile, images, Docker Compose) & Cloud Run",
            "Python, Bash / Shell Scripting, YAML, Supervisor & Linux Cron (at / atd)",
            "Kubernetes (GKE/K8s), Helm, Azure DevOps & Ansible (hands-on projects / active study)"
          ]
        },
        {
          title: "Data Services, SRE & Observability",
          badge: "Production",
          items: [
            "MySQL / Percona Server (Multi-tenant & Dedicated, DDLs/DMLs, migrations, rollback, tuning)",
            "MongoDB & PostgreSQL (Cloud SQL)",
            "GCP Cloud Monitoring/Logging (360° Command Center) · Prometheus & Grafana (PromQL as Code)",
            "SLIs/SLOs/SLAs, MTTD/MTTR, Self-Healing, Incident Management, RCA & Runbooks",
            "FinOps (FOCUS certified, 3-yr CUDs, automated VM lifecycle)"
          ]
        },
        {
          title: "SecOps & AI-Assisted Ops",
          badge: "Production",
          items: [
            "Zero-Trust Networking (GCP IAP TCP/SSH without public IPs) & Secret Manager",
            "Wazuh Agent (SIEM, zero-downtime batch rollout) & Google SecOps telemetry",
            "Automated VPC & isolated environment provisioning for White-Box security testing",
            "OpenAI / GPT, Google Antigravity, Gemini CLI, Claude Code & 9 MCP servers (HITL)",
            "Jira, Kanban & Scrum"
          ]
        }
      ]
    },
    experience: {
      eyebrow: "Career Path",
      title: "Experience & Education",
      subtitle:
        "Steady progression from frontline support to cloud operations engineering, IaC, automation, and operational security.",
      timeline: [
        {
          period: "Feb 2025 – Nov 2026",
          role: "DevOps & SRE Engineer (Cloud, Releases & Operational Security)",
          company: "Blue Service® BPM Platform · Remote",
          highlights: [
            "Led 2 to 3 daily production release windows across 25+ CI/CD pipelines spanning 6 GCP projects (Staging → PoC/Showcase → Production promotion, MySQL/Percona, Docker, 13+ Cloud Run resources, E2E Smoke Tests, and automated Jira-integrated code review).",
            "Provisioned GCP infrastructure using Terraform (HCL) for Google Axion ARM64 VMs, Hyperdisk volumes, VPC/Subnets, firewall tags, and OS Login.",
            "Operated multi-cloud serverless observability (GCP Cloud Monitoring/Logging + AWS SESv2/SMTP/CloudWatch/IAM via boto3), 360° Command Center dashboards, FinOps CUD telemetry, and a Python self-healing daemon for Supervisor workers.",
            "Built Bash MySQL migration tooling (run.migrate v3.3) across 9+ hosts over Zero-Trust IAP tunnels (iap.proxy.all), managed Cloudflare edge (DNS/SSL/WAF/Rate Limiting/Logpush), Wazuh SIEM rollout, Google SecOps telemetry, White-Box environments, Azure Portal / Entra ID (Azure AD), and AI-assisted workflows (OpenAI/GPT, Antigravity, Gemini CLI, Claude Code & 9 MCPs)."
          ]
        },
        {
          period: "Jul 2023 – Feb 2025",
          role: "Junior IT Support & Sustaining Analyst",
          company: "Blue Service® BPM Platform · Remote",
          highlights: [
            "Production incident management, technical root-cause investigation alongside Dev/QA teams, and SLA compliance.",
            "Bridged sustaining and release operations while transitioning into Linux, Bash, MySQL, IAP tunnels, and CI/CD."
          ]
        },
        {
          period: "Sep 2022 – Jul 2023",
          role: "IT Support & Sustaining Intern",
          company: "Blue Service® BPM Platform · Remote",
          highlights: [
            "Frontline technical triage (Freshdesk & To Go), issue reproduction, Jira Kanban documentation, and QA validation — promoted to full-time Analyst in under 1 year."
          ]
        },
        {
          period: "Jul 2020 – Jul 2025",
          role: "B.S. in Systems Analysis and Development (ADS)",
          company: "FATEC Americana \"Ministro Ralph Biasi\" (Graduated)",
          highlights: [
            "Strong foundation in software engineering, relational databases, computer networks, and operating systems."
          ]
        }
      ]
    },
    certifications: {
      eyebrow: "Continuous Learning",
      title: "Certifications & Tracks",
      completedTitle: "Completed",
      inProgressTitle: "In Progress",
      completed: [
        "The FinOps Foundation — Introduction to FOCUS (Nov 2026)",
        "Google Cloud — Launchpad for Women 2026 (Gen AI Leader Edition)",
        "Google Cloud — Serverless Functions on Cloud Run",
        "Alura — Site Reliability Engineering (SRE) Track",
        "PMI-ACP — Kanban",
        "Linux Essentials & Networking · Docker · GCP · AWS · SQL & MongoDB"
      ],
      inProgress: [
        "Google Cloud (TecHub Brasil) — Associate Cloud Engineer (ACE) & Generative AI Leader (GAIL) Prep",
        "AWS Skill Builder — AWS Certified Cloud Practitioner (CLF-C02) Prep",
        "Alura — Infrastructure as Code & AI (Terraform, Kubernetes & Helm)",
        "Alura — Cloud FinOps & Production Docker Containers"
      ]
    },
    contact: {
      eyebrow: "Let's talk",
      title: "Open to remote roles & technical conversations",
      subtitle:
        "Looking for SRE, DevOps, Cloud Operations, or Linux Infrastructure opportunities. Reach out if you'd like to see a live architecture walkthrough or connect:",
      copyEmail: "Copy email",
      copiedEmail: "Email copied!",
      openLinkedin: "Open LinkedIn",
      openGithub: "Explore GitHub"
    },
    footer: {
      built: "High-performance static site · Automated CI/CD via GitHub Actions & GitHub Pages.",
      rights: "© 2026 Mariucha de Paula Rocha."
    }
  }
};
