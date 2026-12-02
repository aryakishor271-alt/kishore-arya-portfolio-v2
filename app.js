/**
 * Kishore Arya — Digital Marketing-First Behance Editorial Portfolio (v2).
 */

const LINKEDIN_COURSES = [
  {
    issuer: "LinkedIn Learning • Path",
    date: "02 Dec 2026 • 3h 21m",
    title: "Creative Collaboration in the Age of AI",
    desc: "Skills: Artificial Intelligence for Design, Creative Process Development, AI.",
    id: "1cfcb3e13505ef02e7ceac213185bde6a561d00043a8616b914dc98162000fdf"
  },
  {
    issuer: "LinkedIn Learning",
    date: "02 Dec 2026 • 1h 21m",
    title: "Artificial Intelligence for Marketing",
    desc: "Skills: Digital Marketing, AI for Business, Artificial Intelligence (AI).",
    id: "935a00474683339b5ca5ed2b48a6cb41461c7be77838b1dcda895443715c1fa8"
  },
  {
    issuer: "LinkedIn Learning",
    date: "01 Dec 2026 • 2h 02m",
    title: "Marketing Tools: Digital Marketing Tools and Services",
    desc: "Skills: Digital Marketing tools, workflow stack & analytics platforms.",
    id: "528a0ef208eafc09ea441027658099ea35b308a53a6d172832381aa15a796670"
  },
  {
    issuer: "LinkedIn Learning • IIBA® 1.0 CDU",
    date: "30 Nov 2026 • 53m",
    title: "Marketing Analytics Foundations",
    desc: "IIBA® Endorsed Provider (#189294 • Activity #3352). Cert: abc58feaf0edd29d6d61d166ea869add6b4e690a5e05101e8cfd1c6b824c77c7",
    id: "6c1c70314d260007364194202eab051edce770598126faabfb012edd47915c79"
  },
  {
    issuer: "LinkedIn Learning",
    date: "30 Nov 2026 • 58m",
    title: "Marketing: Conversion Rate Optimization",
    desc: "Skills: Conversion Marketing, funnel friction testing & landing pages.",
    id: "af1abeaa624fa35122a238ae7dae154c0463a73d48a941432bfffd3b7e365482"
  },
  {
    issuer: "LinkedIn Learning",
    date: "30 Nov 2026 • 1h 01m",
    title: "Marketing Foundations: Ecommerce",
    desc: "Skills: E-Commerce acquisition, merchandising & storefront growth.",
    id: "3fd080a8d6ff6ad228d916aacc92bc13ec28ffcc50b0c57007e1ae8d9d7ddd7c"
  },
  {
    issuer: "LinkedIn Learning",
    date: "29 Nov 2026 • 1h 18m",
    title: "Strategic Content Marketing: Grow Your Reach on Social Media",
    desc: "Skills: Social Media Branding, Content Marketing.",
    id: "a8e54a3d0a611524b54fc8f9cf350a34bf5d114de4b75fc377623e3b8a5ec4d4"
  },
  {
    issuer: "LinkedIn Learning",
    date: "29 Nov 2026 • 1h 11m",
    title: "Technical SEO",
    desc: "Skills: Search Engine Optimization (SEO), crawlability & site health.",
    id: "e02ab59974e13ff4c78e12529132fd90babae01989a1e610e7e3f35144433ef6"
  },
  {
    issuer: "LinkedIn Learning",
    date: "29 Nov 2026 • 53m",
    title: "Content Marketing Foundations",
    desc: "Skills: Content Marketing strategy & editorial calendars.",
    id: "37865a61cc2158ca1c06a14447b787e404a7313954835b2422a660b6a7d72989"
  },
  {
    issuer: "LinkedIn Learning",
    date: "29 Nov 2026 • 44m",
    title: "A Beginner's Guide to Email Marketing",
    desc: "Skills: Email Marketing, list segmentation & lifecycle flows.",
    id: "0f3ce6683c819b52e16be265e21d0dcd0e5769b8cca72235cdb9d7647c99adab"
  },
  {
    issuer: "LinkedIn Learning • By Adobe",
    date: "28 Nov 2026 • 5h 09m",
    title: "Digital Marketing: Foundations, Funnels, and AI-Enhanced Campaign Strategy",
    desc: "Skills: Digital Marketing, Adobe Firefly, Generative AI for Marketing.",
    id: "9c146a029d07c5cbf0f91bf8b823562a5ae11993ebbe41a39bb6cb6cddf25875"
  },
  {
    issuer: "LinkedIn Learning",
    date: "28 Nov 2026 • 1h 20m",
    title: "Marketing Foundations",
    desc: "Skills: Marketing positioning, segmentation & buyer journeys.",
    id: "d9ec7bcfc77ade978d70d035e2a6da95a8e64573f42e9f862ed19c0bdd5fc18a"
  },
  {
    issuer: "LinkedIn Learning",
    date: "26 Nov 2026 • 2h 24m",
    title: "Google Ads Essential Training",
    desc: "Skills: Google Ads search setup, bidding & campaign optimization.",
    id: "92579e46748b1873984cfaf8253a6378b0023864076fd01f2a473128c59da888"
  },
  {
    issuer: "LinkedIn Learning",
    date: "22 Nov 2026 • 4h 32m",
    title: "Excel Essential Training (Microsoft 365)",
    desc: "Skills: Microsoft Excel & Microsoft Copilot.",
    id: "bff809ffccb5859e683d4e1ae07cb1c854f291ff9ce873a9f0aa3f9b81f37c8f"
  }
];

