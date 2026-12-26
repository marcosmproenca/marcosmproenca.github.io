const I18N = {
  "pt-BR": {
    "nav.projects": "Projetos",
    "nav.services": "Serviços",
    "nav.experience": "Experiência",
    "nav.contact": "Contato",
    "intro.location": "Curitiba, PR • Trabalho remoto",
    "intro.title": "Infraestrutura, automação e sistemas práticos.",
    "intro.summary": "Sou Marcos Proença. Tenho mais de 7 anos trabalhando com servidores, redes, monitoramento e automação em ambientes corporativos. Atendo desde entregas diretas — sites, formulários, integrações e scripts — até implantação de inventário, backup e observabilidade para equipes de TI.",
    "intro.ctaPrimary": "Entrar em contato",
    "intro.ctaSecondary": "Ver projetos no GitHub",
    "facts.k1": "Experiência",
    "facts.v1": "7+ anos em produção",
    "facts.k2": "Escala",
    "facts.v2": "15.000+ ativos gerenciados",
    "facts.k3": "Idiomas",
    "facts.v3": "Português e Inglês (escrita/leitura)",
    "facts.k4": "Atuação",
    "facts.v4": "Projetos fechados ou contratos",
    "projects.title": "Projetos",
    "projects.subtitle": "Código público, direto ao ponto e com testes automatizados no GitHub.",
    "projects.p1": "Verifica se arquivos de backup existem, estão dentro da idade e do tamanho esperados, abrem sem erro (.tar.gz e .zip) e batem com o hash SHA-256. Dispara aviso por webhook quando algo falha.",
    "projects.p2": "Lê planilhas CSV de equipamentos, valida IPs e duplicidades, mostra alterações com --dry-run, gera inventário YAML para Ansible e sincroniza registros com a API do NetBox.",
    "projects.p3": "Analisa logs de Linux, Nginx, Docker e Zabbix, agrupa falhas conhecidas (falta de memória, disco cheio, queda de agente, 5xx, SSH e certificados) e gera relatório em Markdown ou JSON.",
    "projects.p4": "Modelo leve de site para negócios locais e prestadores de serviço, com textos centralizados em um único arquivo, formulário pronto para webhook e link direto para WhatsApp.",
    "projects.p5": "Gerador de orçamento e proposta comercial no navegador, com cálculo automático em centavos, rascunhos salvos localmente e impressão limpa em PDF.",
    "projects.p6": "Painel de indicadores e SLA a partir de arquivos CSV de chamados. Filtros por período, equipe e status, gráficos locais e exportação de resumo sem enviar dados para servidor.",
    "projects.p7": "Página de pedido de agendamento configurada em um único arquivo config.js. Permite escolher serviço, data e horário e abre o WhatsApp com a mensagem preenchida.",
    "projects.p8": "Calculadora IPv4/CIDR com divisor de sub-redes e visualização binária, junto de um checklist de manutenção de rede e servidor exportável em Markdown ou PDF.",
    "projects.p9": "Coleção de playbooks seguros para AWX (checagem de hosts, expiração de certificados TLS, limpeza de logs em simulação por padrão e backup de configuração com SHA-256), com guia de cadastro de Survey e Job Templates.",
    "projects.p10": "Compara o inventário do NetBox (API ou snapshot JSON) contra CSV de varredura ou facts do Ansible e aponta dispositivos ausentes, IPs divergentes e status diferentes, sem alterar nada automaticamente.",
    "projects.p11": "CLI e webhook para triagem e diagnóstico inicial de chamados de Service Desk (com mascaramento de dados sensíveis, trava para comandos destrutivos, modo offline e suporte opcional a OpenAI, Gemini ou Ollama).",
    "projects.viewRepo": "Ver repositório",
    "projects.viewDemo": "Ver demo",
    "services.title": "Serviços",
    "services.subtitle": "Escopo claro antes de começar, comunicação direta por escrito e entrega testada.",
    "services.s1Title": "Sites e formulários",
    "services.s1Desc": "Páginas comerciais, portfólios e formulários de contato ligados a e-mail, planilha ou WhatsApp, hospedados sem custo de servidor.",
    "services.s2Title": "Automações e integrações",
    "services.s2Desc": "Conexão entre formulários, planilhas, CRM, Slack, Telegram e APIs usando Python, webhooks, n8n ou Make para cortar tarefa repetitiva.",
    "services.s3Title": "Relatórios e painéis",
    "services.s3Desc": "Scripts para limpar e consolidar dados (Python/SQL) e painéis em Power BI ou Grafana para acompanhar indicadores e SLAs.",
    "services.s4Title": "Backup e monitoramento",
    "services.s4Desc": "Rotinas de backup com checagem de integridade, coleta de logs e monitoramento com Zabbix, proxies e alertas objetivos.",
    "services.s5Title": "Servidores, Docker e redes",
    "services.s5Desc": "Configuração de servidores Linux/Windows, serviços em Docker, VPN, Cisco, Fortinet, rotinas com GitHub Actions e documentação.",
    "services.s6Title": "Inventário e Ansible/NetBox",
    "services.s6Desc": "Organização de ativos no NetBox e automação de tarefas recorrentes com Ansible e AWX em ambientes com dezenas ou milhares de hosts.",
    "exp.title": "Experiência e formação",
    "exp.r1Role": "Analista de TI Sênior",
    "exp.r1Date": "2024 – Presente",
    "exp.r1Sector": "Tecnologia e Segurança Eletrônica",
    "exp.r1Desc": "Automação e inventário de mais de 15.000 ativos com NetBox e AWX/Ansible, monitoramento com Zabbix e Grafana, Docker, rotinas de backup e scripts em Python e PowerShell.",
    "exp.r2Role": "Analista de Infraestrutura Field",
    "exp.r2Sector": "Serviços de TI Multi-cliente",
    "exp.r2Desc": "Atendimento e diagnóstico em redes LAN/WAN/VPN, Windows Server, roteadores Cisco, firewalls Fortinet e telefonia IP.",
    "exp.r3Role": "Técnico de Data Center",
    "exp.r3Sector": "Infraestrutura de Missão Crítica",
    "exp.r3Desc": "Operação de servidores e storages, rotinas de segurança física e lógica e apoio em expansão de capacidade.",
    "exp.r4Role": "Analista de Processos de TI",
    "exp.r4Sector": "Operações Corporativas de TI",
    "exp.r4Desc": "Indicadores e SLAs no Power BI, documentação operacional (runbooks), ITIL, Active Directory e suporte corporativo (SAP/Citrix).",
    "stack.title": "Tecnologias",
    "edu.title": "Formação",
    "edu.degree": "Bacharelado em Ciência da Computação",
    "cert.title": "Certificações",
    "cert.c2": "Treinamento SAP ABAP, HR/HCM, PP, SD e MM",
    "cert.c3": "Gestão de Equipes Virtuais",
    "contact.title": "Contato",
    "contact.subtitle": "Prefiro comunicação por texto (e-mail, WhatsApp ou LinkedIn). Me envie o problema ou o objetivo do projeto e retorno com prazo e estimativa."
  },
  "en": {
    "nav.projects": "Projects",
    "nav.services": "Services",
    "nav.experience": "Experience",
    "nav.contact": "Contact",
    "intro.location": "Curitiba, Brazil • Remote",
    "intro.title": "Infrastructure, automation, and practical systems.",
    "intro.summary": "I am Marcos Proença. Over 7 years working with servers, networking, monitoring, and automation in corporate environments. I take on both focused deliveries — websites, forms, integrations, and scripts — and inventory, backup, and monitoring setups for IT teams.",
    "intro.ctaPrimary": "Get in touch",
    "intro.ctaSecondary": "View GitHub projects",
    "facts.k1": "Experience",
    "facts.v1": "7+ years in production",
    "facts.k2": "Scale",
    "facts.v2": "15,000+ managed assets",
    "facts.k3": "Languages",
    "facts.v3": "Portuguese & English (written/reading)",
    "facts.k4": "Work style",
    "facts.v4": "Fixed-scope or contract work",
    "projects.title": "Projects",
    "projects.subtitle": "Public code on GitHub with straightforward docs and automated tests.",
    "projects.p1": "Checks that backup files exist, meet expected age and size limits, open cleanly (.tar.gz and .zip), and match their SHA-256 hash. Sends a webhook alert on failure.",
    "projects.p2": "Reads CSV device lists, validates IPs and duplicates, previews changes with --dry-run, exports an Ansible YAML inventory, and syncs entries with the NetBox API.",
    "projects.p3": "Scans Linux, Nginx, Docker, and Zabbix logs, groups known failure patterns (OOM, disk full, unreachable agents, 5xx, SSH, TLS certificates), and outputs Markdown or JSON.",
    "projects.p4": "Lightweight business website template with content centralized in one config file, webhook-ready contact form, and direct WhatsApp link.",
    "projects.p5": "Browser-based quote and proposal generator with integer-cent calculations, local drafts, and clean A4 PDF print output.",
    "projects.p6": "Ticket KPI and SLA dashboard driven by local CSV files. Includes date, team, and status filters, pure local charts, and summary export with no server upload.",
    "projects.p7": "Appointment request page configured through a single config.js file. Lets clients pick service, date, and time, then opens WhatsApp with the message filled in.",
    "projects.p8": "IPv4/CIDR calculator with subnet splitter and binary view, paired with a network/server maintenance checklist exporting to Markdown or PDF.",
    "projects.p9": "Safe Ansible playbooks for AWX (host healthcheck, TLS expiry check, dry-run-by-default log cleanup, and config backup with SHA-256), including a Job Template and Survey setup guide.",
    "projects.p10": "Read-only NetBox inventory auditor that compares API or JSON snapshots against CSV scans or Ansible facts to report missing hosts, IP mismatches, and status drift.",
    "projects.p11": "CLI and webhook tool for Service Desk ticket triage and initial diagnosis, with sensitive-data masking, destructive-command warnings, offline rules, and optional OpenAI, Gemini, or Ollama support.",
    "projects.viewRepo": "View repository",
    "projects.viewDemo": "Live demo",
    "services.title": "Services",
    "services.subtitle": "Clear scope upfront, written communication, and tested delivery.",
    "services.s1Title": "Websites and forms",
    "services.s1Desc": "Business pages, portfolios, and contact forms wired to email, spreadsheets, or WhatsApp with free static hosting.",
    "services.s2Title": "Automation and integrations",
    "services.s2Desc": "Connect forms, spreadsheets, CRMs, Slack, Telegram, and APIs using Python, webhooks, n8n, or Make to remove manual work.",
    "services.s3Title": "Reports and dashboards",
    "services.s3Desc": "Python/SQL scripts to clean and combine data, plus Power BI or Grafana dashboards for KPIs and SLAs.",
    "services.s4Title": "Backup and monitoring",
    "services.s4Desc": "Backup routines with integrity checks, log collection, and Zabbix monitoring with practical alerts.",
    "services.s5Title": "Servers, Docker, and networking",
    "services.s5Desc": "Linux/Windows server setup, Docker services, VPN, Cisco, Fortinet, GitHub Actions, and clear documentation.",
    "services.s6Title": "Inventory and Ansible/NetBox",
    "services.s6Desc": "Asset tracking in NetBox and automated recurring tasks with Ansible and AWX for small or large fleets.",
    "exp.title": "Experience and education",
    "exp.r1Role": "Senior IT Analyst",
    "exp.r1Date": "2024 – Present",
    "exp.r1Sector": "Technology and Security Systems",
    "exp.r1Desc": "Automation and inventory for 15,000+ assets with NetBox and AWX/Ansible, Zabbix and Grafana monitoring, Docker, backup routines, and Python/PowerShell scripts.",
    "exp.r2Role": "Field Infrastructure Analyst",
    "exp.r2Sector": "Multi-client IT Services",
    "exp.r2Desc": "Troubleshooting across LAN/WAN/VPN networks, Windows Server, Cisco routers, Fortinet firewalls, and IP telephony.",
    "exp.r3Role": "Data Center Technician",
    "exp.r3Sector": "Mission-Critical Infrastructure",
    "exp.r3Desc": "Server and storage operations, physical and logical security procedures, and capacity expansion support.",
    "exp.r4Role": "IT Process Analyst",
    "exp.r4Sector": "Corporate IT Operations",
    "exp.r4Desc": "KPI and SLA reporting in Power BI, operational runbooks, ITIL, Active Directory, and enterprise support (SAP/Citrix).",
    "stack.title": "Technologies",
    "edu.title": "Education",
    "edu.degree": "B.Sc. in Computer Science",
    "cert.title": "Certifications",
    "cert.c2": "SAP ABAP, HR/HCM, PP, SD & MM Training",
    "cert.c3": "Virtual Team Management",
    "contact.title": "Contact",
    "contact.subtitle": "Written communication works best (email, WhatsApp, or LinkedIn). Send the problem or project goal and I will reply with timeline and estimate."
  }
};

