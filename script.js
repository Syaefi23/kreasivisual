(() => {
  "use strict";

  const servicesBtn = document.getElementById("services-menu-btn");
  const servicesMenu = document.getElementById("services-dropdown");
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");

  function setDropdown(open) {
    if (!servicesBtn || !servicesMenu) return;
    servicesBtn.setAttribute("aria-expanded", String(open));
    servicesMenu.hidden = !open;
  }

  function setMobileDrawer(open) {
    if (!mobileBtn || !mobileDrawer) return;
    mobileBtn.setAttribute("aria-expanded", String(open));
    mobileDrawer.hidden = !open;
  }

  if (servicesBtn && servicesMenu) {
    servicesBtn.addEventListener("click", () => {
      const next = servicesBtn.getAttribute("aria-expanded") !== "true";
      setDropdown(next);
    });

    document.addEventListener("click", (event) => {
      if (!servicesBtn.contains(event.target) && !servicesMenu.contains(event.target)) {
        setDropdown(false);
      }
    });
  }

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener("click", () => {
      const next = mobileBtn.getAttribute("aria-expanded") !== "true";
      setMobileDrawer(next);
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMobileDrawer(false));
    });
  }

  /* Service Explorer Tabs */
  const tabs = Array.from(document.querySelectorAll(".service-tab"));
  const panels = Array.from(document.querySelectorAll(".service-panel"));

  function activateService(key, focusTab = false) {
    tabs.forEach((tab) => {
      const active = tab.dataset.service === key;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active && focusTab) tab.focus();
    });
    panels.forEach((panel) => {
      panel.hidden = panel.id !== `panel-${key}`;
    });
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => activateService(tab.dataset.service));
    tab.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" || event.key === "ArrowRight") {
        event.preventDefault();
        activateService(tabs[(idx + 1) % tabs.length].dataset.service, true);
      } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
        event.preventDefault();
        activateService(tabs[(idx - 1 + tabs.length) % tabs.length].dataset.service, true);
      }
    });
  });

  document.querySelectorAll("[data-open-service]").forEach((link) => {
    link.addEventListener("click", () => {
      activateService(link.dataset.openService);
      setDropdown(false);
      setMobileDrawer(false);
    });
  });

  /* Pre-select service in consultation form */
  const serviceSelect = document.getElementById("service-select");
  document.querySelectorAll("[data-select-service]").forEach((cta) => {
    cta.addEventListener("click", () => {
      if (serviceSelect) {
        serviceSelect.value = cta.dataset.selectService;
      }
    });
  });

  /* FAQ Accordion */
  const faqTriggers = Array.from(document.querySelectorAll(".faq-trigger"));
  faqTriggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const panelId = btn.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
    });
  });

  /* Floating WhatsApp Panel */
  const waToggle = document.getElementById("wa-toggle");
  const waPanel = document.getElementById("wa-panel");
  const waClose = document.getElementById("wa-close");

  function setWaPanel(open, returnFocus = false) {
    if (!waToggle || !waPanel) return;
    waToggle.setAttribute("aria-expanded", String(open));
    waPanel.hidden = !open;
    if (!open && returnFocus) waToggle.focus();
  }

  if (waToggle && waPanel) {
    waToggle.addEventListener("click", () => {
      const next = waToggle.getAttribute("aria-expanded") !== "true";
      setWaPanel(next);
    });
  }

  if (waClose) {
    waClose.addEventListener("click", () => setWaPanel(false, true));
  }

  /* Global Escape handler for overlays */
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (servicesMenu && !servicesMenu.hidden) {
      setDropdown(false);
      servicesBtn?.focus();
    }
    if (mobileDrawer && !mobileDrawer.hidden) {
      setMobileDrawer(false);
      mobileBtn?.focus();
    }
    if (waPanel && !waPanel.hidden) {
      setWaPanel(false, true);
    }
  });

  /* Consultation Form with Empty / Loading / Error / Success states */
  const form = document.getElementById("consult-form");
  const formStatus = document.getElementById("form-status");
  const submitBtn = document.getElementById("submit-btn");
  const successBox = document.getElementById("consult-success");
  const briefPreview = document.getElementById("brief-preview");
  const waSendLink = document.getElementById("wa-send-link");
  const resetBtn = document.getElementById("form-reset");

  const fields = [
    { input: document.getElementById("client-name"), err: document.getElementById("err-name"), msg: "Mohon isi nama lengkap Anda." },
    { input: document.getElementById("business-name"), err: document.getElementById("err-business"), msg: "Mohon isi nama bisnis atau brand Anda." },
    { input: document.getElementById("client-goal"), err: document.getElementById("err-goal"), msg: "Mohon jelaskan singkat tantangan atau target bisnis Anda." },
  ];

  function clearErrors() {
    fields.forEach(({ input, err }) => {
      if (input) input.removeAttribute("aria-invalid");
      if (err) {
        err.textContent = "";
        err.hidden = true;
      }
    });
    if (formStatus) {
      formStatus.classList.remove("is-error");
      formStatus.setAttribute("role", "status");
    }
  }

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      clearErrors();

      let firstInvalid = null;
      fields.forEach(({ input, err, msg }) => {
        if (!input || input.value.trim()) return;
        input.setAttribute("aria-invalid", "true");
        if (err) {
          err.textContent = msg;
          err.hidden = false;
        }
        if (!firstInvalid) firstInvalid = input;
      });

      if (firstInvalid) {
        if (formStatus) {
          formStatus.textContent = "Lengkapi kolom bertanda wajib sebelum menyiapkan ringkasan konsultasi.";
          formStatus.classList.add("is-error");
          formStatus.setAttribute("role", "alert");
        }
        firstInvalid.focus();
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.setAttribute("aria-busy", "true");
        submitBtn.textContent = "Menyiapkan ringkasan konsultasi...";
      }
      if (formStatus) {
        formStatus.textContent = "Sedang menyusun ringkasan brief Anda...";
      }

      const name = fields[0].input.value.trim();
      const business = fields[1].input.value.trim();
      const service = serviceSelect ? serviceSelect.value : "Jasa Branding Bogor";
      const goal = fields[2].input.value.trim();

      const summary = [
        `Halo Kreasi Visual, saya ingin konsultasi:`,
        `- Nama: ${name}`,
        `- Bisnis / Brand: ${business}`,
        `- Layanan Utama: ${service}`,
        `- Tantangan / Target: ${goal}`,
      ].join("\n");

      window.setTimeout(() => {
        if (briefPreview) briefPreview.textContent = summary;
        if (waSendLink) {
          waSendLink.href = `https://wa.me/6289507063415?text=${encodeURIComponent(summary)}`;
        }
        form.hidden = true;
        if (formStatus) formStatus.hidden = true;
        if (successBox) successBox.hidden = false;
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.removeAttribute("aria-busy");
          submitBtn.textContent = "Siapkan Ringkasan Konsultasi";
        }
      }, 350);
    });
  }

  if (resetBtn && form && successBox) {
    resetBtn.addEventListener("click", () => {
      form.reset();
      clearErrors();
      successBox.hidden = true;
      form.hidden = false;
      if (formStatus) {
        formStatus.hidden = false;
        formStatus.textContent = "Isi ringkasan singkat di bawah ini untuk membuat draf konsultasi sebelum terhubung ke WhatsApp tim Kreasi Visual.";
      }
      fields[0].input?.focus();
    });
  }
})();