const CORE_CREDENTIALS = [
  {
    issuer: "DUCAT School of AI, Noida",
    date: "Apr – Oct 2025",
    title: "Digital Marketing Professional (6-Month Program)",
    desc: "SEO, Google Ads, Social Media, Email Funnels, CRO & AI-assisted digital marketing workflows.",
    id: "Cert: 31122022884742890",
    preview: "ducatPdf",
    previewLabel: "Preview PDF"
  },
  {
    issuer: "HubSpot Academy",
    date: "Aug 2025 – Sep 2026",
    title: "SEO Certified",
    desc: "Website search visibility, technical optimization, keyword intent, and organic traffic growth.",
    id: "Code: 0d2050c6e4514ac8aefeba7dc5d89e20",
    preview: "hubspot",
    previewLabel: "Preview Image"
  },
  {
    issuer: "Lovely Professional University (LPU)",
    date: "2026",
    title: "Power BI & Tableau Analytics",
    desc: "Interactive business intelligence dashboards, visual storytelling, and marketing data modeling.",
    id: "Mittal School of Business",
    preview: null,
    previewLabel: null
  },
  {
    issuer: "MindClub Foundation",
    date: "Jun – Nov 2025",
    title: "Team Leader Fellow — Operations & Financial Literacy",
    desc: "Mentored interns, oversaw league participation, and drove investor awareness and financial inclusion.",
    id: "Ref: M/TL/002",
    preview: "mindclubPdf",
    previewLabel: "Preview Letter"
  },
  {
    issuer: "NSE Academy & Govt. of Uttarakhand",
    date: "25 Nov 2024",
    title: "Foundation Course in BFSI (Project GAURAV)",
    desc: "Banking, Financial Services, and Insurance fundamentals with responsible investing literacy.",
    id: "Cert: NAL/24-25/91806",
    preview: "nsePdf",
    previewLabel: "Preview PDF"
  },
  {
    issuer: "Fluent Voices – The Elite Club (LPU)",
    date: "03 Nov 2026",
    title: "GD with Pictures – Perception Activity",
    desc: "Active participant recognized for visual interpretation, communication, and critical thinking.",
    id: "Badge: -EFV#0023",
    preview: "fluentPdf",
    previewLabel: "Preview PDF"
  }
];

