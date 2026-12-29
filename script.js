"use strict";

/* ==========================================
   CONFIGURATION PERSONNELLE
========================================== */

const CONFIG = {
  email: "jrukundo.jean1@gmail.com",
  linkedin: "www.linkedin.com/in/r-vianney",
  github: "https://github.com/jmrukundo/portfolioASD.git",
  phone: "+33605578039"
};

/* ==========================================
   COMPÉTENCES
========================================== */

const skills = [
  { name: "Linux (Debian, Ubuntu, Rocky / RHEL)", level: 75 },
  { name: "Windows Server & Active Directory", level: 60 },
  { name: "Ansible & Jinja2", level: 60 },
  { name: "Bash / Shell Scripting", level: 65 },
  { name: "Supervision (Zabbix, Prometheus, Grafana)", level: 60 },
  { name: "Python & FastAPI", level: 50 },
  { name: "HTML, CSS & JavaScript", level: 70 }
];

/* ==========================================
   PROJETS
========================================== */

const projects = [
  {
    featured: true,
    title: {
      fr: "SUI — Linux Server Monitoring",
      en: "SUI — Linux Server Monitoring"
    },
    arch: "VMware VMs (Ubuntu / Rocky) → Bash + systemd → Reports & Logs",
    description: {
      fr: "Supervision automatisée de machines virtuelles Ubuntu et Rocky Linux sous VMware : collecte CPU, RAM, disque, contrôle des services critiques systemd et génération de rapports horodatés via cron.",
      en: "Automated monitoring of Ubuntu and Rocky Linux VMs on VMware: CPU, RAM, disk checks, critical systemd service verification and scheduled health reports via cron."
    },
    technologies: ["Linux", "Bash", "systemd", "cron", "VMware"],
    symbol: "01 // MONITORING",
    link: "https://github.com"
  },

  {
    featured: false,
    title: {
      fr: "Infrastructure  Supervision",
      en: "Linux  Infrastructure & Monitoring"
    },
    arch: "Rocky Linux S2 → journalctl / Shell MCO → Grafana + ELK",
    description: {
      fr: "Déploiement d'un homelab simulant un Datacenter S2 sous Rocky Linux : dashboards Grafana + ELK, scripts Shell de reprise de services et diagnostic d'incidents (Apache2, réseau, sockets).",
      en: "Deployment of an S2 Datacenter homelab on Rocky Linux: Grafana + ELK dashboards, Shell auto-recovery scripts and incident troubleshooting (Apache2, networking, sockets)."
    },
    technologies: ["Rocky Linux", "Grafana", "ELK", "Apache2", "Support S2"],
    symbol: "02 // DATACENTER",
    link: "https://linkedin.com"
  },

  {
    featured: false,
    title: {
      fr: "Générateur de playbooks Ansible",
      en: "Ansible Playbook Generator"
    },
    arch: "YAML / JSON Inventory → Python + Jinja2 → Ansible Playbooks",
    description: {
      fr: "Génération automatique de playbooks Ansible à partir de modèles de données avec Python et Jinja2 pour standardiser les déploiements et éviter les configurations répétitives.",
      en: "Automated generation of Ansible playbooks from structured data using Python and Jinja2 to standardize deployments and eliminate repetitive configuration."
    },
    technologies: ["Python", "Ansible", "Jinja2", "IaC"],
    symbol: "03 // AUTOMATION",
    link: "https://github.com"
  },

  {
    featured: false,
    title: {
      fr: "Automatisation de Sauvegardes NAS",
      en: "Automated NAS Backup Pipeline"
    },
    arch: "Serveurs Linux → Bash + rsync (SSH) → NAS + Integrity Logs",
    description: {
      fr: "Sauvegardes incrémentales automatisées vers un NAS via Bash, rsync et cron, incluant la rotation des archives, la journalisation et la vérification d'intégrité.",
      en: "Automated incremental backups to a NAS using Bash, rsync and cron, featuring archive rotation, structured logging and integrity verification."
    },
    technologies: ["Linux", "Bash", "rsync", "cron", "NAS"],
    symbol: "04 // BACKUP",
    link: "https://github.com"
  },

  {
    featured: false,
    title: {
      fr: "Linux Server Hardening",
      en: "Linux Server Hardening"
    },
    arch: "Ubuntu / Rocky Base → Hardening Script → SSH + Firewalld + Fail2ban",
    description: {
      fr: "Automatisation du durcissement de serveurs Ubuntu et Rocky Linux dans un homelab VMware : sécurisation SSH (clés, désactivation root), pare-feu UFW/Firewalld et protection Fail2ban.",
      en: "Automated hardening of Ubuntu and Rocky Linux servers in a VMware homelab: SSH lockdown, UFW/Firewalld rules and Fail2ban intrusion prevention."
    },
    technologies: ["Linux", "Bash", "SSH", "Firewalld", "Fail2ban"],
    symbol: "05 // SECURITY",
    link: "https://github.com"
  }
];

