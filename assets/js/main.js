(function () {
  "use strict";

  var CONFIG = window.PORTFOLIO_CONFIG;
  var CONTENT = window.PORTFOLIO_CONTENT;

  var state = {
    lang: getInitialLang(),
    theme: document.documentElement.getAttribute("data-theme") || "dark",
    activeFilter: "all"
  };

  function getInitialLang() {
    try {
      var saved = localStorage.getItem("mr_lang");
      if (saved === "pt" || saved === "en") return saved;
    } catch (e) {}
    return "pt";
  }

  function setElText(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function setupProfilePhoto() {
    var img = document.getElementById("profile-photo");
    var wrap = document.getElementById("avatar-wrap");
    if (!img || !wrap) return;

    img.src = CONFIG.profilePhoto;
    img.addEventListener("error", function () {
      wrap.classList.add("no-photo");
    });
    img.addEventListener("load", function () {
      wrap.classList.remove("no-photo");
    });
  }

  function renderNavAndMeta(t) {
    document.title = t.meta.title;
    document.documentElement.lang = state.lang === "pt" ? "pt-BR" : "en";
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t.meta.description);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var path = el.getAttribute("data-i18n").split(".");
      var val = t;
      for (var i = 0; i < path.length; i++) {
        val = val && val[path[i]];
      }
      if (typeof val === "string") el.textContent = val;
    });

    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.textContent = t.controls.langLabel;
      langBtn.setAttribute("aria-label", t.controls.langAria);
    }

    updateThemeButtonAria(t);

    var menuBtn = document.getElementById("mobile-menu-toggle");
    if (menuBtn) menuBtn.setAttribute("aria-label", t.controls.menuAria);
  }

  function updateThemeButtonAria(t) {
    var themeBtn = document.getElementById("theme-toggle");
    if (!themeBtn) return;
    var label = state.theme === "dark" ? t.controls.themeToLight : t.controls.themeToDark;
    themeBtn.setAttribute("aria-label", label);
    themeBtn.setAttribute("title", label);
  }

  function renderHero(t) {
    setElText("hero-status", t.hero.status);
    setElText("hero-role", t.hero.role);
    setElText("hero-name", t.hero.name);
    setElText("hero-headline", t.hero.headline);
    setElText("hero-summary", t.hero.summary);
    setElText("cta-projects", t.hero.ctaProjects);
    setElText("cta-contact", t.hero.ctaContact);
    setElText("hero-location", t.hero.location);
    setElText("terminal-title", t.hero.terminalTitle);

    var cvBtn = document.getElementById("cta-cv");
    if (cvBtn) {
      if (CONFIG.enableCvDownload && CONFIG.cvFiles[state.lang]) {
        cvBtn.textContent = t.hero.ctaCv;
        cvBtn.href = CONFIG.cvFiles[state.lang];
        cvBtn.classList.remove("hidden");
      } else {
        cvBtn.classList.add("hidden");
      }
    }

    var termLines = document.getElementById("terminal-lines");
    if (termLines) {
      termLines.innerHTML = t.hero.terminalLines
        .map(function (line) {
          return (
            '<div class="term-row">' +
            '<span class="term-key">' + escapeHtml(line.key) + ":</span>" +
            '<span class="term-val">' + escapeHtml(line.val) + "</span>" +
            "</div>"
          );
        })
        .join("");
    }
  }

  function renderMetrics(t) {
    var grid = document.getElementById("metrics-grid");
    if (!grid) return;
    grid.innerHTML = t.metrics
      .map(function (m) {
        return (
          '<article class="metric-card">' +
          '<p class="metric-value">' + escapeHtml(m.value) + "</p>" +
          '<p class="metric-label">' + escapeHtml(m.label) + "</p>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderProjectFilters(t) {
    var bar = document.getElementById("project-filters");
    if (!bar) return;
    bar.innerHTML = t.projects.filters
      .map(function (f) {
        var isActive = f.id === state.activeFilter;
        return (
          '<button type="button" role="tab" aria-selected="' +
          isActive +
          '" class="filter-btn' +
          (isActive ? " active" : "") +
          '" data-filter="' +
          escapeHtml(f.id) +
          '">' +
          escapeHtml(f.label) +
          "</button>"
        );
      })
      .join("");

    bar.querySelectorAll(".filter-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.activeFilter = btn.getAttribute("data-filter");
        renderProjectFilters(CONTENT[state.lang]);
        renderProjectsList(CONTENT[state.lang]);
      });
    });
  }

  function renderProjectsList(t) {
    var grid = document.getElementById("projects-grid");
    if (!grid) return;

    var items = t.projects.items.filter(function (item) {
      return state.activeFilter === "all" || item.category.indexOf(state.activeFilter) !== -1;
    });

    var labels = t.projects.labels;

    grid.innerHTML = items
      .map(function (p) {
        var tagsHtml = p.tags
          .map(function (tag) {
            return '<span class="tag">' + escapeHtml(tag) + "</span>";
          })
          .join("");

        return (
          '<article class="project-card">' +
          '<div class="project-top">' +
          '<span class="project-num">CASE ' + escapeHtml(p.id) + "</span>" +
          '<span class="project-codename">' + escapeHtml(p.codeName) + "</span>" +
          "</div>" +
          '<h3 class="project-title">' + escapeHtml(p.title) + "</h3>" +
          '<div class="project-details">' +
          "<p><strong>" + escapeHtml(labels.problem) + ":</strong> " + escapeHtml(p.problem) + "</p>" +
          "<p><strong>" + escapeHtml(labels.solution) + ":</strong> " + escapeHtml(p.solution) + "</p>" +
          "<p><strong>" + escapeHtml(labels.impact) + ":</strong> " + escapeHtml(p.impact) + "</p>" +
          "</div>" +
          '<div class="tag-list">' + tagsHtml + "</div>" +
          '<a class="project-link" href="' +
          escapeHtml(p.url) +
          '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(labels.viewGithub) +
          " ↗</a>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderProjects(t) {
    setElText("projects-eyebrow", t.projects.eyebrow);
    setElText("projects-title", t.projects.title);
    setElText("projects-subtitle", t.projects.subtitle);
    setElText("projects-ip-note", t.projects.ipNote);
    renderProjectFilters(t);
    renderProjectsList(t);
  }

  function renderStack(t) {
    setElText("stack-eyebrow", t.stack.eyebrow);
    setElText("stack-title", t.stack.title);
    setElText("stack-subtitle", t.stack.subtitle);

    var grid = document.getElementById("stack-grid");
    if (!grid) return;

    grid.innerHTML = t.stack.groups
      .map(function (g) {
        var listHtml = g.items
          .map(function (item) {
            return "<li>" + escapeHtml(item) + "</li>";
          })
          .join("");
        return (
          '<article class="stack-card">' +
          '<div class="stack-head">' +
          '<h3 class="stack-title">' + escapeHtml(g.title) + "</h3>" +
          '<span class="stack-badge">' + escapeHtml(g.badge) + "</span>" +
          "</div>" +
          '<ul class="stack-list">' + listHtml + "</ul>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderExperience(t) {
    setElText("exp-eyebrow", t.experience.eyebrow);
    setElText("exp-title", t.experience.title);
    setElText("exp-subtitle", t.experience.subtitle);

    var wrap = document.getElementById("experience-timeline");
    if (!wrap) return;

    wrap.innerHTML = t.experience.timeline
      .map(function (item) {
        var bullets = item.highlights
          .map(function (h) {
            return "<li>" + escapeHtml(h) + "</li>";
          })
          .join("");
        return (
          '<article class="timeline-item">' +
          '<p class="timeline-period">' + escapeHtml(item.period) + "</p>" +
          '<h3 class="timeline-role">' + escapeHtml(item.role) + "</h3>" +
          '<p class="timeline-company">' + escapeHtml(item.company) + "</p>" +
          '<ul class="timeline-highlights">' + bullets + "</ul>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderCertifications(t) {
    setElText("certs-eyebrow", t.certifications.eyebrow);
    setElText("certs-title", t.certifications.title);
    setElText("certs-completed-title", t.certifications.completedTitle);
    setElText("certs-inprogress-title", t.certifications.inProgressTitle);

    var doneList = document.getElementById("certs-completed-list");
    if (doneList) {
      doneList.innerHTML = t.certifications.completed
        .map(function (c) {
          return "<li>" + escapeHtml(c) + "</li>";
        })
        .join("");
    }

    var progList = document.getElementById("certs-inprogress-list");
    if (progList) {
      progList.innerHTML = t.certifications.inProgress
        .map(function (c) {
          return "<li>" + escapeHtml(c) + "</li>";
        })
        .join("");
    }
  }

  function renderContactAndFooter(t) {
    setElText("contact-eyebrow", t.contact.eyebrow);
    setElText("contact-title", t.contact.title);
    setElText("contact-subtitle", t.contact.subtitle);
    setElText("copy-email-label", t.contact.copyEmail);
    setElText("contact-linkedin", t.contact.openLinkedin);
    setElText("contact-github", t.contact.openGithub);
    setElText("contact-email-display", CONFIG.email);
    setElText("footer-rights", t.footer.rights);
    setElText("footer-built", t.footer.built);
  }

  function renderAll() {
    var t = CONTENT[state.lang];
    renderNavAndMeta(t);
    renderHero(t);
    renderMetrics(t);
    renderProjects(t);
    renderStack(t);
    renderExperience(t);
    renderCertifications(t);
    renderContactAndFooter(t);
  }

  function bindEvents() {
    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        state.lang = state.lang === "pt" ? "en" : "pt";
        try {
          localStorage.setItem("mr_lang", state.lang);
        } catch (e) {}
        renderAll();
      });
    }

    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        state.theme = state.theme === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", state.theme);
        try {
          localStorage.setItem("mr_theme", state.theme);
        } catch (e) {}
        updateThemeButtonAria(CONTENT[state.lang]);
      });
    }

    var menuBtn = document.getElementById("mobile-menu-toggle");
    var nav = document.getElementById("main-nav");
    if (menuBtn && nav) {
      menuBtn.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });

      nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          nav.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    var copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var t = CONTENT[state.lang];
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(CONFIG.email).then(function () {
            setElText("copy-email-label", t.contact.copiedEmail);
            setTimeout(function () {
              setElText("copy-email-label", CONTENT[state.lang].contact.copyEmail);
            }, 2200);
          });
        } else {
          window.location.href = "mailto:" + CONFIG.email;
        }
      });
    }
  }

  setupProfilePhoto();
  renderAll();
  bindEvents();
})();
