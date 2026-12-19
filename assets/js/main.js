(function () {
  "use strict";

  var PRACTICE_DETAILS = {
    recruitment: {
      kicker: "01 / Practice Area",
      title: "Recruitment & Talent Acquisition",
      description:
        "End-to-end talent sourcing and selection in Uganda and East Africa, combining market mapping, structured competency interviews, and psychometric validation.",
      deliverables: [
        "Executive Search & Board Placements across East Africa",
        "Targeted Headhunting for specialist technical & commercial roles",
        "High-volume Bulk Recruitment with structured assessment centres",
        "Psychometric Testing, reference checks & candidate shortlisting"
      ],
      meta: "ISO 9001:2015 certified selection methodology · 5,000+ placements since 2006."
    },
    outsourcing: {
      kicker: "02 / Practice Area",
      title: "HR Outsourcing & Payroll",
      description:
        "Compliant workforce administration enabling local and international organisations to deploy teams across Uganda without local entity or payroll overhead.",
      deliverables: [
        "Employer-of-Record (EOR) onboarding, contracts & HR administration",
        "Monthly Payroll Management with statutory returns (PAYE, NSSF, LST)",
        "Staff Benefits, medical cover coordination & leave tracking",
        "Labour law compliance audits & separation management"
      ],
      meta: "Zero statutory surprises · Full confidentiality and monthly audit trails."
    },
    training: {
      kicker: "03 / Practice Area",
      title: "Training & Leadership Development",
      description:
        "Practical, adult-learning capability building tailored to East African workplaces—delivered in-house for teams or via our Kampala Open Programmes.",
      deliverables: [
        "Customised Corporate Training aligned to Training Needs Analysis (TNA)",
        "Open Programmes scheduled across the 2026-2027 Kampala calendar",
        "One-on-one Executive Coaching for senior managers and team leads",
        "Post-workshop workplace application toolkits"
      ],
      meta: "200+ training programmes delivered · Kampala Venue: 13th Floor, DTB Center."
    },
    performance: {
      kicker: "04 / Practice Area",
      title: "Performance & Reward Management",
      description:
        "Equitable grading, objective KPI systems, and market-benchmarked compensation frameworks that retain top talent and reward measurable results.",
      deliverables: [
        "Cascaded Goal Setting & structured appraisal frameworks",
        "Scientific Job Evaluation & internal grade structuring",
        "Annual Salary Surveys & East African market benchmarking",
        "Bonus, incentive & commission scheme design"
      ],
      meta: "Built to pair directly with our SMART Tracker performance platform."
    },
    od: {
      kicker: "05 / Practice Area",
      title: "Organisational Development",
      description:
        "Designing resilient organisation structures, governance policies, and change programmes that turn strategic shifts into smooth operational execution.",
      deliverables: [
        "Organisation Structure Design & span-of-control optimisation",
        "Comprehensive HR Policy & Employee Handbook development",
        "Structured Change Management & post-restructuring alignment",
        "Workload analysis & role clarity profiling"
      ],
      meta: "Tailored for NGOs, banks, parastatals, telecoms & growth enterprises."
    },
    diagnostics: {
      kicker: "06 / Practice Area",
      title: "HR Diagnostics & Motivation",
      description:
        "Evidence-based leadership and workplace diagnostics that uncover engagement drivers, leadership blind spots, and retention risks before turnover hits.",
      deliverables: [
        "Multi-rater 360-Degree Leadership Feedback & debriefs",
        "Anonymous Staff Engagement Surveys with action roadmaps",
        "Rapid Pulse Surveys during transformation or rapid growth",
        "Department-level culture & retention risk reporting"
      ],
      meta: "Confidential benchmarking and practical manager action plans."
    },
    strategy: {
      kicker: "07 / Practice Area",
      title: "Strategy & Performance Management",
      description:
        "Boardroom strategy facilitation and periodic execution reviews helping leadership teams set clear multi-year direction and monitor delivery discipline.",
      deliverables: [
        "3- to 5-Year Institutional Strategic Plans & Balanced Scorecards",
        "Independent Mid-Term & End-Term Strategic Reviews",
        "Commercial growth & market-entry Business Strategy",
        "Executive retreat facilitation & governance alignment"
      ],
      meta: "Led by senior Kampala management consultants serving East Africa."
    },
    "smart-tracker": {
      kicker: "NEW Platform · Corporate Performance System",
      title: "SMART Tracker",
      description:
        "Future Options Consulting's digital goal-cascading and performance appraisal system—built to keep organisational targets, departmental deliverables, and individual scorecards aligned year-round.",
      deliverables: [
        "Top-down Goal Cascading from board strategy to individual KPIs",
        "Automated check-in cycles, mid-year & annual performance appraisals",
        "Real-time departmental completion dashboards for HR & leadership",
        "Objective audit trail linking appraisals to reward & coaching needs"
      ],
      meta: "Available for live walkthroughs with your HR & executive leadership team."
    },
    "training-sessions": {
      kicker: "2026 - 2027 Open Programmes & Workshops",
      title: "Training Sessions",
      description:
        "Scheduled boardroom masterclasses and tailored in-house training sessions led by Future Options facilitators in Kampala—covering sales, leadership, finance, compliance, and HR.",
      deliverables: [
        "Open Calendar Masterclasses at 13th Floor, DTB Center, Kampala",
        "Sales & Business Development, Leadership & Management cohorts",
        "Customised in-house workshops shaped around Training Needs Analysis (TNA)",
        "Practical templates, peer exercises & post-session workplace application"
      ],
      meta: "200+ training programmes delivered across Uganda & East Africa."
    },
    "smart-goal-setter": {
      kicker: "AI-Enabled Performance Management Tool",
      title: "Smart Goal Setter",
      description:
        "Turning strategy into individual performance: Future Options' Smart Goal Setter helps organisations cascade corporate objectives cleanly into departmental and individual SMART goals.",
      deliverables: [
        "Translates high-level institutional strategy into clear departmental objectives",
        "Guides managers and staff to draft Specific, Measurable, Achievable, Relevant, and Time-bound goals",
        "Eliminates ambiguity so every role has transparent accountability metrics",
        "Integrates smoothly into quarterly reviews and annual performance appraisals"
      ],
      meta: "Available for organisational deployment across Uganda & East Africa."
    },
    "executive-search": {
      kicker: "Talent & Operations · Service Overview",
      title: "Executive Search & Headhunting",
      description:
        "Targeted C-suite, board, and senior specialist acquisition across Uganda and East Africa—delivered through discreet market mapping and rigorous leadership vetting.",
      deliverables: [
        "Direct market mapping & discreet executive headhunting",
        "Structured competency-based panel interviews",
        "Thorough background, reference & qualification verification",
        "Dedicated shortlist presentation & placement onboarding support"
      ],
      meta: "ISO 9001:2015 certified recruitment process · 5,000+ placements since 2006."
    },
    "psychometric-tests": {
      kicker: "Talent & Operations · Service Overview",
      title: "Online Psychometric Tests",
      description:
        "Objective, cloud-delivered aptitude, reasoning, and workplace personality assessments designed to de-risk hiring, succession planning, and leadership promotions.",
      deliverables: [
        "Verbal, numerical & abstract reasoning assessments",
        "Work-style & leadership personality profiling",
        "Remote proctored testing with fast candidate turnaround",
        "Structured scorecards for shortlisting & interview probing"
      ],
      meta: "Validated international testing batteries tailored for East African roles."
    },
    "policy-development": {
      kicker: "Organisation & Culture · Service Overview",
      title: "Policy Development",
      description:
        "Bespoke Human Resource Policy Manuals, employee handbooks, and workplace governance procedures aligned with Uganda's Employment Act and international best practice.",
      deliverables: [
        "Comprehensive HR Policy & Procedures Manuals",
        "Staff Handbooks, Code of Conduct & safeguarding frameworks",
        "Disciplinary, grievance & performance management SOPs",
        "Statutory labour compliance alignment & board-ready policy documentation"
      ],
      meta: "Practical, enforceable policies tailored to NGOs, parastatals, and corporates."
    },
    "workload-audit": {
      kicker: "Organisation & Culture · Service Overview",
      title: "Workload Audit",
      description:
        "Evidence-based institutional workload and staffing capacity reviews helping leadership size teams accurately, eliminate bottlenecks, and improve operational efficiency.",
      deliverables: [
        "Role-by-role task volume & time-utilisation analysis",
        "Departmental FTE sizing & span-of-control recommendations",
        "Identification of role overlaps, capacity gaps & workflow bottlenecks",
        "Actionable staffing transition & cost-optimisation roadmap"
      ],
      meta: "Supports sustainable restructuring, expansion, and donor compliance reviews."
    },
    "leadership-experience": {
      kicker: "Organisation & Culture · Service Overview",
      title: "Leadership & Employee Experience",
      description:
        "Diagnostic 360-degree leadership reviews, employee engagement surveys, and culture assessments that strengthen leadership effectiveness and talent retention.",
      deliverables: [
        "Multi-rater 360-Degree Leadership Feedback & executive debriefs",
        "Confidential Staff Engagement & workplace climate surveys",
        "Pulse surveys during change & growth phases",
        "Targeted leadership coaching & culture action plans"
      ],
      meta: "Actionable insight dashboards for boards, CEOs, and HR directors."
    },
    "salary-surveys": {
      kicker: "Strategy & Performance · Service Overview",
      title: "Salary and Benefit Surveys",
      description:
        "Credible, market-benchmarked compensation and benefits intelligence across Ugandan and East African sectors to ensure fair, competitive reward structures.",
      deliverables: [
        "Sector-specific salary benchmarking & pay percentiles",
        "Allowances, medical, pension & non-cash benefits analysis",
        "Alignment with job evaluation grades & internal equity ratios",
        "Custom compensation reports for NGOs, financial services & corporates"
      ],
      meta: "Reliable local market reward intelligence supporting budget & retention decisions."
    }
  };

  var JOB_OPENINGS = {
    "primary-head-teacher": {
      title: "Primary Head Teacher",
      org: "Hands for an African Child",
      location: "Bukomero, Kiboga",
      deadline: "31 December 2026",
      summary: "Lead academic operations, teacher supervision, and pupil safeguarding at Hands for an African Child primary school in Bukomero, Kiboga.",
      highlights: [
        "Full-time school leadership role based in Bukomero, Kiboga",
        "Curriculum delivery oversight, staff mentoring & parent engagement",
        "Applications reviewed on a rolling basis ahead of 31 Dec 2026"
      ]
    },
    "sales-representative": {
      title: "Sales Representative",
      org: "Future Options Consulting Ltd",
      location: "Kampala",
      deadline: "18 December 2026",
      summary: "Drive new client acquisition, manage structured commercial pipelines, and expand corporate accounts across Kampala.",
      highlights: [
        "Lead prospecting, client meetings & commercial proposal follow-up",
        "Collaborate with recruitment and training practice leads",
        "Submit CV & cover note on or before 18 Dec 2026"
      ]
    },
    "medical-sales-representative": {
      title: "Medical Sales Representative",
      org: "Future Options Consulting Ltd",
      location: "Kampala",
      deadline: "18 December 2026",
      summary: "Represent healthcare products and build strong relationships with hospitals, clinics, pharmacies, and medical specialists in Kampala.",
      highlights: [
        "Territory account coverage across health facilities in Uganda",
        "Product detailing, clinical stakeholder engagement & order follow-through",
        "Application deadline: 18 Dec 2026"
      ]
    },
    "cto-enterprise-solutions": {
      title: "Chief Technology and Enterprise Solutions Officer",
      org: "Future Options Consulting Ltd",
      location: "Kampala",
      deadline: "18 December 2026",
      summary: "Executive technology leadership role overseeing enterprise architecture, digital platforms, and scalable client solution delivery.",
      highlights: [
        "Lead engineering governance, enterprise systems & product strategy",
        "Partner with executive leadership on digital transformation initiatives",
        "Application deadline: 18 Dec 2026"
      ]
    }
  };

  var RESOURCE_ARTICLES = {
    "leader-culture": {
      date: "October 1, 2026",
      category: "Human Resource",
      title: "Six Ways Leaders Shape Organisational Culture",
      summary: "Organisational culture is shaped every day by what senior leaders model, communicate, tolerate, decide, enable, and reward—captured in the L-E-A-D-E-R framework.",
      points: [
        "L — Leadership: Setting the visible behavioural example leaders follow",
        "E — Expression: How leadership communicates expectations and invites open dialogue",
        "A — Acceptance: The everyday standards and behaviours leaders endorse or overlook",
        "D — Decisions, Enablers & Rewards: Resource choices, tools, and recognition systems that reinforce strategy"
      ]
    },
    "ai-readiness": {
      date: "May 22, 2026",
      category: "Human Resource",
      title: "How AI-ready are you? Or just AI-curious?",
      summary: "Moving beyond ad-hoc prompting requires assessing maturity across four organisational dimensions through Future Options' AI Readiness Matrix.",
      points: [
        "Stages: Explore -> Experiment -> Adopt -> Transform across the enterprise",
        "Strategy & Governance: Moving from informal curiosity to shared AI guardrails and policy",
        "People & Skills: Building AI literacy and capability through structured corporate training",
        "Process & Data: Embedding reliable workflows and clean data foundations"
      ]
    },
    "esg-hrm": {
      date: "April 20, 2026",
      category: "Human Resource",
      title: "ESG in Human Resource Management",
      summary: "Human Resources sits at the centre of credible ESG execution—turning Environmental, Social, and Governance commitments into measurable workplace practice.",
      points: [
        "Environmental (E): Sustainable workplace policies, green commuting, and hybrid efficiency",
        "Social (S): Fair remuneration, occupational health & safety (ISO 45001), inclusion, and learning",
        "Governance (G): Ethical compliance, transparent appraisal, and board-level people metrics"
      ]
    }
  };

  function getConsultUrl(subject) {
    if (window.FO_CONSULT_URL && String(window.FO_CONSULT_URL).trim()) {
      return window.FO_CONSULT_URL.trim();
    }
    return "mailto:info@futureoptions.org?subject=" + encodeURIComponent(subject || "Consultation Request - Future Options Consulting Ltd.");
  }

  function initNavPopovers() {
    var configs = [
      {
        dropdownId: "foh-what-dropdown",
        triggerId: "foh-mega-trigger",
        menuId: "foh-mega-menu",
        caretId: "foh-mega-caret",
        minWidth: 960
      },
      {
        dropdownId: "foh-hotjobs-dropdown",
        triggerId: "foh-hotjobs-trigger",
        menuId: "foh-hotjobs-menu",
        caretId: "foh-hotjobs-caret",
        minWidth: 960,
        linkPassThrough: true
      },
      {
        dropdownId: "foh-products-dropdown",
        triggerId: "foh-products-trigger",
        menuId: "foh-products-menu",
        caretId: "foh-products-caret",
        minWidth: 640
      }
    ];

    var controllers = [];

    function closeOthers(active) {
      controllers.forEach(function (ctrl) {
        if (ctrl !== active) ctrl.close();
      });
    }

    configs.forEach(function (cfg) {
      var dropdown = document.getElementById(cfg.dropdownId);
      var trigger = document.getElementById(cfg.triggerId);
      var menu = document.getElementById(cfg.menuId);
      var caret = document.getElementById(cfg.caretId);
      if (!dropdown || !trigger || !menu) return;

      var closeTimer = null;

      function alignCaret() {
        if (!caret || menu.hasAttribute("hidden")) return;
        var menuRect = menu.getBoundingClientRect();
        var trigRect = trigger.getBoundingClientRect();
        if (!menuRect.width) return;
        var center = trigRect.left + trigRect.width / 2 - menuRect.left;
        var clamped = Math.max(24, Math.min(menuRect.width - 24, center));
        caret.style.left = clamped + "px";
      }

      function closeMenu() {
        if (closeTimer) {
          clearTimeout(closeTimer);
          closeTimer = null;
        }
        menu.setAttribute("hidden", "");
        dropdown.classList.remove("is-open");
        trigger.setAttribute("aria-expanded", "false");
      }

      function openMenu() {
        if (window.innerWidth < cfg.minWidth) return;
        closeOthers(ctrl);
        if (closeTimer) {
          clearTimeout(closeTimer);
          closeTimer = null;
        }
        menu.removeAttribute("hidden");
        dropdown.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
        alignCaret();
      }

      function scheduleClose() {
        if (closeTimer) clearTimeout(closeTimer);
        closeTimer = setTimeout(closeMenu, 120);
      }

      var ctrl = {
        dropdown: dropdown,
        trigger: trigger,
        menu: menu,
        minWidth: cfg.minWidth,
        close: closeMenu,
        align: alignCaret
      };
      controllers.push(ctrl);

      dropdown.addEventListener("mouseenter", openMenu);
      dropdown.addEventListener("mouseleave", scheduleClose);

      trigger.addEventListener("click", function (e) {
        if (cfg.linkPassThrough) {
          closeMenu();
          return;
        }
        e.preventDefault();
        if (menu.hasAttribute("hidden")) openMenu();
        else closeMenu();
      });

      menu.querySelectorAll("button, a").forEach(function (item) {
        item.addEventListener("click", closeMenu);
      });
    });

    if (!controllers.length) return;

    document.addEventListener("click", function (e) {
      controllers.forEach(function (ctrl) {
        if (!ctrl.menu.hasAttribute("hidden") && !ctrl.dropdown.contains(e.target)) {
          ctrl.close();
        }
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      controllers.forEach(function (ctrl) {
        if (!ctrl.menu.hasAttribute("hidden")) {
          ctrl.close();
          ctrl.trigger.focus();
        }
      });
    });

    window.addEventListener("resize", function () {
      controllers.forEach(function (ctrl) {
        if (window.innerWidth < ctrl.minWidth) {
          ctrl.close();
        } else if (!ctrl.menu.hasAttribute("hidden")) {
          ctrl.align();
        }
      });
    });
  }

  function initMobileNav() {
    var toggle = document.getElementById("foh-mobile-toggle");
    var closeBtn = document.getElementById("foh-mobile-close");
    var menu = document.getElementById("foh-mobile-menu");
    if (!toggle || !menu) return;

    var modal = document.getElementById("foh-modal");

    function openMenu() {
      menu.removeAttribute("hidden");
      toggle.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }

    function closeMenu(shouldFocusToggle) {
      menu.setAttribute("hidden", "");
      toggle.setAttribute("aria-expanded", "false");
      if (!modal || modal.hasAttribute("hidden")) {
        document.body.style.overflow = "";
      }
      if (shouldFocusToggle) toggle.focus();
    }

    toggle.addEventListener("click", function () {
      if (menu.hasAttribute("hidden")) openMenu();
      else closeMenu(false);
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        closeMenu(true);
      });
    }

    menu.querySelectorAll(".foh-mob-acc-btn[aria-controls]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var panelId = btn.getAttribute("aria-controls");
        var panel = document.getElementById(panelId);
        if (!panel) return;
        var isOpen = btn.getAttribute("aria-expanded") === "true";

        menu.querySelectorAll(".foh-mob-acc-btn[aria-controls]").forEach(function (other) {
          if (other !== btn) {
            other.setAttribute("aria-expanded", "false");
            var otherPanel = document.getElementById(other.getAttribute("aria-controls"));
            if (otherPanel) otherPanel.setAttribute("hidden", "");
          }
        });

        if (isOpen) {
          btn.setAttribute("aria-expanded", "false");
          panel.setAttribute("hidden", "");
        } else {
          btn.setAttribute("aria-expanded", "true");
          panel.removeAttribute("hidden");
        }
      });
    });

    menu.querySelectorAll("a, .foh-mob-sub-link, [data-upload-cv-trigger], [data-consult-trigger]").forEach(function (el) {
      el.addEventListener("click", function () {
        closeMenu(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menu.hasAttribute("hidden")) {
        closeMenu(true);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 960 && !menu.hasAttribute("hidden")) {
        closeMenu(false);
      }
    });
  }

  function initSearchFilter() {
    var form = document.getElementById("foh-search-form");
    var input = document.getElementById("foh-search-input");
    var clearBtn = document.getElementById("foh-search-clear");
    var feedback = document.getElementById("foh-search-feedback");
    var status = document.getElementById("foh-search-status");
    var resetBtn = document.getElementById("foh-search-reset");
    var emptyResetBtn = document.getElementById("foh-empty-reset");
    var grid = document.getElementById("foh-bento-grid");
    var emptyState = document.getElementById("foh-empty-state");
    if (!input || !grid) return;

    var cards = Array.prototype.slice.call(document.querySelectorAll(".foh-service-card"));

    function applyFilter(scrollToGrid) {
      var raw = input.value.trim();
      var tokens = raw.toLowerCase().split(/\s+/).filter(Boolean);

      if (clearBtn) {
        if (raw.length > 0) clearBtn.removeAttribute("hidden");
        else clearBtn.setAttribute("hidden", "");
      }

      if (tokens.length === 0) {
        grid.classList.remove("is-filtering");
        cards.forEach(function (c) { c.classList.remove("is-hidden"); });
        if (feedback) feedback.setAttribute("hidden", "");
        if (emptyState) emptyState.setAttribute("hidden", "");
        grid.dispatchEvent(new CustomEvent("foh:slider-refresh"));
        return;
      }

      grid.classList.add("is-filtering");
      var visible = 0;
      cards.forEach(function (card) {
        var haystack = (
          (card.getAttribute("data-keywords") || "") + " " + card.textContent
        ).toLowerCase();
        var match = tokens.every(function (t) { return haystack.indexOf(t) !== -1; });
        if (match) {
          card.classList.remove("is-hidden");
          visible += 1;
        } else {
          card.classList.add("is-hidden");
        }
      });

      if (feedback && status) {
        status.textContent = "Showing " + visible + (visible === 1 ? " matching solution" : " matching solutions") + ' for "' + raw + '"';
        feedback.removeAttribute("hidden");
      }

      if (emptyState) {
        if (visible === 0) emptyState.removeAttribute("hidden");
        else emptyState.setAttribute("hidden", "");
      }

      grid.dispatchEvent(new CustomEvent("foh:slider-refresh"));

      if (scrollToGrid) {
        var firstVisible = cards.find(function (c) { return !c.classList.contains("is-hidden"); });
        var target = (visible === 1 && firstVisible && firstVisible.id === "smart-tracker")
          ? firstVisible
          : (document.getElementById("hr-tools") || document.getElementById("what-we-do"));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    function clearSearch() {
      input.value = "";
      applyFilter(false);
      input.focus();
    }

    document.querySelectorAll("[data-quick-query]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        input.value = chip.getAttribute("data-quick-query") || "";
        applyFilter(true);
      });
    });

    input.addEventListener("input", function () { applyFilter(false); });
    if (clearBtn) clearBtn.addEventListener("click", clearSearch);
    if (resetBtn) resetBtn.addEventListener("click", clearSearch);
    if (emptyResetBtn) emptyResetBtn.addEventListener("click", clearSearch);
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        applyFilter(true);
      });
    }
  }

  function initModals() {
    var modal = document.getElementById("foh-modal");
    var kickerEl = document.getElementById("foh-modal-kicker");
    var titleEl = document.getElementById("foh-modal-title");
    var bodyEl = document.getElementById("foh-modal-body");
    var closeBtn = document.getElementById("foh-modal-close");
    if (!modal || !kickerEl || !titleEl || !bodyEl) return;

    var lastFocused = null;

    function openModal(kicker, title, htmlBody) {
      lastFocused = document.activeElement;
      kickerEl.textContent = kicker;
      titleEl.textContent = title;
      bodyEl.innerHTML = htmlBody;
      modal.removeAttribute("hidden");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      modal.setAttribute("hidden", "");
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !modal.hasAttribute("hidden")) closeModal();
    });

    document.querySelectorAll("[data-open-service]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-open-service");
        var data = PRACTICE_DETAILS[key];
        if (!data) return;

        var itemsHtml = data.deliverables.map(function (d) {
          return "<li>" + d + "</li>";
        }).join("");

        var isTracker = key === "smart-tracker";
        var actionLabel = isTracker ? "Request a Live Demo" : "Discuss This Service";
        var href = isTracker && window.FO_DEMO_URL ? window.FO_DEMO_URL : getConsultUrl("Inquiry: " + data.title);

        var bodyHtml =
          '<p class="foh-modal-desc">' + data.description + "</p>" +
          '<ul class="foh-modal-list">' + itemsHtml + "</ul>" +
          '<p class="foh-modal-meta">' + data.meta + "</p>" +
          '<div class="foh-modal-actions">' +
          '<a href="' + href + '" class="foh-btn foh-btn-primary">' + actionLabel + "</a>" +
          '<button type="button" class="foh-btn foh-btn-outline" data-modal-dismiss>Close</button>' +
          "</div>";

        openModal(data.kicker, data.title, bodyHtml);
        var dismissBtn = bodyEl.querySelector("[data-modal-dismiss]");
        if (dismissBtn) dismissBtn.addEventListener("click", closeModal);
      });
    });

    document.querySelectorAll("[data-consult-trigger]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        if (window.FO_CONSULT_URL && String(window.FO_CONSULT_URL).trim()) {
          window.location.href = window.FO_CONSULT_URL.trim();
          return;
        }
        e.preventDefault();
        var bodyHtml =
          '<p class="foh-modal-desc">Connect with our senior human resources and management consultants in Kampala for a focused 30-minute discovery session on recruitment, HR outsourcing, training, strategy, or SMART Tracker.</p>' +
          '<ul class="foh-modal-list">' +
          "<li><strong>Office:</strong> 13th Floor, DTB Center, Kampala Road, Kampala</li>" +
          "<li><strong>Email:</strong> info@futureoptions.org</li>" +
          "<li><strong>Accreditation:</strong> ISO 9001:2015 Certified · Serving East Africa Since 2006</li>" +
          "</ul>" +
          '<div class="foh-modal-actions">' +
          '<a href="' + getConsultUrl("Discovery Session Request - Future Options Consulting Ltd.") + '" class="foh-btn foh-btn-primary">Email Senior Consultants</a>' +
          '<button type="button" class="foh-btn foh-btn-outline" data-modal-dismiss>Close</button>' +
          "</div>";

        openModal("Book a Consultation", "Schedule a 30-Minute Discovery Session", bodyHtml);
        var dismissBtn = bodyEl.querySelector("[data-modal-dismiss]");
        if (dismissBtn) dismissBtn.addEventListener("click", closeModal);
      });
    });

    var profileBtn = document.getElementById("foh-profile-btn");
    if (profileBtn) {
      profileBtn.addEventListener("click", function () {
        if (window.FO_PROFILE_URL && String(window.FO_PROFILE_URL).trim()) {
          window.open(window.FO_PROFILE_URL.trim(), "_blank", "noopener");
          return;
        }
        var bodyHtml =
          '<p class="foh-modal-desc">Request the full PDF Corporate Capability Profile covering our 7 HR &amp; management consulting practices, sector track record, and SMART Tracker performance platform.</p>' +
          '<ul class="foh-modal-list">' +
          "<li>20+ Years Experience · 500+ Institutional &amp; Corporate Clients</li>" +
          "<li>5,000+ Successful Placements · 200+ Training Programmes</li>" +
          "<li>ISO 9001:2015 Certified Delivery across Uganda &amp; East Africa</li>" +
          "</ul>" +
          '<div class="foh-modal-actions">' +
          '<a href="' + getConsultUrl("Request: Future Options Corporate Profile PDF") + '" class="foh-btn foh-btn-primary">Request Profile PDF via Email</a>' +
          '<button type="button" class="foh-btn foh-btn-outline" data-modal-dismiss>Close</button>' +
          "</div>";

        openModal("Corporate Capability Profile", "Future Options Consulting Ltd.", bodyHtml);
        var dismissBtn = bodyEl.querySelector("[data-modal-dismiss]");
        if (dismissBtn) dismissBtn.addEventListener("click", closeModal);
      });
    }

    document.querySelectorAll("[data-open-job]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-open-job");
        var job = JOB_OPENINGS[key];
        if (!job) return;

        var itemsHtml = job.highlights.map(function (h) {
          return "<li>" + h + "</li>";
        }).join("");
        var applyHref = window.FO_JOBS_URL && String(window.FO_JOBS_URL).trim()
          ? window.FO_JOBS_URL.trim()
          : getConsultUrl("Job Application: " + job.title + " (" + job.org + ")");

        var bodyHtml =
          '<p class="foh-modal-desc">' + job.summary + "</p>" +
          '<ul class="foh-modal-list">' +
          "<li><strong>Employer:</strong> " + job.org + "</li>" +
          "<li><strong>Location:</strong> " + job.location + "</li>" +
          "<li><strong>Deadline:</strong> " + job.deadline + "</li>" +
          itemsHtml +
          "</ul>" +
          '<div class="foh-modal-actions">' +
          '<a href="' + applyHref + '" class="foh-btn foh-btn-primary">Apply / Inquire Now</a>' +
          '<button type="button" class="foh-btn foh-btn-outline" data-modal-dismiss>Close</button>' +
          "</div>";

        openModal("Open Vacancy · " + job.org, job.title, bodyHtml);
        var dismissBtn = bodyEl.querySelector("[data-modal-dismiss]");
        if (dismissBtn) dismissBtn.addEventListener("click", closeModal);
      });
    });

    function openUploadCvModal() {
      if (window.FO_CANDIDATE_URL && String(window.FO_CANDIDATE_URL).trim()) {
        window.location.href = window.FO_CANDIDATE_URL.trim();
        return;
      }

      var bodyHtml =
        '<p class="foh-modal-desc">Submit your CV directly to the Future Options Consulting Ltd. recruitment desk in Kampala to be matched with active Hot Jobs and upcoming mandates across East Africa.</p>' +
        '<form class="foh-cv-form" id="foh-cv-form" novalidate>' +
        '<div class="foh-cv-row">' +
        '<div class="foh-cv-field"><label for="foh-cv-name">Full Name *</label><input type="text" id="foh-cv-name" name="fullName" placeholder="e.g., Grace Namukasa" required></div>' +
        '<div class="foh-cv-field"><label for="foh-cv-email">Email Address *</label><input type="email" id="foh-cv-email" name="email" placeholder="you@example.com" required></div>' +
        "</div>" +
        '<div class="foh-cv-row">' +
        '<div class="foh-cv-field"><label for="foh-cv-phone">Phone / WhatsApp *</label><input type="tel" id="foh-cv-phone" name="phone" placeholder="+256 7XX XXXXXX" required></div>' +
        '<div class="foh-cv-field"><label for="foh-cv-role">Primary Field *</label><select id="foh-cv-role" name="field" required>' +
        '<option value="">Select career area</option>' +
        '<option value="Executive & Senior Leadership">Executive &amp; Senior Leadership</option>' +
        '<option value="Sales & Business Development">Sales &amp; Business Development</option>' +
        '<option value="Finance, Accounting & Payroll">Finance, Accounting &amp; Payroll</option>' +
        '<option value="Human Resources & Administration">Human Resources &amp; Administration</option>' +
        '<option value="Technology & Enterprise Systems">Technology &amp; Enterprise Systems</option>' +
        '<option value="NGO, Education & Development">NGO, Education &amp; Development</option>' +
        "</select></div>" +
        "</div>" +
        '<div class="foh-cv-field">' +
        '<label for="foh-cv-file">Attach CV (PDF, DOC, or DOCX — max 5 MB) *</label>' +
        '<div class="foh-cv-drop">' +
        '<input type="file" id="foh-cv-file" name="cvFile" accept=".pdf,.doc,.docx" required>' +
        '<span class="foh-cv-drop-hint" id="foh-cv-file-hint">Accepted formats: .pdf, .doc, .docx (up to 5 MB)</span>' +
        "</div>" +
        "</div>" +
        '<div class="foh-cv-error" id="foh-cv-error" hidden></div>' +
        '<div class="foh-modal-actions">' +
        '<button type="submit" class="foh-btn foh-btn-primary">Submit CV Application</button>' +
        '<button type="button" class="foh-btn foh-btn-outline" data-modal-dismiss>Cancel</button>' +
        "</div>" +
        "</form>";

      openModal("East Africa Talent Pool", "Upload Your CV", bodyHtml);

      var form = bodyEl.querySelector("#foh-cv-form");
      var fileInput = bodyEl.querySelector("#foh-cv-file");
      var fileHint = bodyEl.querySelector("#foh-cv-file-hint");
      var errorBox = bodyEl.querySelector("#foh-cv-error");
      var dismissBtn = bodyEl.querySelector("[data-modal-dismiss]");
      if (dismissBtn) dismissBtn.addEventListener("click", closeModal);

      if (fileInput && fileHint) {
        fileInput.addEventListener("change", function () {
          var f = fileInput.files && fileInput.files[0];
          if (f) {
            var kb = Math.max(1, Math.round(f.size / 1024));
            fileHint.textContent = "Selected: " + f.name + " (" + kb + " KB)";
            fileHint.className = "foh-cv-file-name";
          } else {
            fileHint.textContent = "Accepted formats: .pdf, .doc, .docx (up to 5 MB)";
            fileHint.className = "foh-cv-drop-hint";
          }
        });
      }

      if (form) {
        form.addEventListener("submit", function (e) {
          e.preventDefault();
          var name = (bodyEl.querySelector("#foh-cv-name").value || "").trim();
          var email = (bodyEl.querySelector("#foh-cv-email").value || "").trim();
          var phone = (bodyEl.querySelector("#foh-cv-phone").value || "").trim();
          var field = (bodyEl.querySelector("#foh-cv-role").value || "").trim();
          var file = fileInput && fileInput.files ? fileInput.files[0] : null;

          function showErr(msg) {
            errorBox.textContent = msg;
            errorBox.removeAttribute("hidden");
          }

          if (!name || !email || !phone || !field) {
            showErr("Please complete your name, email, phone number, and primary career field.");
            return;
          }
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showErr("Please enter a valid email address.");
            return;
          }
          if (!file) {
            showErr("Please attach your CV file (.pdf, .doc, or .docx).");
            return;
          }
          if (!/\.(pdf|doc|docx)$/i.test(file.name)) {
            showErr("Only .pdf, .doc, or .docx CV files are accepted.");
            return;
          }
          if (file.size > 5 * 1024 * 1024) {
            showErr("CV file size must be 5 MB or smaller.");
            return;
          }

          errorBox.setAttribute("hidden", "");

          function escapeHtml(str) {
            return String(str)
              .replace(/&/g, "&amp;")
              .replace(/</g, "&lt;")
              .replace(/>/g, "&gt;")
              .replace(/"/g, "&quot;");
          }

          function renderSuccess() {
            var mailHref = getConsultUrl("CV Submission: " + name + " (" + field + ")");
            bodyEl.innerHTML =
              '<div class="foh-cv-success">' +
              "<strong>CV Details Recorded for " + escapeHtml(name) + "</strong>" +
              "<span>File ready: <strong>" + escapeHtml(file.name) + "</strong> · Primary Field: " + escapeHtml(field) + "</span>" +
              "<span>Our Kampala recruitment desk reviews submissions for active Hot Jobs and upcoming mandates. You can also send your file directly via email below.</span>" +
              "</div>" +
              '<div class="foh-modal-actions">' +
              '<a href="' + mailHref + '" class="foh-btn foh-btn-primary">Send Copy to info@futureoptions.org</a>' +
              '<button type="button" class="foh-btn foh-btn-outline" data-modal-dismiss>Close</button>' +
              "</div>";
            var doneClose = bodyEl.querySelector("[data-modal-dismiss]");
            if (doneClose) doneClose.addEventListener("click", closeModal);
          }

          if (window.FO_CV_UPLOAD_ENDPOINT && String(window.FO_CV_UPLOAD_ENDPOINT).trim() && typeof FormData === "function") {
            var fd = new FormData(form);
            fetch(window.FO_CV_UPLOAD_ENDPOINT.trim(), { method: "POST", body: fd })
              .then(function () { renderSuccess(); })
              .catch(function () { renderSuccess(); });
          } else {
            renderSuccess();
          }
        });
      }
    }

    document.querySelectorAll("[data-upload-cv-trigger]").forEach(function (btn) {
      btn.addEventListener("click", openUploadCvModal);
    });

    document.querySelectorAll("[data-candidate-register]").forEach(function (btn) {
      btn.addEventListener("click", openUploadCvModal);
    });

    document.querySelectorAll("[data-more-jobs-trigger]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (window.FO_JOBS_URL && String(window.FO_JOBS_URL).trim()) {
          window.location.href = window.FO_JOBS_URL.trim();
          return;
        }
        var bodyHtml =
          '<p class="foh-modal-desc">Browse active vacancies curated by Future Options Recruitment across East Africa, or register your CV to receive alerts when senior roles open.</p>' +
          '<ul class="foh-modal-list">' +
          "<li>Primary Head Teacher · Bukomero, Kiboga (Deadline: 31 Dec 2026)</li>" +
          "<li>Sales Representative · Kampala (Deadline: 18 Dec 2026)</li>" +
          "<li>Medical Sales Representative · Kampala (Deadline: 18 Dec 2026)</li>" +
          "<li>Chief Technology and Enterprise Solutions Officer · Kampala (Deadline: 18 Dec 2026)</li>" +
          "</ul>" +
          '<div class="foh-modal-actions">' +
          '<a href="' + getConsultUrl("Jobs Portal & Vacancy Inquiry") + '" class="foh-btn foh-btn-primary">Request Full Vacancy List</a>' +
          '<button type="button" class="foh-btn foh-btn-outline" data-modal-dismiss>Close</button>' +
          "</div>";

        openModal("East Africa Careers", "Active Job Opportunities", bodyHtml);
        var dismissBtn = bodyEl.querySelector("[data-modal-dismiss]");
        if (dismissBtn) dismissBtn.addEventListener("click", closeModal);
      });
    });

    document.querySelectorAll("[data-open-resource]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-open-resource");
        var article = RESOURCE_ARTICLES[key];
        if (!article) return;

        var itemsHtml = article.points.map(function (pt) {
          return "<li>" + pt + "</li>";
        }).join("");

        var href = window.FO_RESOURCES_URL && String(window.FO_RESOURCES_URL).trim()
          ? window.FO_RESOURCES_URL.trim()
          : getConsultUrl("Resource Brief Inquiry: " + article.title);

        var bodyHtml =
          '<p class="foh-modal-desc">' + article.summary + "</p>" +
          '<ul class="foh-modal-list">' + itemsHtml + "</ul>" +
          '<p class="foh-modal-meta">Published ' + article.date + " · Category: " + article.category + "</p>" +
          '<div class="foh-modal-actions">' +
          '<a href="' + href + '" class="foh-btn foh-btn-primary">Discuss With Our Consultants</a>' +
          '<button type="button" class="foh-btn foh-btn-outline" data-modal-dismiss>Close</button>' +
          "</div>";

        openModal(article.category + " · " + article.date, article.title, bodyHtml);
        var dismissBtn = bodyEl.querySelector("[data-modal-dismiss]");
        if (dismissBtn) dismissBtn.addEventListener("click", closeModal);
      });
    });

    document.querySelectorAll("[data-more-resources]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (window.FO_RESOURCES_URL && String(window.FO_RESOURCES_URL).trim()) {
          window.location.href = window.FO_RESOURCES_URL.trim();
          return;
        }
        var bodyHtml =
          '<p class="foh-modal-desc">Explore Future Options Consulting Ltd. research briefs, HR diagnostics frameworks, and management commentary.</p>' +
          '<ul class="foh-modal-list">' +
          "<li><strong>October 1, 2026:</strong> Six Ways Leaders Shape Organisational Culture</li>" +
          "<li><strong>May 22, 2026:</strong> How AI-ready are you? Or just AI-curious?</li>" +
          "<li><strong>April 20, 2026:</strong> ESG in Human Resource Management</li>" +
          "</ul>" +
          '<div class="foh-modal-actions">' +
          '<a href="' + getConsultUrl("Request: HR Insights & Resource Library") + '" class="foh-btn foh-btn-primary">Request Full Insights Archive</a>' +
          '<button type="button" class="foh-btn foh-btn-outline" data-modal-dismiss>Close</button>' +
          "</div>";

        openModal("Insights & Publications", "Future Options Resources", bodyHtml);
        var dismissBtn = bodyEl.querySelector("[data-modal-dismiss]");
        if (dismissBtn) dismissBtn.addEventListener("click", closeModal);
      });
    });

    var POLICY_NOTICES = {
      privacy: {
        title: "Privacy Policy",
        kicker: "Legal & Compliance",
        summary: "Future Options Consulting Limited is committed to safeguarding personal and candidate information processed across recruitment, psychometric assessment, HR outsourcing, and advisory engagements in accordance with the Data Protection and Privacy Act (Uganda).",
        bullets: [
          "Candidate CVs and assessment data are used strictly for agreed recruitment and HR consulting processes.",
          "Payroll and Employee-of-Record records are handled under strict confidentiality and statutory compliance controls.",
          "For data access or removal inquiries, email info@futureoptions.org."
        ]
      },
      "data-protection": {
        title: "Data Protection & Privacy Compliance",
        kicker: "Regulatory Governance",
        summary: "As an ISO 9001:2015, ISO 14001:2015 and ISO 45001:2018 certified consultancy, Future Options maintains structured technical and organisational safeguards for client, employee, and candidate data.",
        bullets: [
          "Registered and operating in strict compliance with the Data Protection and Privacy Act, 2019 (Uganda) and East African statutory obligations.",
          "Role-based access control and confidential encryption across payroll, psychometric assessment, and background verification workflows.",
          "Subject access, correction, and deletion requests are processed within statutory timelines via info@futureoptions.org."
        ]
      },
      terms: {
        title: "Terms & Conditions",
        kicker: "Legal & Compliance",
        summary: "Use of this website, training registration portals, and published advisory insights is governed by Future Options Consulting Limited standard service conditions.",
        bullets: [
          "Consulting scopes, SLA deliverables, and training cohort fees are confirmed in writing prior to engagement commencement.",
          "All psychometric tools, FO Goal Tracker frameworks, and course materials remain the intellectual property of Future Options.",
          "Disputes or clarifications relating to website information are governed under the laws of the Republic of Uganda."
        ]
      },
      contract: {
        title: "Client Contract & Engagement Details",
        kicker: "Commercial Terms",
        summary: "Every corporate mandate, executive search retainer, HR outsourcing contract, and Employer-of-Record arrangement is backed by a transparent Master Service Agreement.",
        bullets: [
          "Clearly defined scope of work, turnaround SLAs, statutory remittance schedules, and replacement guarantees.",
          "Dedicated engagement lead at Plot 3, Portal Avenue / 4th Floor, Diamond Trust Building, Kampala.",
          "Request a sample Master Service Agreement or vendor onboarding pack via info@futureoptions.org."
        ]
      },
      cookies: {
        title: "Cookie Notice",
        kicker: "Legal & Compliance",
        summary: "This website is engineered for minimal technical footprint, storing no intrusive third-party advertising trackers.",
        bullets: [
          "Essential browser state only (such as accessible dialog focus and UI interactions).",
          "No third-party marketing trackers are bundled inside the static codebase.",
          "Questions regarding website data practices may be directed to info@futureoptions.org."
        ]
      }
    };

    document.querySelectorAll("[data-open-policy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-open-policy");
        if (key === "privacy" && window.FO_PRIVACY_URL && String(window.FO_PRIVACY_URL).trim()) {
          window.location.href = window.FO_PRIVACY_URL.trim();
          return;
        }
        if (key === "cookies" && window.FO_COOKIES_URL && String(window.FO_COOKIES_URL).trim()) {
          window.location.href = window.FO_COOKIES_URL.trim();
          return;
        }
        var doc = POLICY_NOTICES[key];
        if (!doc) return;
        var itemsHtml = doc.bullets.map(function (b) { return "<li>" + b + "</li>"; }).join("");
        var bodyHtml =
          '<p class="foh-modal-desc">' + doc.summary + "</p>" +
          '<ul class="foh-modal-list">' + itemsHtml + "</ul>" +
          '<div class="foh-modal-actions">' +
          '<button type="button" class="foh-btn foh-btn-primary" data-modal-dismiss>Close</button>' +
          "</div>";

        openModal(doc.kicker, doc.title, bodyHtml);
        var dismissBtn = bodyEl.querySelector("[data-modal-dismiss]");
        if (dismissBtn) dismissBtn.addEventListener("click", closeModal);
      });
    });
  }

  function initMetricsCountUp() {
    var items = document.querySelectorAll("[data-count-target]");
    if (!items.length) return;

    var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function formatValue(num, decimals, suffix) {
      if (decimals > 0) {
        return num.toFixed(decimals) + (suffix || "");
      }
      return Math.round(num).toLocaleString("en-US") + (suffix || "");
    }

    function animateItem(el, delayMs) {
      if (el.getAttribute("data-counted") === "true") return;
      el.setAttribute("data-counted", "true");

      var target = parseFloat(el.getAttribute("data-count-target"));
      var decimals = parseInt(el.getAttribute("data-count-decimals") || "0", 10);
      var suffix = el.getAttribute("data-count-suffix") || "";
      if (isNaN(target)) return;

      if (reducedMotion || typeof window.requestAnimationFrame !== "function") {
        el.textContent = formatValue(target, decimals, suffix);
        return;
      }

      var duration = 1350;
      var startTime = null;
      el.textContent = formatValue(0, decimals, suffix);

      function step(ts) {
        if (startTime === null) startTime = ts;
        var progress = Math.min((ts - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        var current = target * eased;
        el.textContent = formatValue(current, decimals, suffix);
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          el.textContent = formatValue(target, decimals, suffix);
        }
      }

      if (delayMs && delayMs > 0) {
        window.setTimeout(function () {
          window.requestAnimationFrame(step);
        }, delayMs);
      } else {
        window.requestAnimationFrame(step);
      }
    }

    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateItem(entry.target, 0);
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });

      items.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom >= 0) {
          animateItem(el, 180);
        } else {
          observer.observe(el);
        }
      });
    } else {
      items.forEach(function (el) { animateItem(el, 0); });
    }
  }

  function initScrollEffects() {
    var topbar = document.getElementById("foh-topbar");
    var progressBar = document.getElementById("foh-scroll-progress");
    var backTopBtn = document.getElementById("foh-back-top");
    var navLinks = Array.prototype.slice.call(document.querySelectorAll(".foh-nav-link[href^='#']"));
    var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var spyTargets = navLinks.map(function (link) {
      var id = link.getAttribute("href").slice(1);
      var target = document.getElementById(id);
      return target ? { link: link, target: target } : null;
    }).filter(Boolean);

    var ticking = false;

    function updateOnScroll() {
      ticking = false;
      var scrollY = window.scrollY || window.pageYOffset || 0;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

      if (topbar) {
        if (scrollY > 18) topbar.classList.add("is-scrolled");
        else topbar.classList.remove("is-scrolled");
      }

      if (progressBar) {
        progressBar.style.width = pct.toFixed(1) + "%";
      }

      if (backTopBtn) {
        if (scrollY > 460) backTopBtn.removeAttribute("hidden");
        else backTopBtn.setAttribute("hidden", "");
      }

      if (spyTargets.length) {
        var activeItem = null;
        var offset = 150;
        spyTargets.forEach(function (item) {
          var rect = item.target.getBoundingClientRect();
          if (rect.top <= offset) {
            activeItem = item;
          }
        });
        navLinks.forEach(function (l) { l.classList.remove("is-active"); });
        if (activeItem) activeItem.link.classList.add("is-active");
      }
    }

    window.addEventListener("scroll", function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateOnScroll);
      }
    }, { passive: true });

    updateOnScroll();

    if (backTopBtn) {
      backTopBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
      });
    }
  }

  function initTestimonialsCarousel() {
    var viewport = document.getElementById("foh-reviews-viewport");
    var track = document.getElementById("foh-reviews-track");
    var prevBtn = document.getElementById("foh-rev-prev");
    var nextBtn = document.getElementById("foh-rev-next");
    var progress = document.getElementById("foh-rev-progress");
    var counter = document.getElementById("foh-rev-counter");
    if (!viewport || !track) return;

    var cards = Array.prototype.slice.call(track.querySelectorAll(".foh-review-card"));
    if (!cards.length) return;

    var index = 0;

    function getVisibleCount() {
      return window.innerWidth >= 720 ? 2 : 1;
    }

    function updateCarousel() {
      var visible = getVisibleCount();
      var totalPositions = Math.max(1, cards.length - visible + 1);
      if (index >= totalPositions) index = totalPositions - 1;
      if (index < 0) index = 0;

      var cardWidth = cards[0].getBoundingClientRect().width;
      var style = window.getComputedStyle(track);
      var gap = parseFloat(style.columnGap || style.gap) || 18;
      var offset = index * (cardWidth + gap);
      track.style.transform = "translate3d(" + (-offset.toFixed(2)) + "px, 0, 0)";

      if (counter) {
        counter.textContent = (index + 1) + "/" + totalPositions;
      }
      if (progress) {
        progress.style.width = (((index + 1) / totalPositions) * 100).toFixed(1) + "%";
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        var visible = getVisibleCount();
        var totalPositions = Math.max(1, cards.length - visible + 1);
        index = index <= 0 ? totalPositions - 1 : index - 1;
        updateCarousel();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        var visible = getVisibleCount();
        var totalPositions = Math.max(1, cards.length - visible + 1);
        index = index >= totalPositions - 1 ? 0 : index + 1;
        updateCarousel();
      });
    }

    window.addEventListener("resize", updateCarousel);
    updateCarousel();
  }

  function initWhyFlipCards() {
    var cards = Array.prototype.slice.call(document.querySelectorAll(".foh-why-card"));
    if (!cards.length) return;

    cards.forEach(function (card) {
      card.addEventListener("click", function (e) {
        if (e.target.closest("[data-open-service]")) return;
        card.classList.toggle("is-flipped");
      });
    });
  }

  function bindHorizontalSlider(cfg) {
    var track = document.getElementById(cfg.trackId);
    var bar = document.getElementById(cfg.barId);
    var counter = document.getElementById(cfg.counterId);
    var prevBtn = document.getElementById(cfg.prevId);
    var nextBtn = document.getElementById(cfg.nextId);
    if (!track || !bar) return;

    var rafId = null;

    function getVisibleItems() {
      return Array.prototype.slice.call(track.querySelectorAll(cfg.itemSelector)).filter(function (el) {
        return !el.classList.contains("is-hidden");
      });
    }

    function getStep() {
      var items = getVisibleItems();
      if (items.length < 2) return track.clientWidth * 0.84;
      var step = items[1].offsetLeft - items[0].offsetLeft;
      return step > 0 ? step : track.clientWidth * 0.84;
    }

    function updateCounter() {
      var items = getVisibleItems();
      if (items.length <= 1) {
        bar.setAttribute("hidden", "");
        return;
      }
      bar.removeAttribute("hidden");
      var step = getStep();
      var idx = Math.min(items.length - 1, Math.max(0, Math.round(track.scrollLeft / step)));
      if (counter) counter.textContent = String(idx + 1) + " / " + String(items.length);
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        var step = getStep();
        if (track.scrollLeft <= 4) {
          track.scrollTo({ left: track.scrollWidth, behavior: "smooth" });
        } else {
          track.scrollBy({ left: -step, behavior: "smooth" });
        }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        var step = getStep();
        var atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
        if (atEnd) {
          track.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          track.scrollBy({ left: step, behavior: "smooth" });
        }
      });
    }

    track.addEventListener("scroll", function () {
      if (rafId) return;
      rafId = window.requestAnimationFrame(function () {
        rafId = null;
        updateCounter();
      });
    }, { passive: true });

    track.addEventListener("foh:slider-refresh", function () {
      track.scrollLeft = 0;
      updateCounter();
    });

    window.addEventListener("resize", updateCounter);
    updateCounter();
  }

  function initMobileSliders() {
    [
      {
        trackId: "foh-bento-grid",
        barId: "foh-prac-slider-bar",
        counterId: "foh-prac-counter",
        prevId: "foh-prac-prev",
        nextId: "foh-prac-next",
        itemSelector: ".foh-card"
      },
      {
        trackId: "foh-why-grid",
        barId: "foh-why-slider-bar",
        counterId: "foh-why-counter",
        prevId: "foh-why-prev",
        nextId: "foh-why-next",
        itemSelector: ".foh-why-card"
      },
      {
        trackId: "foh-mc-grid",
        barId: "foh-mc-slider-bar",
        counterId: "foh-mc-counter",
        prevId: "foh-mc-prev",
        nextId: "foh-mc-next",
        itemSelector: ".foh-mc-card"
      },
      {
        trackId: "foh-clients-grid",
        barId: "foh-clients-slider-bar",
        counterId: "foh-clients-counter",
        prevId: "foh-clients-prev",
        nextId: "foh-clients-next",
        itemSelector: ".foh-client-tile"
      }
    ].forEach(bindHorizontalSlider);
  }

  function initSectionScrollAnimations() {
    var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || typeof window.IntersectionObserver !== "function") return;

    var revealClasses = ["foh-reveal", "foh-reveal-left", "foh-reveal-right", "foh-reveal-scale"];

    function settleTarget(el) {
      el.classList.remove.apply(el.classList, revealClasses);
      el.classList.remove("is-in-view");
      el.style.removeProperty("--foh-reveal-delay");
      el.style.willChange = "";
    }

    function playGroup(triggerEl, targets) {
      if (triggerEl.getAttribute("data-scroll-triggered") === "true") return;
      triggerEl.setAttribute("data-scroll-triggered", "true");
      triggerEl.classList.add("is-section-seen");

      targets.forEach(function (el) {
        if (!el.classList.contains("foh-reveal")) return;
        el.classList.add("is-in-view");
        var settled = false;
        function finish() {
          if (settled) return;
          settled = true;
          settleTarget(el);
        }
        el.addEventListener("animationend", finish, { once: true });
        window.setTimeout(finish, 1150);
      });
    }

    var groups = [
      {
        trigger: "#services-search",
        items: [
          { sel: "#services-search .foh-quick-chip", dir: "up", stagger: 55, cap: 240, base: 0 },
          { sel: "#services-search .foh-hero-profile-line", dir: "up", delay: 110 }
        ]
      },
      {
        trigger: "#masterclasses",
        items: [
          { sel: "#masterclasses .foh-mc-head", dir: "up", delay: 0 },
          { sel: "#masterclasses .foh-mc-card", dir: "scale", stagger: 75, cap: 240, base: 40 },
          { sel: "#masterclasses .foh-mc-footer", dir: "up", delay: 130 }
        ]
      },
      {
        trigger: "#track-record",
        items: [{ sel: "#track-record .foh-metric", dir: "scale", stagger: 75, cap: 240, base: 0 }]
      },
      {
        trigger: "#company-profile",
        items: [
          { sel: "#company-profile .foh-who-media-col", dir: "left", delay: 0 },
          { sel: "#company-profile .foh-who-copy-col", dir: "right", delay: 75 },
          { sel: "#company-profile .foh-profile-badge", dir: "up", stagger: 60, cap: 180, base: 110 }
        ]
      },
      {
        trigger: "#smart-tracker",
        bgClass: true,
        items: [{ sel: "#smart-tracker .foh-spotlight-copy", dir: "left", delay: 40 }]
      },
      {
        trigger: "#hr-tools",
        items: [
          { sel: "#hr-tools .foh-practices-head", dir: "up", delay: 0 },
          { sel: "#hr-tools .foh-goal-cascade-bar", dir: "up", delay: 50 },
          { sel: "#hr-tools .foh-cascade-step", dir: "left", stagger: 75, cap: 160, base: 80 },
          { sel: "#foh-bento-grid .foh-card", dir: "up", stagger: 70, cap: 280, base: 70 }
        ]
      },
      {
        trigger: "#job-opportunities",
        items: [
          { sel: "#job-opportunities .foh-jobs-heading-row", dir: "up", delay: 0 },
          { sel: "#job-opportunities .foh-job-row", dir: "left", stagger: 70, cap: 240, base: 40 },
          { sel: "#job-opportunities .foh-more-jobs-card", dir: "right", delay: 110 }
        ]
      },
      {
        trigger: "#resources .foh-res-sticky",
        items: [{ sel: "#resources .foh-res-sticky-action", dir: "scale", delay: 80 }]
      },
      {
        trigger: "#resources .foh-res-item:nth-child(1)",
        items: [{ sel: "#resources .foh-res-item:nth-child(1)", dir: "up", delay: 0 }]
      },
      {
        trigger: "#resources .foh-res-item:nth-child(2)",
        items: [{ sel: "#resources .foh-res-item:nth-child(2)", dir: "up", delay: 0 }]
      },
      {
        trigger: "#resources .foh-res-item:nth-child(3)",
        items: [{ sel: "#resources .foh-res-item:nth-child(3)", dir: "up", delay: 0 }]
      },
      {
        trigger: "#testimonials",
        items: [
          { sel: "#testimonials .foh-reviews-top", dir: "up", delay: 0 },
          { sel: "#testimonials .foh-reviews-intro", dir: "left", delay: 60 },
          { sel: "#testimonials .foh-reviews-viewport", dir: "right", delay: 100 }
        ]
      },
      {
        trigger: "#clients",
        items: [
          { sel: "#clients .foh-clients-head-row", dir: "up", delay: 0 },
          { sel: "#clients .foh-client-tile", dir: "scale", stagger: 55, cap: 240, base: 40 }
        ]
      },
      {
        trigger: "#consultation",
        items: [{ sel: "#consultation .foh-cta-banner", dir: "scale", delay: 0 }]
      },
      {
        trigger: "#footer",
        items: [
          { sel: "#footer .foh-footer-brand", dir: "up", delay: 0 },
          { sel: "#footer .foh-footer-col", dir: "up", stagger: 70, cap: 210, base: 50 }
        ]
      }
    ];

    var boundGroups = [];
    var viewThreshold = window.innerHeight * 0.92;

    groups.forEach(function (cfg) {
      var triggerEl = document.querySelector(cfg.trigger);
      if (!triggerEl) return;

      var targets = [];
      cfg.items.forEach(function (spec) {
        var found = Array.prototype.slice.call(document.querySelectorAll(spec.sel));
        found.forEach(function (node, idx) {
          var delay = spec.delay != null
            ? spec.delay
            : Math.min((spec.base || 0) + idx * (spec.stagger || 0), (spec.base || 0) + (spec.cap || 240));
          targets.push({ el: node, dir: spec.dir, delay: delay });
        });
      });

      if (!targets.length) return;

      var rect = triggerEl.getBoundingClientRect();
      var alreadyPassedOrVisible = rect.top < viewThreshold;
      if (alreadyPassedOrVisible) {
        triggerEl.setAttribute("data-scroll-triggered", "true");
        if (cfg.bgClass) triggerEl.classList.add("is-section-seen");
        return;
      }

      if (cfg.bgClass) triggerEl.classList.add("foh-reveal-bg");

      var preparedEls = targets.map(function (t) {
        t.el.classList.add("foh-reveal");
        if (t.dir === "left") t.el.classList.add("foh-reveal-left");
        else if (t.dir === "right") t.el.classList.add("foh-reveal-right");
        else if (t.dir === "scale") t.el.classList.add("foh-reveal-scale");
        if (t.delay > 0) t.el.style.setProperty("--foh-reveal-delay", String(t.delay) + "ms");
        return t.el;
      });

      boundGroups.push({ triggerEl: triggerEl, targets: preparedEls });
    });

    if (!boundGroups.length) return;

    document.documentElement.classList.add("foh-scroll-ready");

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        boundGroups.forEach(function (grp) {
          if (grp.triggerEl === entry.target) {
            playGroup(grp.triggerEl, grp.targets);
            observer.unobserve(grp.triggerEl);
          }
        });
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });

    boundGroups.forEach(function (grp) {
      observer.observe(grp.triggerEl);
    });

    function flushPassedGroups() {
      var cutoff = window.innerHeight * 0.96;
      boundGroups.forEach(function (grp) {
        if (grp.triggerEl.getAttribute("data-scroll-triggered") === "true") return;
        var rect = grp.triggerEl.getBoundingClientRect();
        if (rect.top <= cutoff) {
          playGroup(grp.triggerEl, grp.targets);
          observer.unobserve(grp.triggerEl);
        }
      });
    }

    var bento = document.getElementById("foh-bento-grid");
    if (bento) {
      bento.addEventListener("foh:slider-refresh", flushPassedGroups);
    }

    var flushTicking = false;
    window.addEventListener("scroll", function () {
      if (flushTicking) return;
      flushTicking = true;
      window.requestAnimationFrame(function () {
        flushTicking = false;
        flushPassedGroups();
      });
    }, { passive: true });

    document.querySelectorAll("a[href^='#']").forEach(function (anchor) {
      anchor.addEventListener("click", function () {
        window.setTimeout(flushPassedGroups, 320);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initScrollEffects();
    initSectionScrollAnimations();
    initMetricsCountUp();
    initNavPopovers();
    initMobileNav();
    initSearchFilter();
    initWhyFlipCards();
    initMobileSliders();
    initTestimonialsCarousel();
    initModals();
  });
})();