const EY_COURSES = [
  { issuer: "EY eLearning", date: "28 Nov 2026 • 2h", title: "AI for Career Readiness", desc: "Applied AI fluency for modern workplace execution.", id: "9K164CQKUG50O" },
  { issuer: "EY eLearning", date: "28 Nov 2026 • 2h", title: "Responsible AI and Ethics", desc: "Governance, transparency, and ethical AI frameworks.", id: "2B3E47C5OO0JK" },
  { issuer: "EY eLearning", date: "27 Nov 2026 • 2h", title: "Agentic AI", desc: "Autonomous AI workflows and multi-step task systems.", id: "4N6CLS3JIKJ4U" },
  { issuer: "EY eLearning", date: "27 Nov 2026 • 2h", title: "Design Thinking & UX/UI Fundamentals", desc: "Human-centered problem framing and user journey design.", id: "94KOY36GHTFS5" },
  { issuer: "EY eLearning", date: "27 Nov 2026 • 2h", title: "Information & Media Literacy", desc: "Source verification and digital media evaluation.", id: "C0AQ251SIKIJK" },
  { issuer: "EY eLearning", date: "24 Nov 2026 • 2h", title: "AI In Creativity", desc: "Generative ideation and creative workflow augmentation.", id: "AINQLMWZH18P1" },
  { issuer: "EY eLearning", date: "24 Nov 2026 • 2h", title: "AI Powered Cybersecurity", desc: "Digital threat awareness and AI security fundamentals.", id: "KG1DHYGE8AL9C" },
  { issuer: "EY eLearning", date: "19 Nov 2026 • 2h", title: "AI for Productivity", desc: "Automating everyday planning, analysis, and reporting.", id: "90UMETPMNV5IS" },
  { issuer: "EY eLearning", date: "18 Oct 2026 • 2h", title: "AI Literacy Essentials", desc: "Core machine learning and generative AI concepts.", id: "P2O1AB3EW31NU" }
];

const CASE_STUDIES = {
  leathrx: {
    badge: "Case Study 01 • D2C Brand Strategy & Social Launch",
    title: "LEATHR X (@_leathrx)",
    subtitle: "Accessible-Luxury Leather Outerwear • ₹5,000–₹6,000 Segment",
    overview:
      "Developed the brand positioning, primary consumer survey architecture, and Instagram-first launch blueprint for LEATHR X, targeting style-conscious young professionals seeking genuine leather craftsmanship without luxury markups.",
    highlights: [
      "Designed and deployed a structured consumer preference survey measuring price elasticity, fit priorities, and jacket style demand in the ₹5,000–₹6,000 tier.",
      "Crafted a visual brand identity and launch reel storyboard centered on durability, clean silhouettes, and everyday versatility.",
      "Mapped Instagram organic and paid acquisition pillars including styling reels, craftsmanship close-ups, and social proof carousels."
    ],
    deliverables: ["Market Segmentation Report", "Consumer Survey Instrument", "Instagram Launch Blueprint", "Brand Positioning Deck"]
  },
  guppymoms: {
    badge: "Case Study 02 • Social Media & Affiliate Funnel",
    title: "Guppy Moms — Instagram Stories Campaign",
    subtitle: "Trust-Led Maternal Wellness Affiliate Strategy",
    overview:
      "Engineered an Instagram Stories–exclusive affiliate marketing funnel tailored for expectant and new mothers, prioritizing peer credibility, bite-sized education, and frictionless mobile checkout.",
    highlights: [
      "Built 3-frame story arcs (Relatable Pain Point → Practical Tip + Product Context → Interactive Poll + Direct Affiliate Link Sticker).",
      "Segmented messaging around newborn care essentials and time-saving routines to maximize story completion and tap-through engagement.",
      "Structured UTM tracking parameters and conversion funnel plans to evaluate creator-style story performance."
    ],
    deliverables: ["IG Stories Frame-by-Frame Copy", "Audience Persona Profile", "UTM & Conversion Funnel Plan", "Campaign Strategy Report"]
  },
  alfa: {
    badge: "Case Study 03 • B2B Demand Strategy & Plant Audit",
    title: "Alfa (Pooja Enterprises), Jalandhar",
    subtitle: "Course OPRM639 Live Plant Study • Waryana Industrial Complex (4–20 Nov 2026)",
    overview:
      "Conducted an on-site factory walkthrough on 14 Nov 2026 and a 50-minute recorded interview with Managing Director Jitin Mahajan and Marketing Manager Enayaka Mahajan to diagnose demand constraints, digital channels, and B2B growth opportunities.",
    highlights: [
      "Diagnosed 80% idle capacity (400 sticks/day vs. 2,000/day capacity; 70% own-brand Alfa, 30% OEM for Decathlon, Max & Atlas; ₹3,000–₹39,000 range; MOQ 200), with Instagram, Facebook, LinkedIn & X currently used only organically.",
      "Recommended targeted B2B & export buyer outreach paired with repurposing existing composite moulds for high-growth padel and pickleball OEM contracts.",
      "Proposed a digital order-to-production tracker, defect rejection log, and 3-month moving average forecasting (MAD/MAPE) aligned to 6-month Taiwan import cycles."
    ],
    deliverables: ["B2B Outreach Recommendations", "OEM Diversification Plan", "9 Actionable Fixes", "MD Interview Synthesis"]
  }
};

