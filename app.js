(function () {
  "use strict";

  var data = window.PORTFOLIO_DATA;
  if (!data) return;

  function isTodo(value) {
    if (value === true) return true;
    if (typeof value === "string") {
      var t = value.trim();
      return t === "" || t.toUpperCase() === "TODO";
    }
    return false;
  }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "className") node.className = attrs[k];
        else if (k === "text") node.textContent = attrs[k];
        else if (attrs[k] !== null && attrs[k] !== undefined && attrs[k] !== false) {
          node.setAttribute(k, String(attrs[k]));
        }
      });
    }
    if (children) {
      children.forEach(function (child) {
        if (typeof child === "string") node.appendChild(document.createTextNode(child));
        else if (child) node.appendChild(child);
      });
    }
    return node;
  }

  function getVisibleProjects() {
    return (data.projects || []).filter(function (p) {
      return p && !p.todo && !isTodo(p.fullTitle || p.titleLead);
    });
  }

  /* Navigation Brand */
  function renderMasthead() {
    var brand = document.getElementById("masthead-brand");
    if (brand) {
      brand.appendChild(document.createTextNode(data.masthead.brandLead || "Charan"));
      brand.appendChild(document.createTextNode(" "));
      brand.appendChild(el("em", { text: data.masthead.brandAccent || "Kumar" }));
    }
  }

  /* 1. Hero Section */
  function renderHero() {
    var p = data.profile;
    var c = data.contact;

    var avail = document.getElementById("hero-availability");
    if (avail) avail.textContent = p.availability || "";

    var nameEl = document.getElementById("hero-heading");
    if (nameEl) {
      nameEl.appendChild(document.createTextNode(p.nameFirst || ""));
      nameEl.appendChild(document.createTextNode(" "));
      nameEl.appendChild(el("em", { text: p.nameAccent || "" }));
    }

    var tagline = document.getElementById("hero-tagline");
    if (tagline) tagline.textContent = p.tagline || "";

    var intro = document.getElementById("hero-intro");
    if (intro) intro.textContent = p.introduction || "";

    var actions = document.getElementById("hero-actions");
    if (actions) {
      actions.appendChild(
        el("a", {
          className: "btn-royal btn-solid",
          href: "#projects",
          text: "View Projects",
        })
      );
      actions.appendChild(
        el("a", {
          className: "btn-royal",
          href: c.gmailComposeUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          text: "Contact Me",
        })
      );
    }

    var resumeLink = document.getElementById("hero-resume-link");
    if (resumeLink) {
      resumeLink.setAttribute("href", p.resumeUrl);
      resumeLink.setAttribute("download", p.resumeFilename || "resume.pdf");
    }

    var mailtoLink = document.getElementById("hero-mailto-link");
    if (mailtoLink && c.mailtoUrl) mailtoLink.setAttribute("href", c.mailtoUrl);

    var portraitWrap = document.getElementById("hero-portrait-container");
    if (portraitWrap) {
      var pic = el("picture", null, [
        p.photoWebp ? el("source", { srcset: p.photoWebp, type: "image/webp" }) : null,
        el("img", {
          src: p.photoJpg,
          alt: p.photoAlt || p.fullName,
          width: "720",
          height: "900",
          loading: "eager",
          decoding: "async",
          fetchpriority: "high",
        }),
      ]);
      portraitWrap.appendChild(pic);
    }

    var capL = document.getElementById("portrait-caption-left");
    var capR = document.getElementById("portrait-caption-right");
    if (capL) capL.textContent = p.photoCaptionLeft || "";
    if (capR) capR.textContent = p.photoCaptionRight || "";
  }

  /* 2. About Me */
  function renderAbout() {
    var a = data.about;
    if (!a) return;

    var lead = document.getElementById("about-lead");
    if (lead) lead.textContent = a.lead || "";

    var paras = document.getElementById("about-paragraphs");
    if (paras) {
      (a.paragraphs || []).forEach(function (txt) {
        if (!isTodo(txt)) paras.appendChild(el("p", { text: txt }));
      });
    }

    var obj = document.getElementById("about-objective");
    if (obj) obj.textContent = "“" + (data.profile.careerObjective || "") + "”";

    var interests = document.getElementById("about-interests");
    if (interests) {
      (a.interests || []).forEach(function (item) {
        if (!isTodo(item)) interests.appendChild(el("li", { text: item }));
      });
    }

    var pillars = document.getElementById("pillars-grid");
    if (pillars) {
      (a.pillars || []).forEach(function (pl) {
        pillars.appendChild(
          el("article", { className: "pillar" }, [
            el("p", { className: "meta-label", text: "PRINCIPLE " + pl.index }),
            el("h3", { className: "pillar-title" }, [
              pl.title + " ",
              el("em", { text: pl.accent }),
            ]),
            el("p", { className: "pillar-body", text: pl.body }),
          ])
        );
      });
    }
  }

  /* 3. Skills */
  function renderSkillCards(containerId, items) {
    var grid = document.getElementById(containerId);
    if (!grid) return;
    (items || [])
      .filter(function (item) { return item && !item.todo && !isTodo(item.name); })
      .forEach(function (item, idx) {
        grid.appendChild(
          el("article", { className: "skill-card" }, [
            el("p", { className: "meta-label", text: String(idx + 1).padStart(2, "0") }),
            el("h3", { className: "skill-card-name", text: item.name }),
            !isTodo(item.category) ? el("p", { className: "skill-card-cat", text: item.category }) : null,
          ])
        );
      });
  }

  /* 4. Projects */
  function renderProjects() {
    var grid = document.getElementById("projects-grid");
    var counter = document.getElementById("projects-counter");
    if (!grid) return;

    var projects = getVisibleProjects();
    if (projects.length > 1) grid.classList.add("is-multi");
    if (counter) {
      counter.textContent = String(projects.length).padStart(2, "0") + " — Selected Work";
    }

    projects.forEach(function (proj) {
      var pic = el("picture", null, [
        proj.screenshotWebp ? el("source", { srcset: proj.screenshotWebp, type: "image/webp" }) : null,
        el("img", {
          src: proj.screenshotJpg,
          alt: proj.screenshotAlt || proj.fullTitle,
          width: "1024",
          height: "640",
          loading: "lazy",
          decoding: "async",
        }),
      ]);

      var media = el("div", {
        className: "project-media-wrap",
        role: "button",
        tabindex: "0",
        "aria-label": "View case study for " + proj.fullTitle,
      }, [pic]);
      media.addEventListener("click", function () { openCaseStudy(proj); });
      media.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openCaseStudy(proj);
        }
      });

      var trigger = el("button", { type: "button", className: "study-trigger", text: "View Case Study →" });
      trigger.addEventListener("click", function () { openCaseStudy(proj); });

      var techTags = (proj.techUsed || []).filter(function (t) { return !isTodo(t); });

      var body = el("div", { className: "project-card-body" }, [
        el("div", null, [
          el("div", { className: "project-meta-strip" }, [
            el("span", { className: "meta-label", text: proj.plate || "PROJECT" }),
            el("span", { className: "meta-label", text: proj.status || "Live" }),
          ]),
          el("h3", { className: "project-title" }, [
            proj.titleLead || proj.fullTitle,
            proj.titleAccent ? " " : "",
            proj.titleAccent ? el("em", { text: proj.titleAccent }) : null,
          ]),
          el("p", { className: "project-abstract", text: proj.abstract || proj.overview || "" }),
          techTags.length
            ? el("ul", { className: "tech-list", "aria-label": "Technologies used" }, techTags.map(function (t) {
                return el("li", { className: "tech-pill", text: t });
              }))
            : null,
        ]),
        el("div", { className: "project-actions" }, [
          trigger,
          !isTodo(proj.liveUrl)
            ? el("a", {
                className: "study-trigger",
                href: proj.liveUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                text: "Live Demo ↗",
              })
            : null,
          !isTodo(proj.repoUrl)
            ? el("a", {
                className: "study-trigger",
                href: proj.repoUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                text: "GitHub Repo ↗",
              })
            : null,
        ]),
      ]);

      grid.appendChild(el("article", { className: "project-card reveal" }, [media, body]));
    });
  }

  /* Interactive Case Study Drawer */
  var lastFocused = null;

  function openCaseStudy(proj) {
    var drawer = document.getElementById("case-study-drawer");
    var content = document.getElementById("drawer-content");
    var label = document.getElementById("drawer-plate-label");
    if (!drawer || !content) return;

    lastFocused = document.activeElement;
    if (label) label.textContent = (proj.plate || "PROJECT") + " — " + (proj.fullTitle || "").toUpperCase();

    content.innerHTML = "";

    var sidebar = el("aside", { className: "drawer-sidebar" }, [
      el("div", { className: "sidebar-row" }, [
        el("p", { className: "meta-label", text: "Role" }),
        el("p", { className: "sidebar-value", text: proj.role || "Personal Project" }),
      ]),
      el("div", { className: "sidebar-row" }, [
        el("p", { className: "meta-label", text: "Status" }),
        el("p", { className: "sidebar-value", text: proj.status || "Live" }),
      ]),
      el("div", { className: "sidebar-row" }, [
        el("p", { className: "meta-label", text: "Discipline" }),
        el("p", { className: "sidebar-value", text: proj.discipline || "Web Application" }),
      ]),
      el("div", { className: "sidebar-row" }, [
        el("p", { className: "meta-label", text: "Deliverables" }),
        el("p", { className: "sidebar-value", text: proj.deliverables || "" }),
      ]),
      el("div", { className: "sidebar-actions" }, [
        !isTodo(proj.liveUrl)
          ? el("a", {
              className: "btn-royal btn-solid",
              href: proj.liveUrl,
              target: "_blank",
              rel: "noopener noreferrer",
              text: "Live Demo ↗",
            })
          : null,
        !isTodo(proj.repoUrl)
          ? el("a", {
              className: "btn-royal",
              href: proj.repoUrl,
              target: "_blank",
              rel: "noopener noreferrer",
              text: "GitHub Repo ↗",
            })
          : null,
      ]),
    ]);

    var artifactPic = el("picture", null, [
      proj.screenshotWebp ? el("source", { srcset: proj.screenshotWebp, type: "image/webp" }) : null,
      el("img", {
        src: proj.screenshotJpg,
        alt: proj.screenshotAlt || proj.fullTitle,
        width: "1024",
        height: "640",
      }),
    ]);

    var outcomesRows = (proj.outcomes || []).map(function (o) {
      return el("tr", null, [
        el("td", null, [el("span", { className: "table-italic", text: o.metric })]),
        el("td", { text: o.note }),
        el("td", { className: "num-col" }, [el("span", { className: "table-figure", text: o.value })]),
      ]);
    });

    var mainCol = el("div", null, [
      el("h2", { className: "drawer-title", id: "drawer-title" }, [
        proj.titleLead || proj.fullTitle,
        proj.titleAccent ? " " : "",
        proj.titleAccent ? el("em", { text: proj.titleAccent }) : null,
      ]),
      el("p", { className: "drawer-prose drop-cap", text: proj.overview || "" }),
      !isTodo(proj.approach) ? el("p", { className: "drawer-prose", text: proj.approach }) : null,
      el("figure", { className: "drawer-artifact" }, [
        el("div", { className: "drawer-artifact-frame" }, [artifactPic]),
        el("figcaption", { className: "plate-caption" }, [
          el("span", { text: proj.artifactCaptionLeft || "" }),
          el("span", { text: proj.artifactCaptionRight || "" }),
        ]),
      ]),
      Array.isArray(proj.highlights) && proj.highlights.length
        ? el("ul", { className: "drawer-highlights" }, proj.highlights.map(function (h) {
            return el("li", { text: h });
          }))
        : null,
      Array.isArray(proj.techUsed) && proj.techUsed.length
        ? el("div", { className: "outcomes-ledger" }, [
            el("p", { className: "meta-label", text: "Technologies Verified in Repository" }),
            el("ul", { className: "tech-list" }, proj.techUsed.map(function (t) {
              return el("li", { className: "tech-pill", text: t });
            })),
          ])
        : null,
      outcomesRows.length
        ? el("div", { className: "outcomes-ledger" }, [
            el("p", { className: "meta-label", text: "Project Scope & Contents" }),
            el("table", { className: "ledger-table" }, [
              el("thead", null, [
                el("tr", null, [
                  el("th", { scope: "col", text: "Metric" }),
                  el("th", { scope: "col", text: "Detail" }),
                  el("th", { scope: "col", className: "num-col", text: "Count" }),
                ]),
              ]),
              el("tbody", null, outcomesRows),
            ]),
          ])
        : null,
    ]);

    content.appendChild(sidebar);
    content.appendChild(mainCol);

    drawer.hidden = false;
    document.body.style.overflow = "hidden";
    var scrollArea = drawer.querySelector(".drawer-scroll");
    if (scrollArea) scrollArea.scrollTop = 0;
    var closeBtn = document.getElementById("drawer-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeCaseStudy() {
    var drawer = document.getElementById("case-study-drawer");
    if (!drawer || drawer.hidden) return;
    drawer.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  /* 5. Education Timeline */
  function renderEducation() {
    var list = document.getElementById("education-timeline");
    if (!list) return;
    (data.education || [])
      .filter(function (e) { return e && !e.todo && !isTodo(e.degree); })
      .forEach(function (e) {
        list.appendChild(
          el("li", { className: "timeline-item" }, [
            el("div", { className: "timeline-period", text: e.period || "" }),
            el("div", null, [
              el("h3", { className: "timeline-degree", text: e.degree }),
              el("p", { className: "timeline-school", text: e.institution }),
            ]),
            el("div", { className: "timeline-standing" }, [
              el("span", { className: "timeline-score", text: e.result || "" }),
              !isTodo(e.detail) ? el("div", { className: "meta-label", text: e.detail }) : null,
            ]),
          ])
        );
      });
  }

  /* 6. Certifications (auto-hidden when all items are TODO) */
  var lastCertFocus = null;

  function openCertModal(cert) {
    var modal = document.getElementById("cert-modal");
    var body = document.getElementById("cert-modal-body");
    var title = document.getElementById("cert-modal-title");
    var meta = document.getElementById("cert-modal-meta");
    var openBtn = document.getElementById("cert-modal-open");
    var dlBtn = document.getElementById("cert-modal-download");
    if (!modal || !body) return;

    lastCertFocus = document.activeElement;
    title.textContent = cert.title;
    meta.textContent = [cert.issuer, cert.date].filter(function (v) { return !isTodo(v); }).join(" · ");
    openBtn.setAttribute("href", cert.fileUrl);
    dlBtn.setAttribute("href", cert.fileUrl);
    dlBtn.setAttribute("download", cert.downloadName || "");

    body.innerHTML = "";
    var isImg = cert.fileType === "image" || /\.(png|jpe?g|webp|gif)$/i.test(cert.fileUrl || "");
    body.appendChild(
      isImg
        ? el("img", { src: cert.fileUrl, alt: cert.title + " certificate" })
        : el("iframe", { src: cert.fileUrl, title: cert.title + " preview" })
    );

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    var closeBtn = document.getElementById("cert-modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeCertModal() {
    var modal = document.getElementById("cert-modal");
    var body = document.getElementById("cert-modal-body");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (body) body.innerHTML = "";
    if (lastCertFocus && typeof lastCertFocus.focus === "function") lastCertFocus.focus();
  }

  function renderCertifications() {
    var section = document.getElementById("certifications");
    var nav = document.getElementById("nav-certifications");
    var mNav = document.getElementById("mobile-nav-certifications");
    var list = document.getElementById("certifications-list");
    if (!section || !list) return;

    var valid = (data.certifications || []).filter(function (c) {
      return c && !c.todo && !isTodo(c.title) && !isTodo(c.fileUrl);
    });

    if (valid.length === 0) {
      section.hidden = true;
      if (nav) nav.hidden = true;
      if (mNav) mNav.hidden = true;
      return;
    }

    section.hidden = false;
    if (nav) nav.hidden = false;
    if (mNav) mNav.hidden = false;

    valid.forEach(function (cert) {
      var previewBtn = el("button", { type: "button", className: "btn-royal", text: "Preview" });
      previewBtn.addEventListener("click", function () { openCertModal(cert); });

      list.appendChild(
        el("div", { className: "cert-row" }, [
          el("span", { className: "timeline-period", text: !isTodo(cert.date) ? cert.date : "" }),
          el("div", null, [
            el("p", { className: "table-italic", text: cert.title }),
            !isTodo(cert.issuer) ? el("p", { className: "meta-label", text: cert.issuer }) : null,
          ]),
          el("div", { className: "cert-actions" }, [
            previewBtn,
            el("a", { className: "btn-royal", href: cert.fileUrl, target: "_blank", rel: "noopener noreferrer", text: "Open" }),
            el("a", { className: "btn-royal btn-solid", href: cert.fileUrl, download: cert.downloadName || "", text: "Download" }),
          ]),
        ])
      );
    });
  }

  /* 7. Contact Section & Form */
  var toastTimer = null;
  function showToast(msg) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 2400);
  }

  function renderContact() {
    var c = data.contact;
    var p = data.profile;

    var inv = document.getElementById("contact-invitation");
    if (inv) inv.textContent = c.invitation || "";

    var mailtoBig = document.getElementById("contact-mailto-big");
    if (mailtoBig) {
      mailtoBig.textContent = c.email;
      mailtoBig.setAttribute("href", c.mailtoUrl);
    }

    var gmailBtn = document.getElementById("contact-gmail-btn");
    if (gmailBtn) gmailBtn.setAttribute("href", c.gmailComposeUrl);

    var resumeBtn = document.getElementById("contact-resume-btn");
    if (resumeBtn) {
      resumeBtn.setAttribute("href", p.resumeUrl);
      resumeBtn.setAttribute("download", p.resumeFilename || "resume.pdf");
    }

    var copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(c.email).then(function () {
            copyBtn.textContent = "Copied";
            showToast("Email copied to clipboard");
            setTimeout(function () { copyBtn.textContent = "Copy Email"; }, 1800);
          }).catch(function () { showToast(c.email); });
        } else {
          showToast(c.email);
        }
      });
    }

    var ledger = document.getElementById("contact-ledger");
    if (ledger) {
      if (!isTodo(c.institution || c.location)) {
        ledger.appendChild(el("div", { className: "contact-ledger-row" }, [
          el("dt", { text: "Location" }),
          el("dd", { text: c.institution || c.location }),
        ]));
      }
      if (!isTodo(c.linkedinUrl)) {
        ledger.appendChild(el("div", { className: "contact-ledger-row" }, [
          el("dt", { text: "LinkedIn" }),
          el("dd", null, [
            el("a", {
              href: c.linkedinUrl,
              target: "_blank",
              rel: "noopener noreferrer",
              text: c.linkedinDisplay || c.linkedinUrl,
            }),
          ]),
        ]));
      }
      if (!isTodo(c.githubUrl)) {
        ledger.appendChild(el("div", { className: "contact-ledger-row" }, [
          el("dt", { text: "GitHub" }),
          el("dd", null, [
            el("a", {
              href: c.githubUrl,
              target: "_blank",
              rel: "noopener noreferrer",
              text: c.githubDisplay || c.githubUrl,
            }),
          ]),
        ]));
      }
    }

    // Working static contact form (opens Gmail compose or mailto pre-filled)
    var form = document.getElementById("contact-form");
    var err = document.getElementById("form-error");
    var mailtoSubmit = document.getElementById("form-mailto-submit");

    function buildEnquiry(mode) {
      var name = (document.getElementById("sender-name").value || "").trim();
      var email = (document.getElementById("sender-email").value || "").trim();
      var msg = (document.getElementById("sender-message").value || "").trim();

      if (!name || !email || !msg) {
        err.textContent = "Please fill in your name, email address, and message.";
        err.hidden = false;
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        err.textContent = "Please enter a valid email address.";
        err.hidden = false;
        return;
      }
      err.hidden = true;

      var subject = (c.subject || "Portfolio Enquiry") + " — " + name;
      var body = msg + "\n\nFrom: " + name + " (" + email + ")";

      if (mode === "mailto") {
        window.location.href =
          "mailto:" + encodeURIComponent(c.email) +
          "?subject=" + encodeURIComponent(subject) +
          "&body=" + encodeURIComponent(body);
        showToast("Opening mail app");
      } else {
        var url =
          "https://mail.google.com/mail/?view=cm&fs=1&to=" +
          encodeURIComponent(c.email) +
          "&su=" + encodeURIComponent(subject) +
          "&body=" + encodeURIComponent(body);
        window.open(url, "_blank", "noopener,noreferrer");
        showToast("Gmail compose opened");
      }
    }

    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        buildEnquiry("gmail");
      });
    }
    if (mailtoSubmit) {
      mailtoSubmit.addEventListener("click", function () {
        buildEnquiry("mailto");
      });
    }

    var footer = document.getElementById("footer-copy");
    if (footer) footer.textContent = "© " + new Date().getFullYear() + " " + (p.fullName || "");
  }

  /* Theme, Mobile Menu, Modals, Scroll Reveal, Active Nav */
  function initThemeToggle() {
    var btn = document.getElementById("theme-toggle");
    var label = document.getElementById("theme-toggle-label");
    if (!btn) return;
    function sync() {
      var dark = document.documentElement.getAttribute("data-theme") === "dark";
      btn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
      if (label) label.textContent = dark ? "Light" : "Dark";
      var meta = document.getElementById("meta-theme-color");
      if (meta) meta.setAttribute("content", dark ? "#101513" : "#F2F4F3");
    }
    sync();
    btn.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("portfolio-theme", next); } catch (e) {}
      sync();
    });
  }

  function initInteractions() {
    var toggle = document.getElementById("menu-toggle");
    var menu = document.getElementById("mobile-menu");
    function setMenu(open) {
      if (!toggle || !menu) return;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      menu.hidden = !open;
    }
    if (toggle && menu) {
      toggle.addEventListener("click", function () {
        setMenu(toggle.getAttribute("aria-expanded") !== "true");
      });
      menu.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () { setMenu(false); });
      });
    }

    var drawer = document.getElementById("case-study-drawer");
    var drawerClose = document.getElementById("drawer-close");
    if (drawerClose) drawerClose.addEventListener("click", closeCaseStudy);
    if (drawer) {
      drawer.addEventListener("click", function (e) {
        if (e.target === drawer) closeCaseStudy();
      });
    }

    var modal = document.getElementById("cert-modal");
    var modalClose = document.getElementById("cert-modal-close");
    if (modalClose) modalClose.addEventListener("click", closeCertModal);
    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeCertModal();
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        setMenu(false);
        closeCaseStudy();
        closeCertModal();
      }
    });
  }

  function initScrollReveal() {
    var nodes = document.querySelectorAll(".reveal");
    if (!nodes.length) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      nodes.forEach(function (n) { n.classList.add("is-visible"); });
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -24px 0px" });
    nodes.forEach(function (n) { obs.observe(n); });
  }

  function initActiveNav() {
    var targets = Array.from(document.querySelectorAll("main section[id]"));
    var links = Array.from(document.querySelectorAll(".masthead-nav .nav-link"));
    if (!targets.length || !links.length || !("IntersectionObserver" in window)) return;
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !entry.target.hidden) {
          var id = entry.target.getAttribute("id");
          links.forEach(function (a) {
            a.classList.toggle("is-active", a.getAttribute("href") === "#" + id);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    targets.forEach(function (t) { obs.observe(t); });
  }

  renderMasthead();
  renderHero();
  renderAbout();
  renderSkillCards("technical-skills-grid", data.technicalSkills);
  renderSkillCards("languages-grid", data.languagesKnown);
  renderProjects();
  renderEducation();
  renderCertifications();
  renderContact();
  initThemeToggle();
  initInteractions();
  initScrollReveal();
  initActiveNav();
})();
