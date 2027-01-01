/**
 * MS Arch Studio — Interactive Application Logic
 * Handles TR/EN bilingual switching, portfolio filtering, AutoCAD plugin store,
 * Student/Studio license pricing toggle, CAD coordinate tracker, modals & contact form.
 */

(function () {
  const state = {
    lang: localStorage.getItem("ms_arch_lang") || "tr",
    projectFilter: "all",
    pluginFilter: "all",
    licenseTier: "student" // 'student' | 'studio'
  };

  const t = (path) => {
    const parts = path.split(".");
    let node = window.MS_TRANSLATIONS[state.lang];
    for (const part of parts) {
      if (node && Object.prototype.hasOwnProperty.call(node, part)) {
        node = node[part];
      } else {
        return path;
      }
    }
    return node;
  };

  /* --------------------------------------------------------------------------
     CAD SCHEMATIC SVG GENERATOR FOR PLUGIN CARDS
     -------------------------------------------------------------------------- */
  function getPluginSchematicSVG(type) {
    if (type === "layers") {
      return `
        <svg viewBox="0 0 320 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g stroke="#38BDF8" stroke-opacity="0.7" stroke-width="1.2">
            <polygon points="160,16 250,36 160,56 70,36" fill="rgba(56,189,248,0.08)"/>
            <polygon points="160,34 250,54 160,74 70,54" stroke="#F59E0B" fill="rgba(245,158,11,0.06)"/>
            <polygon points="160,52 250,72 160,92 70,72" stroke="#94A3B8" fill="rgba(148,163,184,0.05)"/>
          </g>
          <text x="20" y="34" fill="#38BDF8" font-family="JetBrains Mono" font-size="8">A-WALL-FULL</text>
          <text x="20" y="56" fill="#F59E0B" font-family="JetBrains Mono" font-size="8">A-DOOR-GLAZ</text>
          <text x="20" y="78" fill="#94A3B8" font-family="JetBrains Mono" font-size="8">A-ANNO-DIMS</text>
        </svg>`;
    }
    if (type === "area") {
      return `
        <svg viewBox="0 0 320 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="28" y="16" width="112" height="68" stroke="#38BDF8" stroke-width="1.3" fill="rgba(56,189,248,0.08)"/>
          <rect x="140" y="16" width="76" height="68" stroke="#F59E0B" stroke-width="1.3" fill="rgba(245,158,11,0.06)"/>
          <rect x="228" y="20" width="68" height="60" stroke="#94A3B8" stroke-dasharray="3 3" stroke-width="1"/>
          <line x1="228" y1="36" x2="296" y2="36" stroke="#94A3B8" stroke-width="1"/>
          <line x1="228" y1="54" x2="296" y2="54" stroke="#94A3B8" stroke-width="0.8"/>
          <text x="52" y="54" fill="#38BDF8" font-family="JetBrains Mono" font-size="10">42.80 m²</text>
          <text x="155" y="54" fill="#F59E0B" font-family="JetBrains Mono" font-size="10">18.45 m²</text>
          <text x="241" y="31" fill="#E2E8F0" font-family="JetBrains Mono" font-size="8">XLSX LIVE</text>
          <text x="236" y="49" fill="#38BDF8" font-family="JetBrains Mono" font-size="7.5">Σ 61.25 m²</text>
        </svg>`;
    }
    if (type === "sheets") {
      return `
        <svg viewBox="0 0 320 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="26" y="18" width="74" height="64" stroke="#38BDF8" stroke-width="1.2" fill="rgba(56,189,248,0.06)"/>
          <rect x="118" y="18" width="74" height="64" stroke="#38BDF8" stroke-width="1.2" fill="rgba(56,189,248,0.06)"/>
          <rect x="210" y="18" width="74" height="64" stroke="#F59E0B" stroke-width="1.2" fill="rgba(245,158,11,0.08)"/>
          <rect x="74" y="66" width="22" height="12" stroke="#38BDF8" stroke-width="0.9"/>
          <rect x="166" y="66" width="22" height="12" stroke="#38BDF8" stroke-width="0.9"/>
          <rect x="258" y="66" width="22" height="12" stroke="#F59E0B" stroke-width="0.9"/>
          <text x="36" y="36" fill="#E2E8F0" font-family="JetBrains Mono" font-size="8">A-101.PDF</text>
          <text x="128" y="36" fill="#E2E8F0" font-family="JetBrains Mono" font-size="8">A-102.PDF</text>
          <text x="220" y="36" fill="#F59E0B" font-family="JetBrains Mono" font-size="8">A-103.PDF</text>
        </svg>`;
    }
    return `
      <svg viewBox="0 0 320 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <line x1="40" y1="26" x2="280" y2="26" stroke="#4ADE80" stroke-dasharray="6 4" stroke-width="1.1"/>
        <line x1="40" y1="74" x2="280" y2="74" stroke="#4ADE80" stroke-dasharray="6 4" stroke-width="1.1"/>
        <line x1="90" y1="12" x2="90" y2="88" stroke="#38BDF8" stroke-dasharray="6 4" stroke-width="1.1"/>
        <line x1="220" y1="12" x2="220" y2="88" stroke="#38BDF8" stroke-dasharray="6 4" stroke-width="1.1"/>
        <circle cx="90" cy="14" r="8" stroke="#38BDF8" fill="#0A0C11"/>
        <circle cx="220" cy="14" r="8" stroke="#38BDF8" fill="#0A0C11"/>
        <text x="87" y="17" fill="#38BDF8" font-family="JetBrains Mono" font-size="8">1</text>
        <text x="217" y="17" fill="#38BDF8" font-family="JetBrains Mono" font-size="8">2</text>
        <polygon points="155,44 163,56 147,56" stroke="#F59E0B" fill="rgba(245,158,11,0.2)"/>
        <text x="169" y="54" fill="#F59E0B" font-family="JetBrains Mono" font-size="9">+3.40</text>
      </svg>`;
  }

  /* --------------------------------------------------------------------------
     TRANSLATE STATIC DOM & DYNAMIC SECTIONS
     -------------------------------------------------------------------------- */
  function applyTranslations() {
    document.documentElement.lang = state.lang;
    document.title = t("pageTitle");
    const modalCloseBtn = document.getElementById("modalClose");
    if (modalCloseBtn) {
      modalCloseBtn.setAttribute("aria-label", state.lang === "tr" ? "Kapat" : "Close");
    }

    // Static text elements
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = t(el.dataset.i18n);
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    // Update language switcher buttons
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === state.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    // Audience bullet lists
    renderSimpleList("studentPointsList", t("audience.studentPoints"));
    renderSimpleList("firmPointsList", t("audience.firmPoints"));

    // Services, Steps, FAQ
    renderServices();
    renderDeliverySteps();
    renderFaq();

    // Contact section dynamic fields
    const cfg = window.MS_SITE_CONFIG;
    document.getElementById("contactEmailLink").textContent = cfg.email;
    document.getElementById("contactEmailLink").href = `mailto:${cfg.email}`;
    document.getElementById("contactLocationVal").textContent = cfg.location[state.lang];
    document.getElementById("socInstagram").href = cfg.socials.instagram;
    document.getElementById("socLinkedin").href = cfg.socials.linkedin;
    document.getElementById("socYoutube").href = cfg.socials.youtube;
    document.getElementById("socAutodesk").href = cfg.socials.autodesk;

    // Form placeholders & select options
    document.getElementById("fName").placeholder = t("contact.form.namePh");
    document.getElementById("fEmail").placeholder = t("contact.form.emailPh");
    document.getElementById("fMessage").placeholder = t("contact.form.messagePh");
    const topicSelect = document.getElementById("fTopic");
    const prevIdx = topicSelect.selectedIndex >= 0 ? topicSelect.selectedIndex : 0;
    topicSelect.innerHTML = t("contact.form.topics")
      .map((topic) => `<option value="${escapeHtml(topic)}">${escapeHtml(topic)}</option>`)
      .join("");
    topicSelect.selectedIndex = Math.min(prevIdx, topicSelect.options.length - 1);

    // Re-render cards
    renderProjects();
    renderPlugins();
  }

  function renderSimpleList(id, items) {
    const el = document.getElementById(id);
    if (!el || !Array.isArray(items)) return;
    el.innerHTML = items.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  }

  function renderServices() {
    const container = document.getElementById("servicesGrid");
    const services = t("studio.services");
    container.innerHTML = services
      .map(
        (s) => `
        <article class="service-card">
          <span class="service-num mono">${escapeHtml(s.num)}</span>
          <h3>${escapeHtml(s.title)}</h3>
          <p>${escapeHtml(s.desc)}</p>
        </article>`
      )
      .join("");
  }

  function renderDeliverySteps() {
    const container = document.getElementById("deliverySteps");
    const steps = t("studio.steps");
    container.innerHTML = steps
      .map(
        (s) => `
        <div class="step-card">
          <span class="step-badge mono">STEP ${escapeHtml(s.step)}</span>
          <h4>${escapeHtml(s.title)}</h4>
          <p>${escapeHtml(s.desc)}</p>
        </div>`
      )
      .join("");
  }

  function renderFaq() {
    const container = document.getElementById("faqList");
    const faqs = t("studio.faqs");
    container.innerHTML = faqs
      .map(
        (item, idx) => `
        <div class="faq-item ${idx === 0 ? "is-open" : ""}">
          <button type="button" class="faq-q" aria-expanded="${idx === 0 ? "true" : "false"}">
            <span>${escapeHtml(item.q)}</span>
            <span class="faq-icon">+</span>
          </button>
          <div class="faq-a">${escapeHtml(item.a)}</div>
        </div>`
      )
      .join("");

    container.querySelectorAll(".faq-q").forEach((btn) => {
      btn.addEventListener("click", () => {
        const parent = btn.closest(".faq-item");
        const isOpen = parent.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });
  }

  /* --------------------------------------------------------------------------
     PORTFOLIO GRID RENDERER
     -------------------------------------------------------------------------- */
  function renderProjects() {
    const grid = document.getElementById("projectsGrid");
    const filtered = window.MS_PROJECTS.filter(
      (p) => state.projectFilter === "all" || p.category === state.projectFilter
    );

    grid.innerHTML = filtered
      .map(
        (p) => `
        <article class="project-card" data-project-id="${p.id}" tabindex="0" role="button">
          <div class="project-thumb">
            <img src="${p.image}" alt="${escapeHtml(p.title[state.lang])}" loading="lazy" />
            <span class="project-code-badge mono">${p.code} · ${p.year}</span>
          </div>
          <div class="project-body">
            <div class="project-meta mono">
              <span>${escapeHtml(p.categoryLabel[state.lang])}</span>
              <span>${escapeHtml(p.area)}</span>
            </div>
            <h3>${escapeHtml(p.title[state.lang])}</h3>
            <p>${escapeHtml(p.summary[state.lang])}</p>
            <div class="project-footer">
              <span class="project-location mono">${escapeHtml(p.location[state.lang])}</span>
              <span class="project-cta">${escapeHtml(t("projects.viewDetail"))} →</span>
            </div>
          </div>
        </article>`
      )
      .join("");

    grid.querySelectorAll(".project-card").forEach((card) => {
      const open = () => openProjectModal(card.dataset.projectId);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     AUTOCAD PLUGINS STORE RENDERER
     -------------------------------------------------------------------------- */
  function getPluginPriceDisplay(plugin) {
    if (plugin.isFree) {
      return {
        price: t("plugins.freeLabel"),
        sub: state.licenseTier === "student" ? t("plugins.perLicenseStudent") : t("plugins.perLicenseStudio")
      };
    }
    const tierPricing = plugin.pricing[state.licenseTier];
    const price = state.lang === "tr" ? tierPricing.try : tierPricing.usd;
    const sub = state.licenseTier === "student" ? t("plugins.perLicenseStudent") : t("plugins.perLicenseStudio");
    return { price, sub };
  }

  function renderPlugins() {
    const grid = document.getElementById("pluginsGrid");
    const filtered = window.MS_PLUGINS.filter((pl) => {
      if (state.pluginFilter === "all") return true;
      if (state.pluginFilter === "free") return pl.isFree;
      return pl.category === state.pluginFilter;
    });

    grid.innerHTML = filtered
      .map((pl) => {
        const { price, sub } = getPluginPriceDisplay(pl);
        return `
        <article class="plugin-card" data-plugin-id="${pl.id}">
          <div class="plugin-schematic">
            <span class="plugin-code-tag mono">${pl.code}</span>
            <span class="plugin-badge mono ${pl.isFree ? "is-free" : ""}">${escapeHtml(pl.badge[state.lang])}</span>
            ${getPluginSchematicSVG(pl.schematic)}
          </div>
          <div class="plugin-body">
            <div class="plugin-title-row">
              <h3>${escapeHtml(pl.name)}</h3>
              <span class="plugin-version mono">${pl.version}</span>
            </div>
            <p class="plugin-tagline">${escapeHtml(pl.tagline[state.lang])}</p>

            <div class="plugin-commands">
              ${pl.commands.map((c) => `<span class="cmd-chip">${escapeHtml(c)}</span>`).join("")}
            </div>

            <div class="plugin-compat mono">
              ${escapeHtml(t("plugins.compatLabel"))} ${escapeHtml(pl.compat)} · ${escapeHtml(pl.format)}
            </div>

            <div class="plugin-footer">
              <div class="plugin-price-block">
                <span class="plugin-price ${pl.isFree ? "is-free" : ""}">${escapeHtml(price)}</span>
                <span class="plugin-price-sub mono">${escapeHtml(sub)}</span>
              </div>
              <div class="plugin-actions">
                <button type="button" class="btn btn-ghost-dark btn-sm js-plugin-detail" data-id="${pl.id}">
                  ${escapeHtml(t("plugins.btnDetail"))}
                </button>
                <button type="button" class="btn btn-cyan btn-sm js-plugin-buy" data-id="${pl.id}">
                  ${escapeHtml(pl.isFree ? t("plugins.btnDownload") : t("plugins.btnBuy"))}
                </button>
              </div>
            </div>
          </div>
        </article>`;
      })
      .join("");

    grid.querySelectorAll(".js-plugin-detail").forEach((btn) => {
      btn.addEventListener("click", () => openPluginModal(btn.dataset.id));
    });

    grid.querySelectorAll(".js-plugin-buy").forEach((btn) => {
      btn.addEventListener("click", () => handlePluginBuy(btn.dataset.id));
    });
  }

  /* --------------------------------------------------------------------------
     MODALS (PROJECT & PLUGIN DETAILS)
     -------------------------------------------------------------------------- */
  const modal = document.getElementById("detailModal");
  const modalDialog = modal.querySelector(".modal-dialog");
  const modalBody = document.getElementById("modalBody");

  function openProjectModal(projectId) {
    const p = window.MS_PROJECTS.find((item) => item.id === projectId);
    if (!p) return;

    modalDialog.classList.remove("is-dark");
    modalBody.innerHTML = `
      <span class="eyebrow mono">${p.code} · ${escapeHtml(p.categoryLabel[state.lang])}</span>
      <h2 class="section-title" style="margin-bottom:16px">${escapeHtml(p.title[state.lang])}</h2>
      <img src="${p.image}" alt="${escapeHtml(p.title[state.lang])}" class="modal-hero-img" />
      <div class="modal-specs-grid">
        <div class="spec-cell">
          <span class="mono">${escapeHtml(t("modal.year"))}</span>
          <strong>${escapeHtml(p.year)}</strong>
        </div>
        <div class="spec-cell">
          <span class="mono">${escapeHtml(t("modal.location"))}</span>
          <strong>${escapeHtml(p.location[state.lang])}</strong>
        </div>
        <div class="spec-cell">
          <span class="mono">${escapeHtml(t("modal.area"))}</span>
          <strong>${escapeHtml(p.area)}</strong>
        </div>
        <div class="spec-cell">
          <span class="mono">${escapeHtml(t("modal.role"))}</span>
          <strong>${escapeHtml(p.role[state.lang])}</strong>
        </div>
      </div>
      <p style="color:var(--ink-secondary);margin:0 0 18px;">${escapeHtml(p.description[state.lang])}</p>
      <div class="mono" style="font-size:0.75rem;color:var(--ink-muted);text-transform:uppercase;">${escapeHtml(t("modal.tools"))}</div>
      <div class="modal-tags">
        ${p.tools.map((tool) => `<span class="modal-tag">${escapeHtml(tool)}</span>`).join("")}
      </div>
    `;
    showModal();
  }

  function openPluginModal(pluginId) {
    const pl = window.MS_PLUGINS.find((item) => item.id === pluginId);
    if (!pl) return;

    const { price, sub } = getPluginPriceDisplay(pl);
    modalDialog.classList.add("is-dark");
    modalBody.innerHTML = `
      <span class="eyebrow eyebrow-cyan mono">${pl.code} · ${escapeHtml(pl.badge[state.lang])}</span>
      <h2 class="section-title" style="margin-bottom:8px">${escapeHtml(pl.name)}</h2>
      <p style="color:var(--cad-muted);margin:0 0 18px;">${escapeHtml(pl.description[state.lang])}</p>

      <div class="modal-specs-grid">
        <div class="spec-cell">
          <span class="mono">${escapeHtml(t("modal.version"))}</span>
          <strong class="mono">${escapeHtml(pl.version)}</strong>
        </div>
        <div class="spec-cell">
          <span class="mono">${escapeHtml(t("modal.compat"))}</span>
          <strong>${escapeHtml(pl.compat)}</strong>
        </div>
        <div class="spec-cell">
          <span class="mono">${escapeHtml(t("modal.format"))}</span>
          <strong class="mono">${escapeHtml(pl.format)}</strong>
        </div>
        <div class="spec-cell">
          <span class="mono">${escapeHtml(t("plugins.licenseLabel"))}</span>
          <strong>${escapeHtml(state.licenseTier === "student" ? t("plugins.licenseStudent") : t("plugins.licenseStudio"))}</strong>
        </div>
      </div>

      <h4 style="font-family:var(--font-display);margin:0 0 10px;">${escapeHtml(t("modal.features"))}</h4>
      <ul class="check-list" style="margin-bottom:20px;">
        ${pl.features[state.lang].map((f) => `<li style="color:#d6dce6">${escapeHtml(f)}</li>`).join("")}
      </ul>

      <div class="mono" style="font-size:0.74rem;color:var(--cad-muted);text-transform:uppercase;">${escapeHtml(t("modal.commands"))}</div>
      <div class="modal-tags">
        ${pl.commands.map((c) => `<span class="modal-tag">${escapeHtml(c)}</span>`).join("")}
      </div>

      <div class="modal-buy-bar">
        <div class="plugin-price-block">
          <span class="plugin-price ${pl.isFree ? "is-free" : ""}">${escapeHtml(price)}</span>
          <span class="plugin-price-sub mono">${escapeHtml(sub)}</span>
        </div>
        <button type="button" class="btn btn-cyan btn-lg" id="modalBuyBtn">
          ${escapeHtml(pl.isFree ? t("modal.downloadAction") : t("modal.buyAction"))} →
        </button>
      </div>
    `;

    document.getElementById("modalBuyBtn").addEventListener("click", () => handlePluginBuy(pl.id));
    showModal();
  }

  function handlePluginBuy(pluginId) {
    const pl = window.MS_PLUGINS.find((item) => item.id === pluginId);
    if (!pl) return;
    const url = pl.pricing[state.licenseTier]?.buyUrl;
    if (url) {
      window.open(url, "_blank", "noopener");
    } else {
      showToast(`${pl.name} — ${t("modal.demoBuyNotice")}`);
    }
  }

  function showModal() {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 5200);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* --------------------------------------------------------------------------
     EVENT LISTENERS & INITIALIZATION
     -------------------------------------------------------------------------- */
  function bindEvents() {
    // TR / EN Language Switch Buttons (header + footer)
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.dataset.lang;
        if (nextLang !== state.lang) {
          state.lang = nextLang;
          localStorage.setItem("ms_arch_lang", state.lang);
          applyTranslations();
        }
      });
    });

    // Mobile nav toggle
    const mobileToggle = document.getElementById("mobileToggle");
    const mainNav = document.getElementById("mainNav");
    mobileToggle.addEventListener("click", () => {
      const open = mainNav.classList.toggle("is-open");
      mobileToggle.setAttribute("aria-expanded", String(open));
    });
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("is-open");
        mobileToggle.setAttribute("aria-expanded", "false");
      });
    });

    // Project Filters
    document.getElementById("projectFilters").addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      state.projectFilter = btn.dataset.filter;
      document.querySelectorAll("#projectFilters .filter-btn").forEach((b) =>
        b.classList.toggle("is-active", b === btn)
      );
      renderProjects();
    });

    // Plugin Category Filters
    document.getElementById("pluginFilters").addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      state.pluginFilter = btn.dataset.filter;
      document.querySelectorAll("#pluginFilters .filter-btn").forEach((b) =>
        b.classList.toggle("is-active", b === btn)
      );
      renderPlugins();
    });

    // License Tier Switcher (Student vs Studio)
    const setLicenseTier = (tier) => {
      state.licenseTier = tier;
      document.querySelectorAll(".license-btn").forEach((b) =>
        b.classList.toggle("is-active", b.dataset.license === tier)
      );
      renderPlugins();
    };

    document.querySelectorAll(".license-btn").forEach((btn) => {
      btn.addEventListener("click", () => setLicenseTier(btn.dataset.license));
    });

    // Audience jump buttons automatically select matching license tier
    document.getElementById("jumpStudentPlugins").addEventListener("click", () => setLicenseTier("student"));
    document.getElementById("jumpFirmPlugins").addEventListener("click", () => setLicenseTier("studio"));

    // Live CAD Coordinate Readout inside Dark CAD Store Section
    const cadSection = document.getElementById("plugins");
    const cadCoords = document.getElementById("cadCoords");
    cadSection.addEventListener("mousemove", (e) => {
      const rect = cadSection.getBoundingClientRect();
      const x = ((e.clientX - rect.left) * 1.25).toFixed(2).padStart(7, "0");
      const y = ((rect.height - (e.clientY - rect.top)) * 1.25).toFixed(2).padStart(7, "0");
      cadCoords.textContent = `X: ${x}   Y: ${y}   Z: 0.00`;
    });

    // Modal close handlers
    document.getElementById("modalClose").addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });

    // Contact Form Handler
    const form = document.getElementById("contactForm");
    const feedback = document.getElementById("formFeedback");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const endpoint = window.MS_SITE_CONFIG.contactFormEndpoint;
      if (endpoint) {
        try {
          const res = await fetch(endpoint, {
            method: "POST",
            body: new FormData(form),
            headers: { Accept: "application/json" }
          });
          if (res.ok) {
            feedback.textContent = t("contact.form.demoSuccess").split("(")[0].trim();
            form.reset();
            return;
          }
        } catch (err) {
          console.error(err);
        }
      }
      feedback.textContent = t("contact.form.demoSuccess");
      form.reset();
    });

    document.getElementById("yearSpan").textContent = new Date().getFullYear();
  }

  bindEvents();
  applyTranslations();
})();