const PREVIEWS = {
  hubspot: {
    type: "image",
    badge: "HubSpot Academy",
    title: "SEO Certified — Kishore Arya",
    meta: "Valid: Aug 14, 2025 – Sep 13, 2026 • Code: 0d2050c6e4514ac8aefeba7dc5d89e20",
    src: "assets/hubspot-seo-cert.jpg"
  },
  poster: {
    type: "image",
    badge: "Mittal School of Business, LPU",
    title: "Group Discussion & Picture Perception",
    meta: "Fluent Voices – Elite • 3rd November 2026 • Resource Person: Mr. Surya Vivek Narula",
    src: "assets/fluent-voices-poster.jpg"
  },
  ducatPdf: {
    type: "pdf",
    badge: "DUCAT School of AI",
    title: "Digital Marketing Professional — Certificate",
    meta: "Certificate No: 31122022884742890 • Student ID: 2025/33356 • Apr 08 – Oct 01, 2025",
    src: "assets/docs/ducat-certificate.pdf"
  },
  nsePdf: {
    type: "pdf",
    badge: "NSE Academy & Govt. of Uttarakhand",
    title: "Foundation Course in BFSI (Project GAURAV)",
    meta: "Certificate No: NAL/24-25/91806 • Date: 25-11-2024 • Mumbai",
    src: "assets/docs/nse-bfsi-certificate.pdf"
  },
  mindclubPdf: {
    type: "pdf",
    badge: "MindClub Foundation",
    title: "Fellowship Completion Letter — Team Leader Fellow",
    meta: "Reference No: M/TL/002 • Date: 2-Dec-2025 • Period: 11-Jun-2025 to 30-Nov-2025",
    src: "assets/docs/mindclub-fellowship-completion.pdf"
  },
  fluentPdf: {
    type: "pdf",
    badge: "Fluent Voices – The Elite Club",
    title: "Certificate of Participation — GD with Pictures",
    meta: "Badge No: -EFV#0023 • Date: 3 Nov 2026 • Mentor: Surya Vivek Narula",
    src: "assets/docs/fluent-voices-certificate.pdf"
  },
  resumePdf: {
    type: "pdf",
    badge: "Curriculum Vitae",
    title: "Kishore Arya — Resume (PDF)",
    meta: "MBA in Digital & Social Media Marketing | Ex-Operations Lead",
    src: "assets/docs/Kishore_Arya_Resume.pdf"
  }
};

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function renderVaultTab(tabKey) {
  const panel = document.getElementById("vault-panel");
  if (!panel) return;

  let items = LINKEDIN_COURSES;
  if (tabKey === "core") items = CORE_CREDENTIALS;
  if (tabKey === "ey") items = EY_COURSES;

  panel.innerHTML = `
    <div class="vault-grid-3">
      ${items
        .map(
          (item) => `
        <article class="vault-card">
          <div>
            <div class="vault-top">
              <span class="vault-issuer">${escapeHtml(item.issuer)}</span>
              <span class="vault-date">${escapeHtml(item.date)}</span>
            </div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.desc)}</p>
          </div>
          <div class="vault-foot">
            <span class="mono truncate" title="${escapeHtml(item.id)}">${escapeHtml(item.id)}</span>
            ${
              item.preview
                ? `<button type="button" class="inline-proof-btn" style="margin:0;white-space:nowrap;" data-preview="${escapeHtml(item.preview)}">${escapeHtml(item.previewLabel)} &nearr;</button>`
                : ""
            }
          </div>
        </article>
      `
        )
        .join("")}
    </div>
  `;
}

function setupVaultTabs() {
  const tabs = document.getElementById("vault-tabs");
  if (!tabs) return;

  tabs.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-tab]");
    if (!btn) return;

    tabs.querySelectorAll(".vault-tab").forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderVaultTab(btn.dataset.tab);
  });

  // Default to LinkedIn Learning & Adobe Marketing tab so marketing credentials lead!
  renderVaultTab("linkedin");
}

function setupCaseFilters() {
  const filterBar = document.getElementById("case-filters");
  if (!filterBar) return;

  filterBar.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-filter]");
    if (!btn) return;
    const cat = btn.dataset.filter;

    filterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    document.querySelectorAll(".case-spread").forEach((spread) => {
      spread.style.display = cat === "all" || spread.dataset.category === cat ? "block" : "none";
    });
  });
}

