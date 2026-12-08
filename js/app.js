/* =========================================================
   Portfolio Interactive Behavior, Router, Search & Theme
   ========================================================= */

(function () {
  "use strict";

  const EMAIL_ADDRESS = "tahmidanwarmubin@gmail.com";
  const LINKEDIN_URL = "https://www.linkedin.com/in/tmubin";
  const GITHUB_URL = "https://github.com/Mubin-0xC7DFC8C3C4";
  const FACEBOOK_URL = "https://www.facebook.com/tahmidanwar.mobin/";

  let currentFilter = "All";
  let isProjectsExpanded = false;
  let activeCommandIndex = 0;
  let filteredCommands = [];

  // DOM References
  const portfolioView = document.getElementById("portfolio-view");
  const caseStudyView = document.getElementById("case-study-view");
  const caseStudyContent = document.getElementById("case-study-content");
  const scrollRail = document.getElementById("scroll-rail");
  const projectsGrid = document.getElementById("projects-grid");
  const projectsMoreWrap = document.getElementById("projects-more-wrap");
  const projectsToggleBtn = document.getElementById("projects-toggle-btn");
  const projectsToggleText = document.getElementById("projects-toggle-text");
  const projectsToggleIcon = document.getElementById("projects-toggle-icon");
  const filterBar = document.getElementById("project-filters");
  const skillsIconStrip = document.getElementById("skills-icon-strip");
  const skillsHoverHint = document.getElementById("skills-hover-hint");

  const themeToggleBtn = document.getElementById("theme-toggle-btn");
  const themeIconMoon = document.getElementById("theme-icon-moon");
  const themeIconSun = document.getElementById("theme-icon-sun");
  const scrollTopBtn = document.getElementById("scroll-top-btn");

  const commandModal = document.getElementById("command-modal");
  const commandInput = document.getElementById("command-input");
  const commandResults = document.getElementById("command-results");
  const commandCount = document.getElementById("command-count");
  const openSearchBtn = document.getElementById("open-search-btn");
  const closeSearchBtn = document.getElementById("close-search-btn");

  const chatModal = document.getElementById("chat-modal");
  const quickChatBtn = document.getElementById("quick-chat-btn");
  const closeChatBtn = document.getElementById("close-chat-btn");
  const quickMailForm = document.getElementById("quick-mail-form");
  const copyEmailBtn = document.getElementById("copy-email-btn");

  const shareBtn = document.getElementById("share-btn");
  const copyLinkBtn = document.getElementById("copy-link-btn");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.add("hidden");
    }, 2600);
  }

  /* ---------------------------------------------------------
     Theme Management (Dark / Light)
     --------------------------------------------------------- */
  function syncThemeIcons() {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    if (isLight) {
      themeIconMoon.classList.add("hidden");
      themeIconSun.classList.remove("hidden");
    } else {
      themeIconSun.classList.add("hidden");
      themeIconMoon.classList.remove("hidden");
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("tam_portfolio_theme", next);
    } catch (e) {}
    syncThemeIcons();
  }

  syncThemeIcons();
  themeToggleBtn.addEventListener("click", toggleTheme);

  /* ---------------------------------------------------------
     Mockup Preview Renderer
     --------------------------------------------------------- */
  function buildMockupHTML(mockup) {
    const darkClass = mockup.theme === "dark" ? "dark-mockup" : "";
    const statsHtml = mockup.stats
      .map(
        (s) => `
        <div class="mockup-stat">
          <div class="mockup-stat-val">${s.val}</div>
          <div class="mockup-stat-lbl">${s.lbl}</div>
        </div>`
      )
      .join("");

    return `
      <div class="project-preview ${darkClass}">
        <div class="mockup-topbar">
          <span>${mockup.headerLeft}</span>
          <span>${mockup.headerRight}</span>
        </div>
        <div>
          <div class="mockup-title">${mockup.title}</div>
          <div class="mockup-sub">${mockup.sub}</div>
        </div>
        <div class="mockup-grid">
          ${statsHtml}
        </div>
      </div>
    `;
  }

  /* ---------------------------------------------------------
     Render Projects Grid (2 Visible + "See more (2)")
     --------------------------------------------------------- */
  function renderProjects(highlightFilter = null) {
    const matching =
      currentFilter === "All"
        ? PORTFOLIO_PROJECTS
        : PORTFOLIO_PROJECTS.filter((p) => p.filters.includes(currentFilter));

    const showToggle = currentFilter === "All" && matching.length > 2;
    const visibleProjects =
      showToggle && !isProjectsExpanded ? matching.slice(0, 2) : matching;

    projectsGrid.innerHTML = visibleProjects
      .map((project) => {
        const isHighlighted =
          highlightFilter &&
          highlightFilter !== "All" &&
          project.filters.includes(highlightFilter);

        const tagsHtml = project.tags
          .map((t) => `<span class="tag-chip">${t}</span>`)
          .join("");

        return `
          <article class="project-card ${isHighlighted ? "highlighted" : ""}" data-project-id="${project.id}">
            ${buildMockupHTML(project.mockup)}
            <h3 class="project-title">${project.title}</h3>
            <p class="project-summary">${project.summary}</p>
            <div class="project-tags">${tagsHtml}</div>
            <div class="project-card-footer">
              <button type="button" class="btn-case-study" data-open-case="${project.id}">
                <span>View case study</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
              <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-github-mini">
                GitHub &nearr;
              </a>
            </div>
          </article>
        `;
      })
      .join("");

    if (showToggle) {
      projectsMoreWrap.classList.remove("hidden");
      const hiddenCount = matching.length - 2;
      projectsToggleText.textContent = isProjectsExpanded
        ? "Show less"
        : `See more (${hiddenCount})`;
      projectsToggleIcon.style.transform = isProjectsExpanded
        ? "rotate(180deg)"
        : "rotate(0deg)";
    } else {
      projectsMoreWrap.classList.add("hidden");
    }
  }

  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    currentFilter = btn.getAttribute("data-filter");
    isProjectsExpanded = false;
    filterBar.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.classList.toggle("active", pill === btn);
    });
    renderProjects();
  });

  projectsToggleBtn.addEventListener("click", () => {
    isProjectsExpanded = !isProjectsExpanded;
    renderProjects();
  });

  projectsGrid.addEventListener("click", (e) => {
    const caseBtn = e.target.closest("[data-open-case]");
    if (!caseBtn) return;
    const projectId = caseBtn.getAttribute("data-open-case");
    openCaseStudy(projectId);
  });

  /* ---------------------------------------------------------
     Dedicated Case Study View
     --------------------------------------------------------- */
  function openCaseStudy(projectId, pushHash = true) {
    const project = PORTFOLIO_PROJECTS.find((p) => p.id === projectId);
    if (!project) return;
    const cs = project.caseStudy;

    const archHtml = cs.architecture
      .map(
        (item) => `
        <div class="cs-arch-step">
          <span class="cs-arch-dot" aria-hidden="true"></span>
          <div class="cs-arch-kicker">${item.step}</div>
          <div class="cs-arch-name">${item.name}</div>
          <div class="cs-arch-desc">${item.desc}</div>
        </div>`
      )
      .join("");

    const tableHeadersHtml = cs.metricsHeaders
      .map((h) => `<th>${h}</th>`)
      .join("");

    const tableRowsHtml = cs.metricsRows
      .map(
        (row) =>
          `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`
      )
      .join("");

    const tagsHtml = project.tags
      .map((t) => `<span class="tag-chip">${t}</span>`)
      .join("");

    caseStudyContent.innerHTML = `
      <button type="button" class="back-link-btn" id="cs-back-btn">
        <span aria-hidden="true">&larr;</span>
        <span>Back to projects</span>
      </button>

      <div class="cs-eyebrow">CASE STUDY</div>
      <h1 class="cs-title">${project.title}</h1>
      <p class="cs-subtitle">${project.subtitle}</p>

      <div class="cs-card">
        <h2 class="cs-card-heading">At a glance</h2>
        <p class="cs-card-note">Plain summary for recruiters and visitors. Technical detail follows below.</p>

        <div class="cs-glance-item">
          <div class="cs-glance-label">What it is</div>
          <p class="cs-glance-text">${cs.whatItIs}</p>
        </div>

        <div class="cs-glance-item">
          <div class="cs-glance-label">What I owned</div>
          <p class="cs-glance-text">${cs.whatIOwned}</p>
        </div>

        <div class="cs-glance-item">
          <div class="cs-glance-label">Why it matters</div>
          <p class="cs-glance-text">${cs.whyItMatters}</p>
        </div>

        <div class="cs-glance-item">
          <div class="cs-glance-label">Implementation scope</div>
          <p class="cs-glance-text">${cs.scopeNote}</p>
        </div>
      </div>

      <div class="cs-banner-wrap">
        ${buildMockupHTML(project.mockup)}
      </div>

      <div class="cs-three-col">
        <div>
          <h3 class="cs-col-title">Problem</h3>
          <p class="cs-col-text">${cs.problem}</p>
        </div>
        <div>
          <h3 class="cs-col-title">Method</h3>
          <p class="cs-col-text">${cs.method}</p>
        </div>
        <div>
          <h3 class="cs-col-title">Result</h3>
          <p class="cs-col-text">${cs.result}</p>
        </div>
      </div>

      <div class="cs-block">
        <h2 class="cs-block-title">Architecture</h2>
        <p class="cs-block-sub">How the system and workflow are structured.</p>
        <div class="cs-arch-list">${archHtml}</div>
      </div>

      <div class="cs-block">
        <h2 class="cs-block-title">${cs.metricsHeading}</h2>
        <p class="cs-block-sub">${cs.metricsSub}</p>
        <div class="cs-table-wrap">
          <table class="cs-table">
            <thead><tr>${tableHeadersHtml}</tr></thead>
            <tbody>${tableRowsHtml}</tbody>
          </table>
        </div>
      </div>

      <div class="cs-block">
        <h2 class="cs-block-title">Stack</h2>
        <div class="project-tags" style="margin-top: 12px;">${tagsHtml}</div>
      </div>

      <div class="cs-card">
        <h2 class="cs-card-heading">Source code</h2>
        <p class="cs-card-note">Explore the full repository, notebooks, and documentation on GitHub.</p>
        <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary">
          <span>View Repository on GitHub</span>
          <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    `;

    portfolioView.classList.add("hidden");
    scrollRail.classList.add("hidden");
    caseStudyView.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "instant" });

    if (pushHash) {
      history.pushState({ caseStudy: projectId }, "", `#project/${projectId}`);
    }

    document.getElementById("cs-back-btn").addEventListener("click", () => {
      closeCaseStudy(true);
    });
  }

  function closeCaseStudy(scrollToProjects = true) {
    caseStudyView.classList.add("hidden");
    portfolioView.classList.remove("hidden");
    scrollRail.classList.remove("hidden");
    history.pushState({}, "", "#projects");
    if (scrollToProjects) {
      const el = document.getElementById("projects");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }

  window.addEventListener("popstate", () => {
    const hash = window.location.hash;
    if (hash.startsWith("#project/")) {
      const id = hash.replace("#project/", "");
      openCaseStudy(id, false);
    } else if (!caseStudyView.classList.contains("hidden")) {
      caseStudyView.classList.add("hidden");
      portfolioView.classList.remove("hidden");
      scrollRail.classList.remove("hidden");
    }
  });

  /* ---------------------------------------------------------
     Interactive Skill Logos Strip
     --------------------------------------------------------- */
  function renderSkillLogos() {
    skillsIconStrip.innerHTML = SKILL_LOGOS.map(
      (skill, idx) => `
        <button type="button" class="skill-logo-btn" data-skill-idx="${idx}" aria-label="${skill.name}" title="${skill.name}">
          ${skill.svg}
        </button>`
    ).join("");

    skillsIconStrip.addEventListener("mouseover", (e) => {
      const btn = e.target.closest(".skill-logo-btn");
      if (!btn) return;
      const skill = SKILL_LOGOS[Number(btn.getAttribute("data-skill-idx"))];
      if (!skill) return;
      skillsHoverHint.textContent = `${skill.name} — Used in: ${skill.relatedNames.join(", ")}`;
    });

    skillsIconStrip.addEventListener("mouseout", () => {
      skillsHoverHint.textContent = "Hover a skill to highlight related projects.";
    });

    skillsIconStrip.addEventListener("click", (e) => {
      const btn = e.target.closest(".skill-logo-btn");
      if (!btn) return;
      const skill = SKILL_LOGOS[Number(btn.getAttribute("data-skill-idx"))];
      if (!skill) return;

      currentFilter = skill.relatedFilter;
      isProjectsExpanded = false;
      filterBar.querySelectorAll(".filter-pill").forEach((pill) => {
        pill.classList.toggle(
          "active",
          pill.getAttribute("data-filter") === currentFilter
        );
      });
      renderProjects(currentFilter);
      const projectsSec = document.getElementById("projects");
      if (projectsSec) projectsSec.scrollIntoView({ behavior: "smooth" });
    });
  }

  /* ---------------------------------------------------------
     Navigation & Scroll Progress Sync
     --------------------------------------------------------- */
  function navigateToSection(sectionId) {
    if (!caseStudyView.classList.contains("hidden")) {
      caseStudyView.classList.add("hidden");
      portfolioView.classList.remove("hidden");
      scrollRail.classList.remove("hidden");
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      history.replaceState({}, "", `#${sectionId}`);
    }
  }

  document.querySelectorAll(".nav-pill").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const sec = link.getAttribute("data-section");
      navigateToSection(sec);
    });
  });

  document.querySelectorAll(".rail-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sec = btn.getAttribute("data-target");
      navigateToSection(sec);
    });
  });

  function updateScrollSpy() {
    if (window.scrollY > 360) {
      scrollTopBtn.classList.remove("hidden");
    } else {
      scrollTopBtn.classList.add("hidden");
    }

    if (!caseStudyView.classList.contains("hidden")) return;

    const sections = document.querySelectorAll("[data-observe]");
    let currentId = "home";
    const offset = window.innerHeight * 0.35;

    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= offset) {
        currentId = sec.id;
      }
    });

    document.querySelectorAll(".nav-pill").forEach((pill) => {
      pill.classList.toggle(
        "active",
        pill.getAttribute("data-section") === currentId
      );
    });

    document.querySelectorAll(".rail-item").forEach((item) => {
      item.classList.toggle(
        "active",
        item.getAttribute("data-target") === currentId
      );
    });
  }

  window.addEventListener("scroll", updateScrollSpy, { passive: true });
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------------------------------------------------------
     Command Palette Search Modal (Cmd+K / Ctrl+K)
     --------------------------------------------------------- */
  const COMMAND_ITEMS = [
    { group: "Navigation", title: "Home", sub: "Navigate to section", action: () => navigateToSection("home") },
    { group: "Navigation", title: "About", sub: "Navigate to section", action: () => navigateToSection("about") },
    { group: "Navigation", title: "Education", sub: "Navigate to section", action: () => navigateToSection("education") },
    { group: "Navigation", title: "Projects", sub: "Navigate to section", action: () => navigateToSection("projects") },
    { group: "Navigation", title: "Skills", sub: "Navigate to section", action: () => navigateToSection("skills") },
    { group: "Navigation", title: "Contact", sub: "Navigate to section", action: () => navigateToSection("contact") },
    ...PORTFOLIO_PROJECTS.map((p) => ({
      group: "Projects",
      title: p.title,
      sub: `Open case study · ${p.filters.join(", ")}`,
      action: () => openCaseStudy(p.id)
    })),
    { group: "Actions", title: "Toggle Dark / Light Theme", sub: "Switch color appearance", action: () => toggleTheme() },
    { group: "Actions", title: "Send Email", sub: EMAIL_ADDRESS, action: () => { window.location.href = `mailto:${EMAIL_ADDRESS}`; } },
    { group: "Actions", title: "Open LinkedIn", sub: "linkedin.com/in/tmubin", action: () => window.open(LINKEDIN_URL, "_blank", "noopener") },
    { group: "Actions", title: "Open GitHub", sub: "github.com/Mubin-0xC7DFC8C3C4", action: () => window.open(GITHUB_URL, "_blank", "noopener") },
    { group: "Actions", title: "Open Facebook", sub: "facebook.com/tahmidanwar.mobin", action: () => window.open(FACEBOOK_URL, "_blank", "noopener") }
  ];

  function renderCommandResults(query = "") {
    const q = query.trim().toLowerCase();
    filteredCommands = q
      ? COMMAND_ITEMS.filter(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            item.sub.toLowerCase().includes(q) ||
            item.group.toLowerCase().includes(q)
        )
      : COMMAND_ITEMS;

    activeCommandIndex = 0;
    commandCount.textContent = `${filteredCommands.length} result${filteredCommands.length === 1 ? "" : "s"}`;

    if (filteredCommands.length === 0) {
      commandResults.innerHTML = `<div class="command-group-label" style="padding: 18px 12px;">No matching sections or projects found.</div>`;
      return;
    }

    let lastGroup = "";
    commandResults.innerHTML = filteredCommands
      .map((item, idx) => {
        const groupHeader =
          item.group !== lastGroup
            ? `<div class="command-group-label">${item.group}</div>`
            : "";
        lastGroup = item.group;
        return `
          ${groupHeader}
          <button type="button" class="command-item ${idx === 0 ? "active" : ""}" data-cmd-idx="${idx}">
            <div class="command-item-left">
              <span aria-hidden="true">&rarr;</span>
              <div>
                <div class="command-item-title">${item.title}</div>
                <div class="command-item-sub">${item.sub}</div>
              </div>
            </div>
            <span class="command-enter-badge">Enter</span>
          </button>
        `;
      })
      .join("");
  }

  function openCommandModal() {
    commandModal.classList.remove("hidden");
    commandInput.value = "";
    renderCommandResults("");
    setTimeout(() => commandInput.focus(), 20);
  }

  function closeCommandModal() {
    commandModal.classList.add("hidden");
  }

  openSearchBtn.addEventListener("click", openCommandModal);
  closeSearchBtn.addEventListener("click", closeCommandModal);
  commandModal.addEventListener("click", (e) => {
    if (e.target === commandModal) closeCommandModal();
  });

  commandInput.addEventListener("input", () => {
    renderCommandResults(commandInput.value);
  });

  commandResults.addEventListener("click", (e) => {
    const btn = e.target.closest(".command-item");
    if (!btn) return;
    const idx = Number(btn.getAttribute("data-cmd-idx"));
    const item = filteredCommands[idx];
    if (item) {
      closeCommandModal();
      item.action();
    }
  });

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (commandModal.classList.contains("hidden")) {
        openCommandModal();
      } else {
        closeCommandModal();
      }
      return;
    }

    if (!commandModal.classList.contains("hidden")) {
      if (e.key === "Escape") {
        closeCommandModal();
      } else if (e.key === "ArrowDown" && filteredCommands.length > 0) {
        e.preventDefault();
        activeCommandIndex = (activeCommandIndex + 1) % filteredCommands.length;
        updateCommandSelection();
      } else if (e.key === "ArrowUp" && filteredCommands.length > 0) {
        e.preventDefault();
        activeCommandIndex =
          (activeCommandIndex - 1 + filteredCommands.length) %
          filteredCommands.length;
        updateCommandSelection();
      } else if (e.key === "Enter" && filteredCommands[activeCommandIndex]) {
        e.preventDefault();
        const chosen = filteredCommands[activeCommandIndex];
        closeCommandModal();
        chosen.action();
      }
    } else if (!chatModal.classList.contains("hidden") && e.key === "Escape") {
      chatModal.classList.add("hidden");
    }
  });

  function updateCommandSelection() {
    const items = commandResults.querySelectorAll(".command-item");
    items.forEach((el, idx) => {
      el.classList.toggle("active", idx === activeCommandIndex);
      if (idx === activeCommandIndex) {
        el.scrollIntoView({ block: "nearest" });
      }
    });
  }

  /* ---------------------------------------------------------
     Quick Chat / Email Modal & Share / Copy Buttons
     --------------------------------------------------------- */
  quickChatBtn.addEventListener("click", () => {
    chatModal.classList.remove("hidden");
  });

  closeChatBtn.addEventListener("click", () => {
    chatModal.classList.add("hidden");
  });

  chatModal.addEventListener("click", (e) => {
    if (e.target === chatModal) chatModal.classList.add("hidden");
  });

  quickMailForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(document.getElementById("mail-subject").value);
    const body = encodeURIComponent(document.getElementById("mail-body").value);
    chatModal.classList.add("hidden");
    window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`;
  });

  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      showToast("Email copied to clipboard!");
    } catch (err) {
      showToast(EMAIL_ADDRESS);
    }
  });

  copyLinkBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast("Portfolio link copied!");
    } catch (err) {
      showToast("Link ready to share!");
    }
  });

  shareBtn.addEventListener("click", async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Tahmid Anwar Mubin — Portfolio",
          text: "Data Scientist & ML/AI Portfolio of Tahmid Anwar Mubin",
          url: window.location.href
        });
        return;
      } catch (err) {}
    }
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast("Portfolio link copied to clipboard!");
    } catch (err) {
      showToast("Share: " + window.location.href);
    }
  });

  /* ---------------------------------------------------------
     Initial Boot
     --------------------------------------------------------- */
  renderProjects();
  renderSkillLogos();
  updateScrollSpy();

  if (window.location.hash.startsWith("#project/")) {
    const initialId = window.location.hash.replace("#project/", "");
    openCaseStudy(initialId, false);
  }
})();
