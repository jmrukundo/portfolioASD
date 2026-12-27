
"use strict";

/* ==========================================
   CONFIGURATION PERSONNELLE
========================================== */

const CONFIG = {
  email: "jrukundo.jean1@gmail.com",

  linkedin: "www.linkedin.com/in/r-vianney",

  phone: "+33605578039"
};

/* ==========================================
   COMPÉTENCES
========================================== */

const skills = [
  { name: "Linux (Debian, Ubuntu, Red Hat)", level: 70 },
  { name: "Windows Server & Active Directory", level: 60 },
  { name: "Ansible & Jinja2", level: 60 },
  { name: "Bash / Shell", level: 55 },
  { name: "Supervision (Zabbix, Prometheus, Grafana)", level: 55 },
  { name: "Python", level: 45 },
  { name: "HTML, CSS & JavaScript", level: 70 }
];

/* ==========================================
   PROJETS
========================================== */

const projects = [
  {
    title: {
      fr: "Générateur de playbooks Ansible",
      en: "Ansible Playbook Generator"
    },
    description: {
      fr: "Génération de playbooks Ansible à partir de données avec Python et Jinja2, pour éviter les configurations répétitives.",
      en: "Generate Ansible playbooks from data with Python and Jinja2 to avoid repetitive configuration."
    },
    technologies: ["Python", "Ansible", "Jinja2"],
    symbol: "AUT",
    link: ""
  },

  {
    title: {
      fr: "Tableau de bord système",
      en: "System Dashboard"
    },
    description: {
      fr: "Interface web synthétique pour visualiser des indicateurs système.",
      en: "A web dashboard for visualizing system metrics."
    },
    technologies: ["HTML", "CSS", "UI"],
    symbol: "SYS",
    link: ""
  },

  {
    title: {
      fr: "Automatisation de Sauvegardes",
      en: "Automated Backups"
    },
    description: {
      fr: "Sauvegardes incrémentales automatisées vers un NAS via Bash, rsync et cron, avec journalisation et vérification d'intégrité.",
      en: "Automated incremental backups to a NAS using Bash, rsync and cron, including logging and integrity checks."
    },
    technologies: ["Linux", "Bash", "rsync", "NAS"],
    symbol: "AUTBA",
    link: ""
  },

  {
    title: {
      fr: "Linux Server Monitoring",
      en: "Linux Server Monitoring"
    },
    description: {
      fr: "Supervision automatisée de machines virtuelles Ubuntu et Rocky Linux sous VMware : CPU, RAM, disque, services systemd et rapports système.",
      en: "Automated monitoring of Ubuntu and Rocky Linux virtual machines on VMware: CPU, RAM, disk, systemd services and system reports."
    },
    technologies: ["Linux", "Bash", "Monitoring", "VMware"],
    symbol: "SUIV",
    link: ""
  },

  {
    title: {
      fr: "Linux Server Hardening",
      en: "Linux Server Hardening"
    },
    description: {
      fr: "Automatisation du durcissement de serveurs Ubuntu et Rocky Linux dans mon homelab VMware : sécurisation SSH, UFW/Firewalld et Fail2ban.",
      en: "Automated hardening of Ubuntu and Rocky Linux servers in my VMware homelab: SSH security, UFW/Firewalld and Fail2ban."
    },
    technologies: ["Linux", "Bash", "SSH", "VMware"],
    symbol: "LBSV",
    link: ""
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

    linkedinPending: "LinkedIn à configurer",

    heroGreeting: "Bonjour, je suis",
    heroJob: "Administrateur Systèmes & DevOps",

    intro:
      "Administrateur systèmes junior en formation DevOps. J’automatise, je supervise et je documente des environnements Linux et Windows.",

    availability:
      "🟢 Recherche d'un stage de deux mois en administration systèmes et DevOps.",

    exploreProjects: "Explorer mes projets ↗",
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
    projectLink: "Voir le projet ↗"
  },

  en: {
    navHome: "Home",
    navAbout: "About",
    navProjects: "Projects",
    navContact: "Contact",

    linkedinPending: "LinkedIn not configured",

    heroGreeting: "Hello, I'm",
    heroJob: "Systems Administrator & DevOps",

    intro:
      "Junior Systems Administrator training in DevOps. I automate, monitor and document Linux and Windows environments.",

    availability:
      "🟢 Looking for a two-month internship in Systems Administration and DevOps.",

    exploreProjects: "Explore my projects ↗",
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
    projectLink: "View project ↗"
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

  getElement("skill-count").textContent =
    String(skills.length).padStart(2, "0");
}

/* ==========================================
   PROJETS
========================================== */

function renderProjects() {
  const grid = getElement("project-grid");
  grid.replaceChildren();

  projects.forEach(project => {
    const card = document.createElement("article");
    card.className = "project-card";

    const symbol = document.createElement("div");
    symbol.className = "project-symbol";
    symbol.textContent = project.symbol;

    const title = document.createElement("h3");
    title.textContent = project.title[currentLanguage];

    const description = document.createElement("p");
    description.textContent = project.description[currentLanguage];

    const technologies = document.createElement("div");
    technologies.className = "project-tech";

    project.technologies.forEach(technology => {
      const tag = document.createElement("span");
      tag.textContent = technology;
      technologies.appendChild(tag);
    });

    card.append(symbol, title, description, technologies);

    if (project.link) {
      const link = document.createElement("a");
      link.href = project.link;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.className = "project-link";
      link.textContent =
        translations[currentLanguage].projectLink;

      card.appendChild(link);
    }

    grid.appendChild(card);
  });

  getElement("project-count").textContent =
    String(projects.length).padStart(2, "0");
}

/* ==========================================
   EMAIL ET LINKEDIN
========================================== */

function updateContactLinks() {
  const emailLink = getElement("email-link");
  const linkedinLink = getElement("linkedin-link");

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
    emailLink.textContent =
      translations[currentLanguage].emailPending;
  }

  if (CONFIG.linkedin) {
    linkedinLink.href = CONFIG.linkedin;
    linkedinLink.target = "_blank";
    linkedinLink.rel = "noopener noreferrer";
    linkedinLink.textContent = "💼 LinkedIn ↗";
  } else {
    linkedinLink.removeAttribute("href");
    linkedinLink.textContent =
      translations[currentLanguage].linkedinPending;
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

  if (!monthTitle || !daysContainer || !weekdaysContainer) {
    return;
  }

  const locale =
    currentLanguage === "en" ? "en-GB" : "fr-FR";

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

    if (dateInput.value === dateValue) {
      button.classList.add("selected");
    }

    button.addEventListener("click", () => {
      dateInput.value = dateValue;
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
      const [year, month] =
        dateInput.value.split("-").map(Number);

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

    if (
      !CONFIG.email ||
      CONFIG.email.endsWith("@example.com")
    ) {
      alert(
        currentLanguage === "fr"
          ? "Configurez votre adresse email dans script.js."
          : "Configure your email address in script.js."
      );
      return;
    }

    const subject = encodeURIComponent(
      "Demande de rendez-vous DevOps"
    );

    const body = encodeURIComponent(
      currentLanguage === "fr"
        ? `Bonjour Jean Marie Vianney,

Je souhaite proposer un entretien.

Date : ${date}
Heure : ${time}

Cordialement.`
        : `Hello Jean Marie Vianney,

I would like to request an interview.

Date: ${date}
Time: ${time}

Best regards.`
    );

    window.location.href =
      `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;
  });

  renderCalendar();
}

/* ==========================================
   INITIALISATION DU SITE
========================================== */

document.addEventListener("DOMContentLoaded", () => {
  getElement("year").textContent = new Date().getFullYear();

  getElement("lang-fr").addEventListener("click", () => {
    setLanguage("fr");
  });

  getElement("lang-en").addEventListener("click", () => {
    setLanguage("en");
  });

  initCalendar();

  let savedLanguage = "fr";

  try {
    savedLanguage =
      localStorage.getItem("portfolio-language") === "en"
        ? "en"
        : "fr";
  } catch {
    savedLanguage = "fr";
  }

  setLanguage(savedLanguage);
});