let lang = localStorage.getItem("mp_lang") || "pt-BR";
let theme = localStorage.getItem("mp_theme") || "dark";

const toast = document.getElementById("toast");
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 2000);
}

function applyLang() {
  document.documentElement.lang = lang;
  const langToggle = document.getElementById("langToggle");
  const themeToggle = document.getElementById("themeToggle");
  langToggle.textContent = lang === "pt-BR" ? "EN" : "PT";
  langToggle.setAttribute("aria-label", lang === "pt-BR" ? "Switch to English" : "Mudar para Português");
  themeToggle.textContent = lang === "pt-BR" ? "Tema" : "Theme";
  themeToggle.setAttribute("aria-label", lang === "pt-BR" ? "Alternar tema" : "Toggle theme");
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const val = I18N[lang][el.dataset.i18n];
    if (val) el.textContent = val;
  });
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", theme);
  const meta = document.getElementById("themeColorMeta");
  if (meta) meta.setAttribute("content", theme === "dark" ? "#0c0e11" : "#f7f6f3");
}

document.getElementById("langToggle").addEventListener("click", () => {
  lang = lang === "pt-BR" ? "en" : "pt-BR";
  localStorage.setItem("mp_lang", lang);
  applyLang();
});

document.getElementById("themeToggle").addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark";
  localStorage.setItem("mp_theme", theme);
  applyTheme();
});

document.getElementById("copyEmailBtn").addEventListener("click", async () => {
  const email = "marcosm.proenca@icloud.com";
  try {
    await navigator.clipboard.writeText(email);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = email;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  showToast(lang === "pt-BR" ? "E-mail copiado." : "Email copied.");
});

applyTheme();
applyLang();