/* ==========================================
   TRADUCTIONS
========================================== */

const translations = {
  fr: {
    navHome: "Accueil",
    navAbout: "À propos",
    navProjects: "Projets",
    navContact: "Contact",

    linkedinPending: "LinkedIn ↗",

    heroGreeting: "Bonjour, je suis",
    heroJob: "Administrateur Systèmes & DevOps",

    intro:
      "Administrateur systèmes junior en formation DevOps. J’automatise, je supervise et je documente des environnements Linux et Windows.",

    availability:
      "🟢 Recherche d'un stage de deux mois en administration systèmes et DevOps.",

    exploreProjects: "Explorer mes projets ↗",
    downloadCv: "📄 Télécharger mon CV ↓",
    contactMe: "Me contacter",

    projectsLabel: "Projets",
    skillsLabel: "Compétences",
    curiosityLabel: "Curiosité",

    aboutKicker: "01 / À PROPOS",
    aboutTitle: "Administrer. Automatiser. Superviser.",

    aboutDescription:
      "Après un parcours en analyse de données et en coordination d’équipes, je me spécialise dans l’administration des systèmes et le DevOps. Titulaire du titre TSSR, je me forme au niveau 6 et je recherche un stage pour mettre en pratique l’automatisation, la supervision et la gestion des accès.",

    skillsTitle: "Mes compétences",

    projectsKicker: "02 / RÉALISATIONS",
    projectsTitle: "Projets sélectionnés",

    contactTitle: "Un stage à proposer ? Parlons-en.",

    contactDescription:
      "Vous proposez un stage en administration système ou DevOps ? Contactez-moi.",

    emailPending: "✉️ Email à configurer",
    smsButton: "📱 Envoyer un SMS",

    bookingKicker: "PRENDRE RENDEZ-VOUS",
    bookingTitle: "Planifier un entretien",

    bookingDescription:
      "Sélectionnez une date et une heure pour proposer un entretien.",

    selectedDate: "Date sélectionnée",
    selectedTime: "Heure du rendez-vous",
    requestAppointment: "📅 Demander un rendez-vous",

    formTitle: "Envoyer un message",
    nameLabel: "Votre nom",
    emailLabel: "Votre email",
    messageLabel: "Votre message",
    sendButton: "✉️ Envoyer mon message ↗",

    backToTop: "Retour en haut ↑",
    projectLink: "Voir le dépôt / détails ↗"
  },

  en: {
    navHome: "Home",
    navAbout: "About",
    navProjects: "Projects",
    navContact: "Contact",

    linkedinPending: "LinkedIn ↗",

    heroGreeting: "Hello, I'm",
    heroJob: "Systems Administrator & DevOps",

    intro:
      "Junior Systems Administrator training in DevOps. I automate, monitor and document Linux and Windows environments.",

    availability:
      "🟢 Looking for a two-month internship in Systems Administration and DevOps.",

    exploreProjects: "Explore my projects ↗",
    downloadCv: "📄 Download CV ↓",
    contactMe: "Contact me",

    projectsLabel: "Projects",
    skillsLabel: "Skills",
    curiosityLabel: "Curiosity",

    aboutKicker: "01 / ABOUT",
    aboutTitle: "Administer. Automate. Monitor.",

    aboutDescription:
      "After working in data analysis and team coordination, I am specializing in systems administration and DevOps. I hold a TSSR qualification, am training at level 6 and am seeking an internship to apply automation, monitoring and access management skills.",

    skillsTitle: "My skills",

    projectsKicker: "02 / PROJECTS",
    projectsTitle: "Selected projects",

    contactTitle: "Offering an internship? Let's talk.",

    contactDescription:
      "Offering an internship in systems administration or DevOps? Get in touch.",

    emailPending: "✉️ Email not configured",
    smsButton: "📱 Send an SMS",

    bookingKicker: "BOOK A MEETING",
    bookingTitle: "Schedule an interview",

    bookingDescription:
      "Select a date and time to propose an interview.",

    selectedDate: "Selected date",
    selectedTime: "Appointment time",
    requestAppointment: "📅 Request an appointment",

    formTitle: "Send a message",
    nameLabel: "Your name",
    emailLabel: "Your email",
    messageLabel: "Your message",
    sendButton: "✉️ Send my message ↗",

    backToTop: "Back to top ↑",
    projectLink: "View repository / details ↗"
  }
};

/* ==========================================
   VARIABLES
========================================== */

