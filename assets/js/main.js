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
        "Psychometric Testing, reference checks & candidate shortlisting",
      ],
      meta: "ISO 9001:2015 certified selection methodology · 5,000+ placements since 2006.",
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
        "Labour law compliance audits & separation management",
      ],
      meta: "Zero statutory surprises · Full confidentiality and monthly audit trails.",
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
        "Post-workshop workplace application toolkits",
      ],
      meta: "200+ training programmes delivered · Kampala Venue: 13th Floor, DTB Center.",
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
        "Bonus, incentive & commission scheme design",
      ],
      meta: "Built to pair directly with our SMART Tracker performance platform.",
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
        "Workload analysis & role clarity profiling",
      ],
      meta: "Tailored for NGOs, banks, parastatals, telecoms & growth enterprises.",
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
        "Department-level culture & retention risk reporting",
      ],
      meta: "Confidential benchmarking and practical manager action plans.",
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
        "Executive retreat facilitation & governance alignment",
      ],
      meta: "Led by senior Kampala management consultants serving East Africa.",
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
        "Objective audit trail linking appraisals to reward & coaching needs",
      ],
      meta: "Available for live walkthroughs with your HR & executive leadership team.",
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
        "Practical templates, peer exercises & post-session workplace application",
      ],
      meta: "200+ training programmes delivered across Uganda & East Africa.",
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
        "Integrates smoothly into quarterly reviews and annual performance appraisals",
      ],
      meta: "Available for organisational deployment across Uganda & East Africa.",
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
        "Dedicated shortlist presentation & placement onboarding support",
      ],
      meta: "ISO 9001:2015 certified recruitment process · 5,000+ placements since 2006.",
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
        "Structured scorecards for shortlisting & interview probing",
      ],
      meta: "Validated international testing batteries tailored for East African roles.",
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
        "Statutory labour compliance alignment & board-ready policy documentation",
      ],
      meta: "Practical, enforceable policies tailored to NGOs, parastatals, and corporates.",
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
        "Actionable staffing transition & cost-optimisation roadmap",
      ],
      meta: "Supports sustainable restructuring, expansion, and donor compliance reviews.",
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
        "Targeted leadership coaching & culture action plans",
      ],
      meta: "Actionable insight dashboards for boards, CEOs, and HR directors.",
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
        "Custom compensation reports for NGOs, financial services & corporates",
      ],
      meta: "Reliable local market reward intelligence supporting budget & retention decisions.",
    },
  };

  var JOB_OPENINGS = {
    "primary-head-teacher": {
      title: "Primary Head Teacher",
      org: "Hands for an African Child",
      location: "Bukomero, Kiboga",
      deadline: "31 December 2026",
      summary:
        "Lead academic operations, teacher supervision, and pupil safeguarding at Hands for an African Child primary school in Bukomero, Kiboga.",
      highlights: [
        "Full-time school leadership role based in Bukomero, Kiboga",
        "Curriculum delivery oversight, staff mentoring & parent engagement",
        "Applications reviewed on a rolling basis ahead of 31 Dec 2026",
      ],
    },
    "sales-representative": {
      title: "Sales Representative",
      org: "Future Options Consulting Ltd",
      location: "Kampala",
      deadline: "18 December 2026",
      summary:
        "Drive new client acquisition, manage structured commercial pipelines, and expand corporate accounts across Kampala.",
      highlights: [
        "Lead prospecting, client meetings & commercial proposal follow-up",
        "Collaborate with recruitment and training practice leads",
        "Submit CV & cover note on or before 18 Dec 2026",
      ],
    },
    "medical-sales-representative": {
      title: "Medical Sales Representative",
      org: "Future Options Consulting Ltd",
      location: "Kampala",
      deadline: "18 December 2026",
      summary:
        "Represent healthcare products and build strong relationships with hospitals, clinics, pharmacies, and medical specialists in Kampala.",
      highlights: [
        "Territory account coverage across health facilities in Uganda",
        "Product detailing, clinical stakeholder engagement & order follow-through",
        "Application deadline: 18 Dec 2026",
      ],
    },
    "cto-enterprise-solutions": {
      title: "Chief Technology and Enterprise Solutions Officer",
      org: "Future Options Consulting Ltd",
      location: "Kampala",
      deadline: "18 December 2026",
      summary:
        "Executive technology leadership role overseeing enterprise architecture, digital platforms, and scalable client solution delivery.",
      highlights: [
        "Lead engineering governance, enterprise systems & product strategy",
        "Partner with executive leadership on digital transformation initiatives",
        "Application deadline: 18 Dec 2026",
      ],
    },
  };

  var RESOURCE_ARTICLES = {
    "leader-culture": {
      date: "October 1, 2026",
      category: "Human Resource",
      title: "Six Ways Leaders Shape Organisational Culture",
      summary:
        "Organisational culture is shaped every day by what senior leaders model, communicate, tolerate, decide, enable, and reward—captured in the L-E-A-D-E-R framework.",
      points: [
        "L — Leadership: Setting the visible behavioural example leaders follow",
        "E — Expression: How leadership communicates expectations and invites open dialogue",
        "A — Acceptance: The everyday standards and behaviours leaders endorse or overlook",
        "D — Decisions, Enablers & Rewards: Resource choices, tools, and recognition systems that reinforce strategy",
      ],
    },
    "ai-readiness": {
      date: "May 22, 2026",
      category: "Human Resource",
      title: "How AI-ready are you? Or just AI-curious?",
      summary:
        "Moving beyond ad-hoc prompting requires assessing maturity across four organisational dimensions through Future Options' AI Readiness Matrix.",
      points: [
        "Stages: Explore -> Experiment -> Adopt -> Transform across the enterprise",
        "Strategy & Governance: Moving from informal curiosity to shared AI guardrails and policy",
        "People & Skills: Building AI literacy and capability through structured corporate training",
        "Process & Data: Embedding reliable workflows and clean data foundations",
      ],
    },
    "esg-hrm": {
      date: "April 20, 2026",
      category: "Human Resource",
      title: "ESG in Human Resource Management",
      summary:
        "Human Resources sits at the centre of credible ESG execution—turning Environmental, Social, and Governance commitments into measurable workplace practice.",
      points: [
        "Environmental (E): Sustainable workplace policies, green commuting, and hybrid efficiency",
        "Social (S): Fair remuneration, occupational health & safety (ISO 45001), inclusion, and learning",
        "Governance (G): Ethical compliance, transparent appraisal, and board-level people metrics",
      ],
    },
  };

  var MASTERCLASS_DETAILS = {
    "sales-bd": {
      kicker: "01 / Sales · 19 Feb 2027 · Featured",
      title: "Sales and Business Development Masterclass",
      summary:
        "Equip commercial leads and relationship managers to qualify high-value B2B & institutional accounts, structure consultative pipelines, and close multi-year contracts cleanly.",
      deliverables: [
        "Date & Venue: 19 February 2027 (1-Day Intensive) · 13th Floor, DTB Center, Kampala",
        "Investment: UGX 500,000 per participant (includes materials, worksheets & certificate)",
        "Modules: Account Qualification, Value Proposition Framing, Pipeline Discipline & Objection Handling",
        "Practical boardroom role-plays tailored for Ugandan banking, telecom, health & B2B sectors",
      ],
      externalUrl: "https://future-options-websites-site1html.vercel.app",
    },
    "ai-workplace": {
      kicker: "02 / Digital & AI · 26 Feb 2027",
      title: "Practical AI Skills for the Modern Workplace",
      summary:
        "Move from ad-hoc experimenting to safe, repeatable AI workflows for executive communication, board reporting, spreadsheet checks, and SOP preparation.",
      deliverables: [
        "Date & Venue: 26 February 2027 (1-Day Intensive · In-Person) · Kampala",
        "Investment: UGX 500,000 per participant (laptop lab exercises & prompt handbook included)",
        "Modules: Structured Prompting Frameworks, Confidentiality Guardrails & Data Privacy Habits",
        "Built specifically for HR, Finance, Operations, Program & Corporate Affairs professionals",
      ],
    },
    "management-supervisory": {
      kicker: "03 / Leadership · 19 Mar 2027",
      title: "Management and Supervisory Skills Development",
      summary:
        "Bridge the shift from technical contributor to confident people manager through objective task delegation, regular 1:1 coaching, and early performance reviews.",
      deliverables: [
        "Date & Venue: 19 March 2027 (1-Day Intensive · In-Person) · Kampala",
        "Investment: UGX 500,000 per participant (supervisor playbook & appraisal scripts included)",
        "Modules: Accountability Delegation, Difficult Conversations, Coaching & Probation Reviews",
        "Pairs seamlessly with Future Options SMART Goal Tracker methodology",
      ],
    },
    "effective-communication": {
      kicker: "04 / Communication · 26 Mar 2027",
      title: "Effective Workplace Communication",
      summary:
        "Sharpen executive memos, boardroom updates, cross-team alignment, and sensitive stakeholder conversations with structured clarity.",
      deliverables: [
        "Date & Venue: 26 March 2027 (1-Day Intensive · In-Person) · Kampala",
        "Investment: UGX 450,000 per participant (writing clinic & presentation toolkit included)",
        "Modules: Executive Pyramid Principle, Concise Emailing, Active Listening & Stakeholder Buy-In",
        "Practical communication simulations reviewed live by senior Kampala facilitators",
      ],
    },
  };

  function resolveMediaUrl(rawPath) {
    if (!rawPath) return "";
    var map = window.FO_WP_MEDIA || {};
    return map[rawPath] || rawPath;
  }

  function getConsultUrl(subject) {
    if (window.FO_CONSULT_URL && String(window.FO_CONSULT_URL).trim()) {
      return window.FO_CONSULT_URL.trim();
    }
    return (
      "mailto:info@futureoptions.org?subject=" +
      encodeURIComponent(
        subject || "Consultation Request - Future Options Consulting Ltd.",
      )
    );
  }

  function smoothScrollToTarget(target, offset) {
    if (target === null || target === undefined) return;
    if (window.__fohLenis && typeof window.__fohLenis.scrollTo === "function") {
      window.__fohLenis.scrollTo(target, {
        offset: offset != null ? offset : -86,
        duration: 1.05,
      });
    } else if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "smooth" });
    } else if (typeof target.scrollIntoView === "function") {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  /* ------------------------------------------------------------------------
     1. Split-Aperture Executive Preloader & SVG Calibration Dial
     ------------------------------------------------------------------------ */
  function initPreloader(onFinish) {
    var el = document.getElementById("foh-preloader");
    var pctEl = document.getElementById("foh-pre-pct");
    var arcEl = document.getElementById("foh-pre-arc");
    var dialLabelEl = document.getElementById("foh-pre-dial-label");
    var statusTextEl = document.getElementById("foh-pre-status-text");
    var circumference = 515.22;
    var stages = [
      "01 / EXECUTIVE SEARCH",
      "02 / HR OUTSOURCING & EOR",
      "03 / SMART GOAL TRACKER",
      "04 / ADVISORY SUITE READY"
    ];
    var reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var isEditor =
      document.body.classList.contains("elementor-editor-active") ||
      window.location.search.indexOf("elementor-preview=") !== -1;

    if (!el || isEditor) {
      if (el) el.classList.add("is-skipped");
      if (typeof onFinish === "function") onFinish();
      return;
    }

    if (reducedMotion) {
      el.classList.add("is-exiting", "is-done");
      if (typeof onFinish === "function") onFinish();
      window.setTimeout(function () {
        el.classList.add("is-skipped");
      }, 240);
      return;
    }

    var startTime = null;
    var minDuration = 780;
    var exiting = false;
    var resourcesReady = false;
    var heroFinished = false;
    var heroImg = document.querySelector(".foh-hero-backdrop img");

    function setProgressVisual(val) {
      if (pctEl) pctEl.textContent = val + "%";
      if (arcEl) {
        arcEl.style.strokeDashoffset = (circumference * (1 - val / 100)).toFixed(2);
      }
      if (statusTextEl) {
        var stageIdx = val < 30 ? 0 : val < 62 ? 1 : val < 92 ? 2 : 3;
        statusTextEl.textContent = stages[stageIdx];
      }
      if (dialLabelEl) {
        dialLabelEl.textContent = val >= 100 ? "READY" : "CALIBRATING";
      }
    }

    function markReady() {
      if (document.readyState === "complete" || heroFinished) {
        resourcesReady = true;
      }
    }

    if (heroImg) {
      if (heroImg.complete) {
        heroFinished = true;
      } else {
        heroImg.addEventListener("load", function () { heroFinished = true; markReady(); });
        heroImg.addEventListener("error", function () { heroFinished = true; markReady(); });
      }
    } else {
      heroFinished = true;
    }

    if (document.fonts && typeof document.fonts.ready === "object" && typeof document.fonts.ready.then === "function") {
      document.fonts.ready.then(function () { markReady(); });
    }
    window.addEventListener("load", function () {
      heroFinished = true;
      resourcesReady = true;
    });
    window.setTimeout(function () {
      resourcesReady = true;
    }, 960);

    function beginExit() {
      if (exiting) return;
      exiting = true;
      setProgressVisual(100);
      el.classList.add("is-ready");

      window.setTimeout(function () {
        el.classList.add("is-exiting");
        window.setTimeout(function () {
          el.classList.add("is-done");
          if (typeof onFinish === "function") {
            window.setTimeout(onFinish, 160);
          }
          window.setTimeout(function () {
            el.classList.add("is-skipped");
          }, 840);
        }, 180);
      }, 110);
    }

    function step(ts) {
      if (exiting) return;
      if (startTime === null) startTime = ts;
      var elapsed = ts - startTime;
      var p = Math.min(elapsed / minDuration, 1);
      var eased = 1 - Math.pow(1 - p, 2);
      var val = resourcesReady
        ? Math.round(eased * 100)
        : Math.min(88, Math.round(eased * 88));

      setProgressVisual(val);

      if (resourcesReady && p >= 1) {
        beginExit();
      } else {
        window.requestAnimationFrame(step);
      }
    }

    window.requestAnimationFrame(step);
    window.setTimeout(beginExit, 2400);
  }

  /* ------------------------------------------------------------------------
     2. Desktop Header Popovers (#foh-mega-menu, #foh-hotjobs-menu, #foh-products)
     ------------------------------------------------------------------------ */
  function initNavPopovers() {
    var configs = [
      {
        dropdownId: "foh-what-dropdown",
        triggerId: "foh-mega-trigger",
        menuId: "foh-mega-menu",
        caretId: "foh-mega-caret",
        minWidth: 992,
      },
      {
        dropdownId: "foh-hotjobs-dropdown",
        triggerId: "foh-hotjobs-trigger",
        menuId: "foh-hotjobs-menu",
        caretId: "foh-hotjobs-caret",
        minWidth: 992,
        linkPassThrough: true,
      },
      {
        dropdownId: "foh-products-dropdown",
        triggerId: "foh-products-trigger",
        menuId: "foh-products-menu",
        caretId: "foh-products-caret",
        minWidth: 1200,
      },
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

      var openTimer = null;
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
        if (openTimer) {
          clearTimeout(openTimer);
          openTimer = null;
        }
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
        window.requestAnimationFrame(alignCaret);
      }

      function scheduleOpen() {
        if (closeTimer) {
          clearTimeout(closeTimer);
          closeTimer = null;
        }
        if (!menu.hasAttribute("hidden")) return;
        if (openTimer) clearTimeout(openTimer);
        openTimer = setTimeout(openMenu, 160);
      }

      function scheduleClose() {
        if (openTimer) {
          clearTimeout(openTimer);
          openTimer = null;
        }
        if (closeTimer) clearTimeout(closeTimer);
        closeTimer = setTimeout(closeMenu, 140);
      }

      var ctrl = {
        dropdown: dropdown,
        trigger: trigger,
        menu: menu,
        minWidth: cfg.minWidth,
        close: closeMenu,
        align: alignCaret,
      };
      controllers.push(ctrl);

      dropdown.addEventListener("mouseenter", scheduleOpen);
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
        if (
          !ctrl.menu.hasAttribute("hidden") &&
          !ctrl.dropdown.contains(e.target)
        ) {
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
        if (window.innerWidth < ctrl.minWidth) ctrl.close();
        else if (!ctrl.menu.hasAttribute("hidden")) ctrl.align();
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Architectural Off-Canvas Drawer (Desktop 9-Dot & Mobile Trigger)
     ------------------------------------------------------------------------ */
  function initDrawerNav() {
    var toggle = document.getElementById("foh-mobile-toggle");
    var closeBtn = document.getElementById("foh-mobile-close");
    var menu = document.getElementById("foh-mobile-menu");
    var backdrop = document.getElementById("foh-drawer-backdrop");
    var modal = document.getElementById("foh-modal");
    if (!toggle || !menu) return;

    function openMenu() {
      menu.removeAttribute("hidden");
      if (backdrop) backdrop.removeAttribute("hidden");
      window.requestAnimationFrame(function () {
        menu.classList.add("is-open");
        if (backdrop) backdrop.classList.add("is-open");
      });
      toggle.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      if (window.__fohLenis) window.__fohLenis.stop();
      if (closeBtn) closeBtn.focus();
    }

    function closeMenu(shouldFocusToggle) {
      menu.classList.remove("is-open");
      if (backdrop) backdrop.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      if (!modal || modal.hasAttribute("hidden")) {
        document.body.style.overflow = "";
        if (window.__fohLenis) window.__fohLenis.start();
      }
      window.setTimeout(function () {
        if (!menu.classList.contains("is-open")) {
          menu.setAttribute("hidden", "");
          if (backdrop) backdrop.setAttribute("hidden", "");
        }
      }, 360);
      if (shouldFocusToggle) toggle.focus();
    }

    toggle.addEventListener("click", function () {
      if (menu.classList.contains("is-open")) closeMenu(false);
      else openMenu();
    });

    if (closeBtn)
      closeBtn.addEventListener("click", function () {
        closeMenu(true);
      });
    if (backdrop)
      backdrop.addEventListener("click", function () {
        closeMenu(false);
      });

    menu
      .querySelectorAll(".foh-mob-acc-btn[aria-controls]")
      .forEach(function (btn) {
        btn.addEventListener("click", function () {
          var panelId = btn.getAttribute("aria-controls");
          var panel = document.getElementById(panelId);
          if (!panel) return;
          var isOpen = btn.getAttribute("aria-expanded") === "true";

          menu
            .querySelectorAll(".foh-mob-acc-btn[aria-controls]")
            .forEach(function (other) {
              if (other !== btn) {
                other.setAttribute("aria-expanded", "false");
                var otherPanel = document.getElementById(
                  other.getAttribute("aria-controls"),
                );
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

    menu
      .querySelectorAll(
        "a, .foh-mob-sub-link, [data-upload-cv-trigger], [data-consult-trigger]",
      )
      .forEach(function (el) {
        el.addEventListener("click", function () {
          closeMenu(false);
        });
      });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) {
        closeMenu(true);
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Live Search Filter Across #smart-tracker + 7 Practices
     ------------------------------------------------------------------------ */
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
    var navSearchJump = document.getElementById("foh-nav-search-jump");
    if (!input || !grid) return;

    var cards = Array.prototype.slice.call(
      document.querySelectorAll(".foh-service-card"),
    );

    function applyFilter(scrollToGrid) {
      var raw = input.value.trim();
      var tokens = raw.toLowerCase().split(/\s+/).filter(Boolean);

      if (clearBtn) {
        if (raw.length > 0) clearBtn.removeAttribute("hidden");
        else clearBtn.setAttribute("hidden", "");
      }

      if (tokens.length === 0) {
        grid.classList.remove("is-filtering");
        cards.forEach(function (c) {
          c.classList.remove("is-hidden");
        });
        if (feedback) feedback.setAttribute("hidden", "");
        if (emptyState) emptyState.setAttribute("hidden", "");
        grid.dispatchEvent(new CustomEvent("foh:slider-refresh"));
        return;
      }

      grid.classList.add("is-filtering");
      var visible = 0;
      cards.forEach(function (card) {
        var haystack = (
          (card.getAttribute("data-keywords") || "") +
          " " +
          card.textContent
        ).toLowerCase();
        var match = tokens.every(function (t) {
          return haystack.indexOf(t) !== -1;
        });
        if (match) {
          card.classList.remove("is-hidden");
          visible += 1;
        } else {
          card.classList.add("is-hidden");
        }
      });

      if (feedback && status) {
        status.textContent =
          "Showing " +
          visible +
          (visible === 1 ? " matching solution" : " matching solutions") +
          ' for "' +
          raw +
          '"';
        feedback.removeAttribute("hidden");
      }

      if (emptyState) {
        if (visible === 0) emptyState.removeAttribute("hidden");
        else emptyState.setAttribute("hidden", "");
      }

      grid.dispatchEvent(new CustomEvent("foh:slider-refresh"));

      if (scrollToGrid) {
        var firstVisible = cards.find(function (c) {
          return !c.classList.contains("is-hidden");
        });
        var target =
          visible === 1 && firstVisible && firstVisible.id === "smart-tracker"
            ? firstVisible
            : document.getElementById("hr-tools") ||
              document.getElementById("what-we-do");
        smoothScrollToTarget(target, -92);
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

    if (navSearchJump) {
      navSearchJump.addEventListener("click", function () {
        smoothScrollToTarget(form, -140);
        window.setTimeout(function () {
          input.focus();
        }, 480);
      });
    }

    input.addEventListener("input", function () {
      applyFilter(false);
    });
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

  /* ------------------------------------------------------------------------
     5. Modals (Services, Jobs, Resources, CV Upload, Corporate Profile, Legal)
     ------------------------------------------------------------------------ */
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
      if (window.__fohLenis) window.__fohLenis.stop();
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      modal.setAttribute("hidden", "");
      document.body.style.overflow = "";
      if (window.__fohLenis) window.__fohLenis.start();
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

    function openServiceModal(key) {
      var data = PRACTICE_DETAILS[key];
      if (!data) return;

      var itemsHtml = data.deliverables
        .map(function (d) {
          return "<li>" + d + "</li>";
        })
        .join("");
      var isTracker = key === "smart-tracker";
      var actionLabel = isTracker
        ? "Request a Live Demo"
        : "Discuss This Service";
      var href =
        isTracker && window.FO_DEMO_URL
          ? window.FO_DEMO_URL
          : getConsultUrl("Inquiry: " + data.title);

      var bodyHtml =
        '<p class="foh-modal-desc">' +
        data.description +
        "</p>" +
        '<ul class="foh-modal-list">' +
        itemsHtml +
        "</ul>" +
        '<p class="foh-modal-meta">' +
        data.meta +
        "</p>" +
        '<div class="foh-modal-actions">' +
        '<a href="' +
        href +
        '" class="foh-btn foh-btn-primary">' +
        actionLabel +
        "</a>" +
        '<button type="button" class="foh-btn foh-btn-outline" data-modal-dismiss>Close</button>' +
        "</div>";

      openModal(data.kicker, data.title, bodyHtml);
      var dismissBtn = bodyEl.querySelector("[data-modal-dismiss]");
      if (dismissBtn) dismissBtn.addEventListener("click", closeModal);
    }

    function openMasterclassModal(key) {
      var mc = MASTERCLASS_DETAILS[key];
      if (!mc) return;

      var itemsHtml = mc.deliverables
        .map(function (d) {
          return "<li>" + d + "</li>";
        })
        .join("");
      var reserveHref = getConsultUrl("Masterclass Registration: " + mc.title);
      var extBtn = mc.externalUrl
        ? '<a href="' +
          mc.externalUrl +
          '" target="_blank" rel="noopener noreferrer" class="foh-btn foh-btn-outline">Open Programme Page</a>'
        : "";

      var bodyHtml =
        '<p class="foh-modal-desc">' +
        mc.summary +
        "</p>" +
        '<ul class="foh-modal-list">' +
        itemsHtml +
        "</ul>" +
        '<div class="foh-modal-actions">' +
        '<a href="' +
        reserveHref +
        '" class="foh-btn foh-btn-primary">Reserve Seat / Inquire</a>' +
        extBtn +
        '<button type="button" class="foh-btn foh-btn-outline" data-modal-dismiss>Close</button>' +
        "</div>";

      openModal(mc.kicker, mc.title, bodyHtml);
      var dismissBtn = bodyEl.querySelector("[data-modal-dismiss]");
      if (dismissBtn) dismissBtn.addEventListener("click", closeModal);
    }

    document.querySelectorAll("[data-open-service]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        openServiceModal(btn.getAttribute("data-open-service"));
      });
    });

    document
      .querySelectorAll("#foh-bento-grid .foh-card[data-service-id]")
      .forEach(function (card) {
        card.addEventListener("click", function (e) {
          if (e.target.closest("a, [data-open-service]")) return;
          openServiceModal(card.getAttribute("data-service-id"));
        });
        card.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            if (e.target.closest("a, button")) return;
            e.preventDefault();
            openServiceModal(card.getAttribute("data-service-id"));
          }
        });
      });

    document
      .querySelectorAll("button[data-open-masterclass]")
      .forEach(function (btn) {
        btn.addEventListener("click", function (e) {
          e.stopPropagation();
          openMasterclassModal(btn.getAttribute("data-open-masterclass"));
        });
      });

    document
      .querySelectorAll(".foh-mc-card[data-open-masterclass]")
      .forEach(function (card) {
        card.addEventListener("click", function (e) {
          if (e.target.closest("a, button")) return;
          openMasterclassModal(card.getAttribute("data-open-masterclass"));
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
          '<a href="' +
          getConsultUrl(
            "Discovery Session Request - Future Options Consulting Ltd.",
          ) +
          '" class="foh-btn foh-btn-primary">Email Senior Consultants</a>' +
          '<button type="button" class="foh-btn foh-btn-outline" data-modal-dismiss>Close</button>' +
          "</div>";

        openModal(
          "Book a Consultation",
          "Schedule a 30-Minute Discovery Session",
          bodyHtml,
        );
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
          '<a href="' +
          getConsultUrl("Request: Future Options Corporate Profile PDF") +
          '" class="foh-btn foh-btn-primary">Request Profile PDF via Email</a>' +
          '<button type="button" class="foh-btn foh-btn-outline" data-modal-dismiss>Close</button>' +
          "</div>";

        openModal(
          "Corporate Capability Profile",
          "Future Options Consulting Ltd.",
          bodyHtml,
        );
        var dismissBtn = bodyEl.querySelector("[data-modal-dismiss]");
        if (dismissBtn) dismissBtn.addEventListener("click", closeModal);
      });
    }

    document.querySelectorAll("[data-open-job]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-open-job");
        var job = JOB_OPENINGS[key];
        if (!job) return;

        var itemsHtml = job.highlights
          .map(function (h) {
            return "<li>" + h + "</li>";
          })
          .join("");
        var applyHref =
          window.FO_JOBS_URL && String(window.FO_JOBS_URL).trim()
            ? window.FO_JOBS_URL.trim()
            : getConsultUrl(
                "Job Application: " + job.title + " (" + job.org + ")",
              );

        var bodyHtml =
          '<p class="foh-modal-desc">' +
          job.summary +
          "</p>" +
          '<ul class="foh-modal-list">' +
          "<li><strong>Employer:</strong> " +
          job.org +
          "</li>" +
          "<li><strong>Location:</strong> " +
          job.location +
          "</li>" +
          "<li><strong>Deadline:</strong> " +
          job.deadline +
          "</li>" +
          itemsHtml +
          "</ul>" +
          '<div class="foh-modal-actions">' +
          '<a href="' +
          applyHref +
          '" class="foh-btn foh-btn-primary">Apply / Inquire Now</a>' +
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
            fileHint.textContent =
              "Accepted formats: .pdf, .doc, .docx (up to 5 MB)";
            fileHint.className = "foh-cv-drop-hint";
          }
        });
      }

      if (form) {
        form.addEventListener("submit", function (e) {
          e.preventDefault();
          var name = (bodyEl.querySelector("#foh-cv-name").value || "").trim();
          var email = (
            bodyEl.querySelector("#foh-cv-email").value || ""
          ).trim();
          var phone = (
            bodyEl.querySelector("#foh-cv-phone").value || ""
          ).trim();
          var field = (bodyEl.querySelector("#foh-cv-role").value || "").trim();
          var file = fileInput && fileInput.files ? fileInput.files[0] : null;

          function showErr(msg) {
            errorBox.textContent = msg;
            errorBox.removeAttribute("hidden");
          }

          if (!name || !email || !phone || !field) {
            showErr(
              "Please complete your name, email, phone number, and primary career field.",
            );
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
            var mailHref = getConsultUrl(
              "CV Submission: " + name + " (" + field + ")",
            );
            bodyEl.innerHTML =
              '<div class="foh-cv-success">' +
              "<strong>CV Details Recorded for " +
              escapeHtml(name) +
              "</strong>" +
              "<span>File ready: <strong>" +
              escapeHtml(file.name) +
              "</strong> · Primary Field: " +
              escapeHtml(field) +
              "</span>" +
              "<span>Our Kampala recruitment desk reviews submissions for active Hot Jobs and upcoming mandates. You can also send your file directly via email below.</span>" +
              "</div>" +
              '<div class="foh-modal-actions">' +
              '<a href="' +
              mailHref +
              '" class="foh-btn foh-btn-primary">Send Copy to info@futureoptions.org</a>' +
              '<button type="button" class="foh-btn foh-btn-outline" data-modal-dismiss>Close</button>' +
              "</div>";
            var doneClose = bodyEl.querySelector("[data-modal-dismiss]");
            if (doneClose) doneClose.addEventListener("click", closeModal);
          }

          if (
            window.FO_CV_UPLOAD_ENDPOINT &&
            String(window.FO_CV_UPLOAD_ENDPOINT).trim() &&
            typeof FormData === "function"
          ) {
            var fd = new FormData(form);
            fetch(window.FO_CV_UPLOAD_ENDPOINT.trim(), {
              method: "POST",
              body: fd,
            })
              .then(renderSuccess)
              .catch(renderSuccess);
          } else {
            renderSuccess();
          }
        });
      }
    }

    document
      .querySelectorAll("[data-upload-cv-trigger], [data-candidate-register]")
      .forEach(function (btn) {
        btn.addEventListener("click", openUploadCvModal);
      });

    document
      .querySelectorAll("[data-more-jobs-trigger]")
      .forEach(function (btn) {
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
            '<a href="' +
            getConsultUrl("Jobs Portal & Vacancy Inquiry") +
            '" class="foh-btn foh-btn-primary">Request Full Vacancy List</a>' +
            '<button type="button" class="foh-btn foh-btn-outline" data-modal-dismiss>Close</button>' +
            "</div>";

          openModal(
            "East Africa Careers",
            "Active Job Opportunities",
            bodyHtml,
          );
          var dismissBtn = bodyEl.querySelector("[data-modal-dismiss]");
          if (dismissBtn) dismissBtn.addEventListener("click", closeModal);
        });
      });

    document.querySelectorAll("[data-open-resource]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-open-resource");
        var article = RESOURCE_ARTICLES[key];
        if (!article) return;

        var itemsHtml = article.points
          .map(function (pt) {
            return "<li>" + pt + "</li>";
          })
          .join("");
        var href =
          window.FO_RESOURCES_URL && String(window.FO_RESOURCES_URL).trim()
            ? window.FO_RESOURCES_URL.trim()
            : getConsultUrl("Resource Brief Inquiry: " + article.title);

        var bodyHtml =
          '<p class="foh-modal-desc">' +
          article.summary +
          "</p>" +
          '<ul class="foh-modal-list">' +
          itemsHtml +
          "</ul>" +
          '<p class="foh-modal-meta">Published ' +
          article.date +
          " · Category: " +
          article.category +
          "</p>" +
          '<div class="foh-modal-actions">' +
          '<a href="' +
          href +
          '" class="foh-btn foh-btn-primary">Discuss With Our Consultants</a>' +
          '<button type="button" class="foh-btn foh-btn-outline" data-modal-dismiss>Close</button>' +
          "</div>";

        openModal(
          article.category + " · " + article.date,
          article.title,
          bodyHtml,
        );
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
          '<a href="' +
          getConsultUrl("Request: HR Insights & Resource Library") +
          '" class="foh-btn foh-btn-primary">Request Full Insights Archive</a>' +
          '<button type="button" class="foh-btn foh-btn-outline" data-modal-dismiss>Close</button>' +
          "</div>";

        openModal(
          "Insights & Publications",
          "Future Options Resources",
          bodyHtml,
        );
        var dismissBtn = bodyEl.querySelector("[data-modal-dismiss]");
        if (dismissBtn) dismissBtn.addEventListener("click", closeModal);
      });
    });

    var POLICY_NOTICES = {
      privacy: {
        title: "Privacy Policy",
        kicker: "Legal & Compliance",
        summary:
          "Future Options Consulting Limited is committed to safeguarding personal and candidate information processed across recruitment, psychometric assessment, HR outsourcing, and advisory engagements in accordance with the Data Protection and Privacy Act (Uganda).",
        bullets: [
          "Candidate CVs and assessment data are used strictly for agreed recruitment and HR consulting processes.",
          "Payroll and Employee-of-Record records are handled under strict confidentiality and statutory compliance controls.",
          "For data access or removal inquiries, email info@futureoptions.org.",
        ],
      },
      "data-protection": {
        title: "Data Protection & Privacy Compliance",
        kicker: "Regulatory Governance",
        summary:
          "As an ISO 9001:2015, ISO 14001:2015 and ISO 45001:2018 certified consultancy, Future Options maintains structured technical and organisational safeguards for client, employee, and candidate data.",
        bullets: [
          "Registered and operating in strict compliance with the Data Protection and Privacy Act, 2019 (Uganda) and East African statutory obligations.",
          "Role-based access control and confidential encryption across payroll, psychometric assessment, and background verification workflows.",
          "Subject access, correction, and deletion requests are processed within statutory timelines via info@futureoptions.org.",
        ],
      },
      terms: {
        title: "Terms & Conditions",
        kicker: "Legal & Compliance",
        summary:
          "Use of this website, training registration portals, and published advisory insights is governed by Future Options Consulting Limited standard service conditions.",
        bullets: [
          "Consulting scopes, SLA deliverables, and training cohort fees are confirmed in writing prior to engagement commencement.",
          "All psychometric tools, FO Goal Tracker frameworks, and course materials remain the intellectual property of Future Options.",
          "Disputes or clarifications relating to website information are governed under the laws of the Republic of Uganda.",
        ],
      },
      contract: {
        title: "Client Contract & Engagement Details",
        kicker: "Commercial Terms",
        summary:
          "Every corporate mandate, executive search retainer, HR outsourcing contract, and Employer-of-Record arrangement is backed by a transparent Master Service Agreement.",
        bullets: [
          "Clearly defined scope of work, turnaround SLAs, statutory remittance schedules, and replacement guarantees.",
          "Dedicated engagement lead at 13th Floor, DTB Center, Kampala Road, Kampala.",
          "Request a sample Master Service Agreement or vendor onboarding pack via info@futureoptions.org.",
        ],
      },
      cookies: {
        title: "Cookie Notice",
        kicker: "Legal & Compliance",
        summary:
          "This website is engineered for minimal technical footprint, storing no intrusive third-party advertising trackers.",
        bullets: [
          "Essential browser state only (such as accessible dialog focus and UI interactions).",
          "No third-party marketing trackers are bundled inside the static codebase.",
          "Questions regarding website data practices may be directed to info@futureoptions.org.",
        ],
      },
    };

    document.querySelectorAll("[data-open-policy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-open-policy");
        if (
          key === "privacy" &&
          window.FO_PRIVACY_URL &&
          String(window.FO_PRIVACY_URL).trim()
        ) {
          window.location.href = window.FO_PRIVACY_URL.trim();
          return;
        }
        if (
          key === "cookies" &&
          window.FO_COOKIES_URL &&
          String(window.FO_COOKIES_URL).trim()
        ) {
          window.location.href = window.FO_COOKIES_URL.trim();
          return;
        }
        var doc = POLICY_NOTICES[key];
        if (!doc) return;
        var itemsHtml = doc.bullets
          .map(function (b) {
            return "<li>" + b + "</li>";
          })
          .join("");
        var bodyHtml =
          '<p class="foh-modal-desc">' +
          doc.summary +
          "</p>" +
          '<ul class="foh-modal-list">' +
          itemsHtml +
          "</ul>" +
          '<div class="foh-modal-actions">' +
          '<button type="button" class="foh-btn foh-btn-primary" data-modal-dismiss>Close</button>' +
          "</div>";

        openModal(doc.kicker, doc.title, bodyHtml);
        var dismissBtn = bodyEl.querySelector("[data-modal-dismiss]");
        if (dismissBtn) dismissBtn.addEventListener("click", closeModal);
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. CountUp Metrics Interpolation
     ------------------------------------------------------------------------ */
  function initMetricsCountUp() {
    var items = document.querySelectorAll("[data-count-target]");
    if (!items.length) return;
    var reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function formatValue(num, decimals, suffix) {
      if (decimals > 0) return num.toFixed(decimals) + (suffix || "");
      return Math.round(num).toLocaleString("en-US") + (suffix || "");
    }

    function animateItem(el, delayMs) {
      if (el.getAttribute("data-counted") === "true") return;
      el.setAttribute("data-counted", "true");
      var target = parseFloat(el.getAttribute("data-count-target"));
      var decimals = parseInt(
        el.getAttribute("data-count-decimals") || "0",
        10,
      );
      var suffix = el.getAttribute("data-count-suffix") || "";
      if (isNaN(target)) return;

      if (reducedMotion || typeof window.requestAnimationFrame !== "function") {
        el.textContent = formatValue(target, decimals, suffix);
        return;
      }

      var duration = 1250;
      var startTime = null;
      el.textContent = formatValue(0, decimals, suffix);

      function step(ts) {
        if (startTime === null) startTime = ts;
        var progress = Math.min((ts - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = formatValue(target * eased, decimals, suffix);
        if (progress < 1) window.requestAnimationFrame(step);
        else el.textContent = formatValue(target, decimals, suffix);
      }

      if (delayMs && delayMs > 0)
        window.setTimeout(function () {
          window.requestAnimationFrame(step);
        }, delayMs);
      else window.requestAnimationFrame(step);
    }

    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              animateItem(entry.target, 0);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 },
      );

      items.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom >= 0)
          animateItem(el, 220);
        else observer.observe(el);
      });
    } else {
      items.forEach(function (el) {
        animateItem(el, 0);
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. Morphing Capsule Scroll State + Trajectory Fallback + Anchor Links
     ------------------------------------------------------------------------ */
  function initScrollEffects() {
    var topbar = document.getElementById("foh-topbar");
    var progressBar = document.getElementById("foh-scroll-progress");
    var backTopBtn = document.getElementById("foh-back-top");
    var navLinks = Array.prototype.slice.call(
      document.querySelectorAll(".foh-nav-link[href^='#']"),
    );

    var spyTargets = navLinks
      .map(function (link) {
        var id = link.getAttribute("href").slice(1);
        var target = document.getElementById(id);
        return target ? { link: link, target: target } : null;
      })
      .filter(Boolean)
      .sort(function (a, b) {
        return (
          a.target.getBoundingClientRect().top -
          b.target.getBoundingClientRect().top
        );
      });

    var ticking = false;

    function updateOnScroll() {
      ticking = false;
      var scrollY = window.scrollY || window.pageYOffset || 0;
      var docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      var pct =
        docHeight > 0
          ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100))
          : 0;

      if (topbar) {
        if (scrollY > 56) topbar.classList.add("is-scrolled");
        else if (scrollY < 24) topbar.classList.remove("is-scrolled");
      }

      if (progressBar) progressBar.style.width = pct.toFixed(1) + "%";

      if (backTopBtn) {
        if (scrollY > 460) backTopBtn.removeAttribute("hidden");
        else backTopBtn.setAttribute("hidden", "");
      }

      if (spyTargets.length) {
        var activeItem = null;
        spyTargets.forEach(function (item) {
          if (item.target.getBoundingClientRect().top <= 175) activeItem = item;
        });
        navLinks.forEach(function (l) {
          l.classList.remove("is-active");
        });
        if (activeItem) activeItem.link.classList.add("is-active");
      }
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateOnScroll);
        }
      },
      { passive: true },
    );
    updateOnScroll();

    if (backTopBtn) {
      backTopBtn.addEventListener("click", function () {
        if (
          window.__fohLenis &&
          typeof window.__fohLenis.scrollTo === "function"
        ) {
          window.__fohLenis.scrollTo(0, { duration: 1.15 });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    }

    document.querySelectorAll("a[href^='#']").forEach(function (anchor) {
      anchor.addEventListener("click", function (e) {
        var id = anchor.getAttribute("href").slice(1);
        if (!id || id === "top") {
          e.preventDefault();
          smoothScrollToTarget(0, 0);
          return;
        }
        var targetEl = document.getElementById(id);
        if (targetEl) {
          e.preventDefault();
          smoothScrollToTarget(
            targetEl === document.body ? 0 : targetEl,
            targetEl === document.body ? 0 : -86,
          );
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Sticky HR Tools Dual-Buffer Crossfade Switcher + Interactive Cascade
     ------------------------------------------------------------------------ */
  function initStickyPracticesAndCascade() {
    var cascadeSteps = Array.prototype.slice.call(
      document.querySelectorAll(".foh-cascade-step"),
    );
    cascadeSteps.forEach(function (step) {
      function activate() {
        cascadeSteps.forEach(function (s) {
          s.classList.remove("is-active");
        });
        step.classList.add("is-active");
      }
      step.addEventListener("mouseenter", activate);
      step.addEventListener("focus", activate);
      step.addEventListener("click", activate);
    });

    var imgA = document.getElementById("foh-tools-img-a");
    var imgB = document.getElementById("foh-tools-img-b");
    var previewTitle = document.getElementById("foh-tools-preview-title");
    var previewBadge = document.getElementById("foh-tools-index-badge");
    var previewCta = document.getElementById("foh-tools-preview-cta");
    var cards = Array.prototype.slice.call(
      document.querySelectorAll("#foh-bento-grid .foh-card"),
    );
    if (!cards.length) return;

    var activeBuffer = "a";
    var currentServiceId = cards[0].getAttribute("data-service-id") || "";
    var swapToken = 0;
    var fadeTimer = null;
    var preloadCache = {};

    cards.forEach(function (c) {
      var raw = c.getAttribute("data-preview-img");
      var resolved = resolveMediaUrl(raw);
      if (resolved && !preloadCache[resolved]) {
        var pre = new window.Image();
        pre.src = resolved;
        if (typeof pre.decode === "function") {
          pre.decode().catch(function () {});
        }
        preloadCache[resolved] = pre;
      }
    });

    function runCrossfade(resolvedUrl) {
      if (!imgA || !imgB || !resolvedUrl) return;
      var currentImg = activeBuffer === "a" ? imgA : imgB;
      var nextImg = activeBuffer === "a" ? imgB : imgA;
      if (currentImg.getAttribute("src") === resolvedUrl) return;

      swapToken += 1;
      var token = swapToken;
      if (fadeTimer) {
        clearTimeout(fadeTimer);
        fadeTimer = null;
      }

      function beginVeilTransition() {
        if (token !== swapToken) return;

        currentImg.classList.remove("is-instant", "is-active");
        currentImg.classList.add("is-underlay");

        nextImg.classList.add("is-instant");
        nextImg.classList.remove("is-underlay", "is-active");
        if (nextImg.getAttribute("src") !== resolvedUrl) {
          nextImg.setAttribute("src", resolvedUrl);
        }
        void nextImg.offsetWidth;
        nextImg.classList.remove("is-instant");

        window.requestAnimationFrame(function () {
          if (token !== swapToken) return;
          nextImg.classList.add("is-active");
          activeBuffer = activeBuffer === "a" ? "b" : "a";

          fadeTimer = window.setTimeout(function () {
            if (token !== swapToken) return;
            currentImg.classList.add("is-instant");
            currentImg.classList.remove("is-underlay", "is-active");
            void currentImg.offsetWidth;
            currentImg.classList.remove("is-instant");
          }, 640);
        });
      }

      var loader = preloadCache[resolvedUrl];
      if (loader && loader.complete && loader.naturalWidth > 0) {
        if (typeof loader.decode === "function") {
          loader.decode().then(beginVeilTransition).catch(beginVeilTransition);
        } else {
          beginVeilTransition();
        }
      } else {
        var temp = new window.Image();
        temp.onload = function () {
          preloadCache[resolvedUrl] = temp;
          if (typeof temp.decode === "function") {
            temp.decode().then(beginVeilTransition).catch(beginVeilTransition);
          } else {
            beginVeilTransition();
          }
        };
        temp.onerror = beginVeilTransition;
        temp.src = resolvedUrl;
      }
    }

    function crossfadeTo(resolvedUrl) {
      runCrossfade(resolvedUrl);
    }

    function activateCard(card) {
      var serviceId = card.getAttribute("data-service-id") || "";
      cards.forEach(function (c) {
        c.classList.remove("is-focus-card");
      });
      card.classList.add("is-focus-card");

      if (previewCta && serviceId) {
        previewCta.setAttribute("data-open-service", serviceId);
      }

      var title = card.getAttribute("data-preview-title");
      var idx = card.getAttribute("data-index");
      if (previewTitle && title) previewTitle.textContent = title;
      if (previewBadge && idx) previewBadge.textContent = idx;

      if (serviceId !== currentServiceId) {
        currentServiceId = serviceId;
        var img = card.getAttribute("data-preview-img");
        if (img) crossfadeTo(resolveMediaUrl(img));
      }
    }

    cards.forEach(function (card) {
      card.addEventListener("mouseenter", function () {
        activateCard(card);
      });
      card.addEventListener("focusin", function () {
        activateCard(card);
      });
    });

    if ("IntersectionObserver" in window && window.innerWidth >= 992) {
      var obs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (
              entry.isIntersecting &&
              !entry.target.classList.contains("is-hidden")
            ) {
              activateCard(entry.target);
            }
          });
        },
        { rootMargin: "-32% 0px -46% 0px", threshold: 0.08 },
      );

      cards.forEach(function (c) {
        obs.observe(c);
      });
    }
  }

  /* ------------------------------------------------------------------------
     9. Testimonials Carousel (Swiper 11 + Native Transform Fallback)
     ------------------------------------------------------------------------ */
  function initTestimonialsCarousel() {
    var viewport = document.getElementById("foh-reviews-viewport");
    var track = document.getElementById("foh-reviews-track");
    var prevBtn = document.getElementById("foh-rev-prev");
    var nextBtn = document.getElementById("foh-rev-next");
    var progress = document.getElementById("foh-rev-progress");
    var counter = document.getElementById("foh-rev-counter");
    if (!viewport || !track) return;

    var cards = Array.prototype.slice.call(
      track.querySelectorAll(".foh-review-card"),
    );
    if (!cards.length) return;

    if (typeof window.Swiper === "function") {
      function updateSwMeta(instance) {
        var s = instance || swInstance;
        var visible = window.innerWidth >= 720 ? 2 : 1;
        var total = Math.max(1, cards.length - visible + 1);
        var activeIdx = s && typeof s.activeIndex === "number" ? s.activeIndex : 0;
        var current = Math.min(total, Math.max(1, activeIdx + 1));
        if (counter) counter.textContent = current + "/" + total;
        if (progress)
          progress.style.width = ((current / total) * 100).toFixed(1) + "%";
      }

      var swInstance = null;
      swInstance = new window.Swiper(viewport, {
        slidesPerView: 1,
        slidesPerGroup: 1,
        spaceBetween: 18,
        speed: 620,
        grabCursor: true,
        rewind: true,
        watchOverflow: false,
        breakpoints: {
          720: { slidesPerView: 2, spaceBetween: 18 },
        },
        navigation: {
          prevEl: prevBtn,
          nextEl: nextBtn,
        },
        on: {
          init: function () { updateSwMeta(this); },
          slideChange: function () { updateSwMeta(this); },
          slideChangeTransitionEnd: function () { updateSwMeta(this); },
          resize: function () { updateSwMeta(this); },
        },
      });

      updateSwMeta(swInstance);
      return;
    }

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
      var gap = parseFloat(window.getComputedStyle(track).columnGap) || 18;
      track.style.transform =
        "translate3d(" + -(index * (cardWidth + gap)).toFixed(2) + "px, 0, 0)";
      if (counter) counter.textContent = index + 1 + "/" + totalPositions;
      if (progress)
        progress.style.width =
          (((index + 1) / totalPositions) * 100).toFixed(1) + "%";
    }

    if (prevBtn)
      prevBtn.addEventListener("click", function () {
        var totalPositions = Math.max(1, cards.length - getVisibleCount() + 1);
        index = index <= 0 ? totalPositions - 1 : index - 1;
        updateCarousel();
      });

    if (nextBtn)
      nextBtn.addEventListener("click", function () {
        var totalPositions = Math.max(1, cards.length - getVisibleCount() + 1);
        index = index >= totalPositions - 1 ? 0 : index + 1;
        updateCarousel();
      });

    window.addEventListener("resize", updateCarousel);
    updateCarousel();
  }

  /* ------------------------------------------------------------------------
     10. Mobile Snap Sliders
     ------------------------------------------------------------------------ */
  function bindHorizontalSlider(cfg) {
    var track = document.getElementById(cfg.trackId);
    var bar = document.getElementById(cfg.barId);
    var counter = document.getElementById(cfg.counterId);
    var prevBtn = document.getElementById(cfg.prevId);
    var nextBtn = document.getElementById(cfg.nextId);
    if (!track || !bar) return;

    var rafId = null;
    function getVisibleItems() {
      return Array.prototype.slice
        .call(track.querySelectorAll(cfg.itemSelector))
        .filter(function (el) {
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
      var idx = Math.min(
        items.length - 1,
        Math.max(0, Math.round(track.scrollLeft / getStep())),
      );
      if (counter)
        counter.textContent = String(idx + 1) + " / " + String(items.length);
    }

    if (prevBtn)
      prevBtn.addEventListener("click", function () {
        if (track.scrollLeft <= 4)
          track.scrollTo({ left: track.scrollWidth, behavior: "smooth" });
        else track.scrollBy({ left: -getStep(), behavior: "smooth" });
      });

    if (nextBtn)
      nextBtn.addEventListener("click", function () {
        if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 8)
          track.scrollTo({ left: 0, behavior: "smooth" });
        else track.scrollBy({ left: getStep(), behavior: "smooth" });
      });

    track.addEventListener(
      "scroll",
      function () {
        if (rafId) return;
        rafId = window.requestAnimationFrame(function () {
          rafId = null;
          updateCounter();
        });
      },
      { passive: true },
    );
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
        itemSelector: ".foh-card",
      },
      {
        trackId: "foh-mc-grid",
        barId: "foh-mc-slider-bar",
        counterId: "foh-mc-counter",
        prevId: "foh-mc-prev",
        nextId: "foh-mc-next",
        itemSelector: ".foh-mc-card",
      },
      {
        trackId: "foh-clients-grid",
        barId: "foh-clients-slider-bar",
        counterId: "foh-clients-counter",
        prevId: "foh-clients-prev",
        nextId: "foh-clients-next",
        itemSelector: ".foh-client-tile",
      },
    ].forEach(bindHorizontalSlider);
  }

  /* ------------------------------------------------------------------------
     11. Wide 320px Multi-Letter Cursor Spotlight on Footer Wordmark + Quick Inquiry
     ------------------------------------------------------------------------ */
  function initFooterSpotlight() {
    var inquiryForm = document.getElementById("foh-footer-inquiry-form");
    var inquiryInput = document.getElementById("foh-footer-email-input");
    var inquiryFeedback = document.getElementById("foh-footer-inquiry-feedback");
    if (inquiryForm && inquiryInput) {
      inquiryForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var email = (inquiryInput.value || "").trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          if (inquiryFeedback) inquiryFeedback.textContent = "Please enter a valid work email address.";
          inquiryInput.focus();
          return;
        }
        if (inquiryFeedback) {
          inquiryFeedback.textContent = "Prepared inquiry for " + email + " — opening consultation email.";
        }
        window.location.href = getConsultUrl("Advisory Updates & 2027 Training Calendar Request (" + email + ")");
        inquiryInput.value = "";
      });
    }

    var wrap = document.getElementById("foh-footer-spotlight");
    var stage = wrap ? wrap.querySelector(".foh-footer-wordmark-stage") : null;
    if (!wrap || !stage) return;

    var reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    var targetX = stage.clientWidth * 0.5;
    var targetY = stage.clientHeight * 0.5;
    var curX = targetX;
    var curY = targetY;
    var rafActive = false;

    function tick() {
      curX += (targetX - curX) * 0.16;
      curY += (targetY - curY) * 0.16;
      stage.style.setProperty("--foh-mx", curX.toFixed(1) + "px");
      stage.style.setProperty("--foh-my", curY.toFixed(1) + "px");
      if (Math.abs(targetX - curX) > 0.4 || Math.abs(targetY - curY) > 0.4) {
        window.requestAnimationFrame(tick);
      } else {
        rafActive = false;
      }
    }

    function updateCoords(e) {
      var rect = stage.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      if (!rafActive) {
        rafActive = true;
        window.requestAnimationFrame(tick);
      }
    }

    wrap.addEventListener("mouseenter", function (e) {
      wrap.classList.add("is-glowing");
      updateCoords(e);
    });
    wrap.addEventListener("mousemove", updateCoords);
    wrap.addEventListener("mouseleave", function () {
      wrap.classList.remove("is-glowing");
    });
  }

  /* ------------------------------------------------------------------------
     12. Unified Lenis Smooth Inertia + GSAP ScrollTrigger Ticker Sync
     ------------------------------------------------------------------------ */
  function initSmoothLenis() {
    if (typeof window.Lenis !== "function") return null;
    try {
      var lenis = new window.Lenis({
        lerp: 0.085,
        smoothWheel: true,
        smoothTouch: false,
        wheelMultiplier: 1.0,
        touchMultiplier: 1.5,
      });
      window.__fohLenis = lenis;

      if (window.gsap && typeof window.gsap.ticker === "object") {
        if (window.ScrollTrigger) {
          lenis.on("scroll", window.ScrollTrigger.update);
        }
        window.gsap.ticker.add(function (time) {
          lenis.raf(time * 1000);
        });
        window.gsap.ticker.lagSmoothing(0);
      } else {
        var raf = function (time) {
          lenis.raf(time);
          window.requestAnimationFrame(raf);
        };
        window.requestAnimationFrame(raf);
      }

      if (typeof window.ResizeObserver === "function" && document.body) {
        var ro = new window.ResizeObserver(function () {
          lenis.resize();
          if (window.ScrollTrigger) window.ScrollTrigger.refresh();
        });
        ro.observe(document.body);
      }

      window.addEventListener("load", function () {
        lenis.resize();
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      });

      return lenis;
    } catch (_err) {
      return null;
    }
  }

  function initGraceChoreography(preloaderReadyPromise) {
    initSmoothLenis();

    var reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      initSectionScrollAnimations();
      return;
    }

    if (
      typeof window.gsap === "function" &&
      typeof window.ScrollTrigger === "function"
    ) {
      var gsap = window.gsap;
      var ScrollTrigger = window.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      preloaderReadyPromise.then(function () {
        gsap.fromTo(
          ".foh-hero-line-inner",
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.78,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
        );
        gsap.fromTo(
          ".foh-hero-backdrop img",
          { scale: 1.07 },
          {
            scale: 1,
            duration: 1.15,
            ease: "power2.out",
            clearProps: "transform",
          },
        );
        ScrollTrigger.refresh();
      });

      gsap.fromTo(
        ".foh-hero-backdrop",
        { yPercent: -6 },
        {
          yPercent: 8,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: ".foh-hero",
            start: "top top",
            end: "bottom top",
            scrub: 1.15,
            invalidateOnRefresh: true,
          },
        },
      );

      gsap.to(".foh-hero-stage-top", {
        y: -12,
        ease: "none",
        force3D: true,
        scrollTrigger: {
          trigger: ".foh-hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".foh-hero-search-dock", {
        y: -8,
        ease: "none",
        force3D: true,
        scrollTrigger: {
          trigger: ".foh-hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".foh-who-frame img", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: "#company-profile",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".foh-jobs-bg", {
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: "#job-opportunities",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.fromTo(
        "#testimonials .foh-reviews-layout",
        { y: 34 },
        {
          y: -22,
          ease: "none",
          scrollTrigger: {
            trigger: "#testimonials",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.9,
          },
        },
      );

      var trajFill = document.getElementById("foh-traj-fill");
      var trajMarker = document.getElementById("foh-traj-marker");
      if (trajFill && trajMarker) {
        gsap.fromTo(
          [trajFill, trajMarker],
          {
            width: function (i) {
              return i === 0 ? "18%" : undefined;
            },
            left: function (i) {
              return i === 1 ? "18%" : undefined;
            },
          },
          {
            width: function (i) {
              return i === 0 ? "100%" : undefined;
            },
            left: function (i) {
              return i === 1 ? "100%" : undefined;
            },
            ease: "none",
            scrollTrigger: {
              trigger: "#track-record",
              start: "top 82%",
              end: "bottom 35%",
              scrub: 0.8,
            },
          },
        );
      }

      [
        {
          trigger: "#masterclasses",
          targets: "#masterclasses .foh-mc-card",
          stagger: 0.08,
          y: 26,
        },
        {
          trigger: "#track-record",
          targets: "#track-record .foh-metric",
          stagger: 0.07,
          y: 22,
        },
        {
          trigger: "#job-opportunities",
          targets: "#job-opportunities .foh-job-row",
          stagger: 0.07,
          x: -18,
        },
        {
          trigger: "#resources",
          targets: "#resources .foh-res-item",
          stagger: 0.1,
          y: 24,
        },
        {
          trigger: "#clients",
          targets: "#clients .foh-client-tile",
          stagger: 0.05,
          y: 16,
        },
      ].forEach(function (cfg) {
        var nodes = document.querySelectorAll(cfg.targets);
        if (!nodes.length) return;
        gsap.from(nodes, {
          y: cfg.y || 0,
          x: cfg.x || 0,
          opacity: 0,
          duration: 0.62,
          stagger: cfg.stagger,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: cfg.trigger, start: "top 84%", once: true },
        });
      });
      return;
    }

    initSectionScrollAnimations();
  }

  function initSectionScrollAnimations() {
    if (typeof window.IntersectionObserver !== "function") return;
    var targets = Array.prototype.slice.call(
      document.querySelectorAll(
        "#masterclasses .foh-mc-card, #track-record .foh-metric, #resources .foh-res-item, #clients .foh-client-tile",
      ),
    );
    if (!targets.length) return;
    document.documentElement.classList.add("foh-scroll-ready");
    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in-view");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.08 },
    );
    targets.forEach(function (el) {
      el.classList.add("foh-reveal");
      obs.observe(el);
    });
  }

  function bootFutureOptions() {
    if (window.__fohInitialized) return;
    window.__fohInitialized = true;

    var resolvePreloader;
    var preloaderPromise = new Promise(function (res) {
      resolvePreloader = res;
    });

    var tasks = [
      function () { initPreloader(resolvePreloader); },
      initScrollEffects,
      initMetricsCountUp,
      initNavPopovers,
      initDrawerNav,
      initSearchFilter,
      initStickyPracticesAndCascade,
      initMobileSliders,
      initTestimonialsCarousel,
      initModals,
      initFooterSpotlight,
      function () { initGraceChoreography(preloaderPromise); },
    ];
    tasks.forEach(function (fn) {
      try {
        fn();
      } catch (_err) {
        /* Keep remaining interactive & scroll modules running cleanly */
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootFutureOptions);
  } else {
    bootFutureOptions();
  }
})();