function openModal(html) {
  const backdrop = document.getElementById("caseModal");
  const content = document.getElementById("modalContent");
  const dialog = backdrop?.querySelector(".modal-dialog");
  if (!backdrop || !content || !dialog) return;

  content.innerHTML = html;
  backdrop.hidden = false;
  document.body.style.overflow = "hidden";
  dialog.focus();
}

function closeModal() {
  const backdrop = document.getElementById("caseModal");
  if (!backdrop || backdrop.hidden) return;
  backdrop.hidden = true;
  document.body.style.overflow = "";
}

function openCaseStudy(key) {
  const data = CASE_STUDIES[key];
  if (!data) return;

  const pdfAction = data.pdfPath
    ? `<button type="button" class="btn-editorial-dark-sm" data-preview="${escapeHtml(data.pdfPath)}">Open 16-Page Report (PDF) &nearr;</button>`
    : "";

  openModal(`
    <span class="modal-kicker">${escapeHtml(data.badge)}</span>
    <h3 class="modal-title" id="modal-heading">${escapeHtml(data.title)}</h3>
    <p style="margin:0 0 1rem;font-size:0.85rem;font-weight:700;color:var(--blue);">${escapeHtml(data.subtitle)}</p>
    <p style="margin:0 0 1.15rem;color:var(--ink-muted);">${escapeHtml(data.overview)}</p>
    <h4 style="margin:0 0 0.5rem;font-family:var(--font-display);font-size:0.88rem;text-transform:uppercase;">Key Execution &amp; Findings</h4>
    <ul class="modal-list">
      ${data.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
    </ul>
    <div style="margin-top:1.1rem;">
      <div class="tag-strip">
        ${data.deliverables.map((d) => `<span>${escapeHtml(d)}</span>`).join("")}
      </div>
    </div>
    ${pdfAction ? `<div class="modal-actions">${pdfAction}</div>` : ""}
  `);
}

function openPreview(key) {
  const item = PREVIEWS[key];
  if (!item) return;

  const mediaHtml =
    item.type === "pdf"
      ? `<iframe class="preview-pdf" src="${escapeHtml(item.src)}" title="${escapeHtml(item.title)}"></iframe>`
      : `<img class="preview-img" src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" />`;

  openModal(`
    <span class="modal-kicker">${escapeHtml(item.badge)}</span>
    <h3 class="modal-title" id="modal-heading">${escapeHtml(item.title)}</h3>
    <p class="mono" style="margin:0;font-size:0.78rem;color:var(--ink-muted);">${escapeHtml(item.meta)}</p>
    ${mediaHtml}
    <div class="modal-actions">
      <a href="${escapeHtml(item.src)}" target="_blank" rel="noopener noreferrer" class="btn-editorial-dark-sm">
        Open in New Tab &nearr;
      </a>
      <a href="${escapeHtml(item.src)}" download class="btn-editorial-outline-sm">
        Download File
      </a>
    </div>
  `);
}