let currentLanguage = "fr";
let calendarDate = new Date();

const getElement = id => document.getElementById(id);

/* ==========================================
   CHANGEMENT DE LANGUE
========================================== */

function setLanguage(language) {
  if (!translations[language]) return;

  currentLanguage = language;
  document.documentElement.lang = language;

  const t = translations[language];

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (t[key] !== undefined) {
      element.textContent = t[key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach(button => {
    const active = button.id === "lang-" + language;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  try {
    localStorage.setItem("portfolio-language", language);
  } catch {
    // Fonctionnement maintenu sans stockage local.
  }

  renderProjects();
  renderSkills();
  renderCalendar();
  updateContactLinks();
}
/* ==========================================
   COMPÉTENCES
========================================== */

function renderSkills() {
  const list = getElement("skills-list");
  const tags = getElement("skill-tags");
  if (!list || !tags) return;

  list.replaceChildren();
  tags.replaceChildren();

  skills.forEach(skill => {
    const tag = document.createElement("span");
    tag.textContent = skill.name;
    tags.appendChild(tag);

    const item = document.createElement("div");
    item.className = "skill-item";

    const header = document.createElement("div");
    header.className = "skill-header";

    const name = document.createElement("span");
    name.textContent = skill.name;

    const percentage = document.createElement("span");
    percentage.textContent = skill.level + "%";

    header.append(name, percentage);

    const bar = document.createElement("div");
    bar.className = "skill-bar";

    const progress = document.createElement("div");
    progress.className = "skill-progress";
    progress.style.width = skill.level + "%";

    bar.appendChild(progress);
    item.append(header, bar);
    list.appendChild(item);
  });

  const skillCount = getElement("skill-count");
  if (skillCount) {
    skillCount.textContent = String(skills.length).padStart(2, "0");
  }
}

/* ==========================================
   PROJETS
========================================== */

function renderProjects() {
  const grid = getElement("project-grid");
  if (!grid) return;

  grid.replaceChildren();

  projects.forEach(project => {
    const card = document.createElement("article");
    card.className = project.featured ? "project-card featured" : "project-card";

    const symbol = document.createElement("div");
    symbol.className = "section-kicker";
    symbol.textContent = project.symbol;

    const title = document.createElement("h3");
    title.textContent = project.title[currentLanguage];

    card.append(symbol, title);

    if (project.arch) {
      const arch = document.createElement("div");
      arch.className = "project-arch";
      arch.textContent = project.arch;
      card.appendChild(arch);
    }

    const description = document.createElement("p");
    description.textContent = project.description[currentLanguage];

    const technologies = document.createElement("div");
    technologies.className = "project-tech";

    project.technologies.forEach(technology => {
      const tag = document.createElement("span");
      tag.textContent = technology;
      technologies.appendChild(tag);
    });

    card.append(description, technologies);

    if (project.link) {
      const link = document.createElement("a");
      link.href = project.link;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.className = "project-link";
      link.textContent = translations[currentLanguage].projectLink;
      card.appendChild(link);
    }

    grid.appendChild(card);
  });

  const projectCount = getElement("project-count");
  if (projectCount) {
    projectCount.textContent = String(projects.length).padStart(2, "0");
  }
}

/* ==========================================
   EMAIL ET LINKEDIN
========================================== */

function updateContactLinks() {
  const emailLink = getElement("email-link");
  const linkedinLink = getElement("linkedin-link");

  if (emailLink) {
    const validEmail =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(CONFIG.email) &&
      !CONFIG.email.endsWith("@example.com");

    if (validEmail) {
      emailLink.href =
        "mailto:" + CONFIG.email +
        "?subject=" +
        encodeURIComponent("Proposition de stage DevOps");
      emailLink.textContent =
        currentLanguage === "fr"
          ? "✉️ Envoyer un email ↗"
          : "✉️ Send an email ↗";
    } else {
      emailLink.removeAttribute("href");
      emailLink.textContent = translations[currentLanguage].emailPending;
    }
  }

  if (linkedinLink) {
    if (CONFIG.linkedin) {
      const normalizedUrl = CONFIG.linkedin.startsWith("http")
        ? CONFIG.linkedin
        : "https://" + CONFIG.linkedin;
      linkedinLink.href = normalizedUrl;
      linkedinLink.target = "_blank";
      linkedinLink.rel = "noopener noreferrer";
      linkedinLink.textContent = "LinkedIn ↗";
    } else {
      linkedinLink.removeAttribute("href");
      linkedinLink.textContent = translations[currentLanguage].linkedinPending;
    }
  }
}

/* ==========================================
   CALENDRIER
========================================== */

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function renderCalendar() {
  const monthTitle = getElement("calendar-month");
  const daysContainer = getElement("calendar-days");
  const weekdaysContainer = getElement("calendar-weekdays");

  if (!monthTitle || !daysContainer || !weekdaysContainer) return;

  const locale = currentLanguage === "en" ? "en-GB" : "fr-FR";
  const year = calendarDate.getFullYear();
  const month = calendarDate.getMonth();

  monthTitle.textContent = new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric"
  }).format(calendarDate);

  weekdaysContainer.replaceChildren();
  daysContainer.replaceChildren();

  const weekdays =
    currentLanguage === "en"
      ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
      : ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

  weekdays.forEach(day => {
    const span = document.createElement("span");
    span.textContent = day;
    weekdaysContainer.appendChild(span);
  });

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const offset = (firstDay.getDay() + 6) % 7;

  for (let i = 0; i < offset; i++) {
    daysContainer.appendChild(document.createElement("span"));
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dateInput = getElement("appointment-date");

  for (let day = 1; day <= lastDay.getDate(); day++) {
    const date = new Date(year, month, day);
    const dateValue = formatDate(date);

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = day;

    if (date < today) {
      button.disabled = true;
    }

    if (dateInput && dateInput.value === dateValue) {
      button.classList.add("selected");
    }

    button.addEventListener("click", () => {
      if (dateInput) dateInput.value = dateValue;
      renderCalendar();
    });

    daysContainer.appendChild(button);
  }
}

/* ==========================================
   INITIALISATION DU CALENDRIER
========================================== */

function initCalendar() {
  const previous = getElement("prev-month");
  const next = getElement("next-month");
  const dateInput = getElement("appointment-date");
  const timeInput = getElement("appointment-time");
  const bookingButton = getElement("book-appointment");

  if (!previous || !next || !dateInput || !timeInput || !bookingButton) {
    renderCalendar();
    return;
  }

  dateInput.min = formatDate(new Date());

  previous.addEventListener("click", () => {
    calendarDate = new Date(
      calendarDate.getFullYear(),
      calendarDate.getMonth() - 1,
      1
    );
    renderCalendar();
  });

  next.addEventListener("click", () => {
    calendarDate = new Date(
      calendarDate.getFullYear(),
      calendarDate.getMonth() + 1,
      1
    );
    renderCalendar();
  });

  dateInput.addEventListener("change", () => {
    if (dateInput.value) {
      const [year, month] = dateInput.value.split("-").map(Number);
      calendarDate = new Date(year, month - 1, 1);
    }
    renderCalendar();
  });

  bookingButton.addEventListener("click", () => {
    const date = dateInput.value;
    const time = timeInput.value;

    if (!date || !time) {
      alert(
        currentLanguage === "fr"
          ? "Veuillez sélectionner une date et une heure."
          : "Please select a date and time."
      );
      return;
    }

    const subject = encodeURIComponent("Demande de rendez-vous DevOps");
    const body = encodeURIComponent(
      currentLanguage === "fr"
        ? `Bonjour Jean Marie Vianney,\n\nJe souhaite proposer un entretien.\n\nDate : ${date}\nHeure : ${time}\n\nCordialement.`
        : `Hello Jean Marie Vianney,\n\nI would like to request an interview.\n\nDate: ${date}\nTime: ${time}\n\nBest regards.`
    );

    window.location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;
  });

  renderCalendar();
}

/* ==========================================
   INITIALISATION DU SITE
========================================== */

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = getElement("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const btnFr = getElement("lang-fr");
  const btnEn = getElement("lang-en");

  if (btnFr) {
    btnFr.addEventListener("click", () => setLanguage("fr"));
  }
  if (btnEn) {
    btnEn.addEventListener("click", () => setLanguage("en"));
  }

  initCalendar();

  let savedLanguage = "fr";
  try {
    savedLanguage =
      localStorage.getItem("portfolio-language") === "en" ? "en" : "fr";
  } catch {
    savedLanguage = "fr";
  }

  setLanguage(savedLanguage);
});

/* ==========================================
   FORMULAIRE DE CONTACT
========================================== */

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", async event => {
    event.preventDefault();

    const button = contactForm.querySelector('button[type="submit"]');
    const fr = currentLanguage === "fr";
    button.disabled = true;

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(contactForm)
      });
      const result = await response.json();

      if (result.success) {
        alert(fr ? "Message envoyé, merci !" : "Message sent, thank you!");
        contactForm.reset();
      } else {
        alert((fr ? "Échec de l'envoi : " : "Sending failed: ") + result.message);
      }
    } catch (error) {
      alert((fr ? "Erreur : " : "Error: ") + error.message);
    } finally {
      button.disabled = false;
    }
  });
}