function openResumeModal() {
  openModal(`
    <span class="modal-kicker">Curriculum Vitae Summary</span>
    <h3 class="modal-title" id="modal-heading">Kishore Arya</h3>
    <p style="margin:0 0 0.35rem;font-weight:700;">Digital &amp; Social Media Marketing Strategist | MBA Candidate (LPU) | DUCAT School of AI &bull; HubSpot SEO &bull; Ex-Operations Team Lead</p>
    <p style="margin:0 0 1.15rem;font-size:0.84rem;color:var(--ink-muted);">India &bull; +91 70788 53640 &bull; aryakishor271@gmail.com</p>

    <h4 style="margin:0 0 0.35rem;font-family:var(--font-display);color:var(--accent);">Marketing &amp; Execution Profile</h4>
    <p style="margin:0 0 1rem;font-size:0.9rem;color:var(--ink-muted);">
      MBA candidate in Digital &amp; Social Media Marketing (LPU) and 6-month DUCAT School of AI Digital Marketing Professional—specializing in SEO, Google Ads, Social Media Strategy, Email Funnels, CRO, Adobe Firefly AI, and Power BI/Tableau analytics, backed by team leadership and operations execution at MindClub.
    </p>

    <h4 style="margin:0 0 0.35rem;font-family:var(--font-display);color:var(--accent);">Leadership Progression &mdash; MindClub</h4>
    <ul class="modal-list">
      <li><strong>Operations Team Lead (Promoted)</strong> &mdash; MindClub Foundation, Ramnagar, Uttarakhand (Aug 2025 &ndash; Nov 2025)</li>
      <li><strong>Team Leader</strong> &mdash; MindClub Foundation, Peerumadara, Uttarakhand (Jun 2025 &ndash; Aug 2025)</li>
      <li><strong>Intern</strong> &mdash; MindClub, Peerumadara, Uttarakhand (Oct 2024 &ndash; Dec 2024)</li>
    </ul>

    <h4 style="margin:1rem 0 0.35rem;font-family:var(--font-display);color:var(--accent);">Education</h4>
    <ul class="modal-list">
      <li><strong>MBA, Digital &amp; Social Media Marketing</strong> &mdash; Lovely Professional University (Aug 2026 &ndash; Present)</li>
      <li><strong>BBA, Business Administration &amp; Management</strong> &mdash; SRIMT Kashipur / Kumaun University (Sep 2022 &ndash; Jun 2025)</li>
      <li><strong>Secondary &amp; Senior Secondary</strong> &mdash; Jawahar Navodaya Vidyalaya (Jul 2016 &ndash; Mar 2022)</li>
    </ul>

    <div class="modal-actions">
      <a href="assets/docs/Kishore_Arya_Resume.pdf" download class="btn-editorial-dark-sm">
        Download Resume (PDF) &darr;
      </a>
      <button type="button" class="btn-editorial-outline-sm" data-preview="resumePdf">
        Preview Designed PDF &nearr;
      </button>
      <a
        href="https://www.linkedin.com/in/kishore-arya-a43286330/"
        target="_blank"
        rel="noopener noreferrer"
        class="btn-editorial-outline-sm"
      >
        Open LinkedIn &nearr;
      </a>
    </div>
  `);
}

function setupModalAndCopyTriggers() {
  document.addEventListener("click", (event) => {
    const caseBtn = event.target.closest("[data-case]");
    if (caseBtn) {
      openCaseStudy(caseBtn.dataset.case);
      return;
    }

    const previewBtn = event.target.closest("[data-preview]");
    if (previewBtn) {
      openPreview(previewBtn.dataset.preview);
      return;
    }

    const copyBtn = event.target.closest("[data-copy]");
    if (copyBtn) {
      const val = copyBtn.dataset.copy;
      const pill = copyBtn.querySelector(".copy-pill");
      if (navigator.clipboard) {
        navigator.clipboard.writeText(val).catch(() => {});
      }
      if (pill) {
        const prev = pill.textContent;
        pill.textContent = "Copied!";
        setTimeout(() => {
          pill.textContent = prev;
        }, 1800);
      }
    }
  });

  document.getElementById("open-resume-btn")?.addEventListener("click", openResumeModal);
  document.getElementById("open-resume-btn-2")?.addEventListener("click", openResumeModal);
  document.getElementById("modalCloseBtn")?.addEventListener("click", closeModal);
  document.getElementById("caseModal")?.addEventListener("click", (event) => {
    if (event.target.id === "caseModal") closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });
}

function setupThemeToggle() {
  const root = document.documentElement;
  const btn = document.getElementById("theme-toggle");
  const saved = localStorage.getItem("ka-behance-v2-theme");
  if (saved === "editorial" || saved === "studio") {
    root.setAttribute("data-theme", saved);
  }

  const updateLabel = () => {
    const label = btn?.querySelector(".theme-label");
    if (!label) return;
    label.textContent = root.getAttribute("data-theme") === "studio" ? "Paper" : "Studio";
  };

  updateLabel();
  btn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "editorial" ? "studio" : "editorial";
    root.setAttribute("data-theme", next);
    localStorage.setItem("ka-behance-v2-theme", next);
    updateLabel();
  });
}

function setupMobileNav() {
  const menuBtn = document.getElementById("menu-toggle");
  const nav = document.getElementById("primary-nav");
  if (!menuBtn || !nav) return;

  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

function setupActiveNavOnScroll() {
  const sections = document.querySelectorAll("main section[id]");
  const links = document.querySelectorAll(".nav-link");
  if (!sections.length || !links.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${id}`));
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((sec) => observer.observe(sec));
}

document.addEventListener("DOMContentLoaded", () => {
  setupVaultTabs();
  setupCaseFilters();
  setupModalAndCopyTriggers();
  setupThemeToggle();
  setupMobileNav();
  setupActiveNavOnScroll();
});
