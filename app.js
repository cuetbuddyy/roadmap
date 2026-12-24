(function () {
  "use strict";

  const DATA = window.CB_DATA;
  const STORAGE_KEY = "cuet_buddy_state_v1";

  const DEFAULT_STATE = {
    initialized: true,
    pinned: ["english"], // English starts pinned on first visit so v1 feels immediately useful
    checked: {}
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_STATE));
        return { ...DEFAULT_STATE, pinned: [...DEFAULT_STATE.pinned], checked: {} };
      }
      const parsed = JSON.parse(raw);
      return {
        initialized: true,
        pinned: Array.isArray(parsed.pinned) ? parsed.pinned : [],
        checked: parsed.checked && typeof parsed.checked === "object" ? parsed.checked : {}
      };
    } catch (e) {
      return { ...DEFAULT_STATE, pinned: [...DEFAULT_STATE.pinned], checked: {} };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota / privacy mode errors
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  const state = loadState();
  let currentCategory = "all";
  let currentFaqCat = "all";
  let currentFaqQuery = "";
  let currentRmTab = "english";
  let quizStep = 0;
  let quizAnswers = {};
  let toastTimer = null;

  function showToast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  // Hydrate brand links (Telegram & optional WhatsApp)
  function initBrandLinks() {
    document.querySelectorAll(".js-tg-link").forEach((a) => {
      a.setAttribute("href", DATA.brand.telegramUrl);
    });

    const homeNote = document.getElementById("homePatternNote");
    const rmNote = document.getElementById("roadmapPatternNote");
    if (homeNote) homeNote.textContent = DATA.brand.patternNote;
    if (rmNote) rmNote.textContent = DATA.brand.patternNote;

    if (DATA.brand.whatsappUrl && DATA.brand.whatsappUrl.trim() !== "") {
      document.querySelectorAll(".js-wa-link").forEach((a) => {
        a.setAttribute("href", DATA.brand.whatsappUrl);
      });
      const homeWa = document.getElementById("homeWaWrap");
      const bannerWa = document.getElementById("bannerWaBtn");
      const sideWa = document.getElementById("sidebarWaBtn");
      if (homeWa) homeWa.hidden = false;
      if (bannerWa) bannerWa.hidden = false;
      if (sideWa) sideWa.hidden = false;
    }
  }

  // Router (hash-based SPA navigation)
  const VALID_VIEWS = ["home", "board", "roadmap", "combo", "faqs"];

  function navigateTo(viewName) {
    const target = VALID_VIEWS.includes(viewName) ? viewName : "home";
    document.querySelectorAll(".view").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${target}`);
    });
    document.querySelectorAll("[data-nav]").forEach((el) => {
      const isNav = el.classList.contains("nav-link") || el.classList.contains("dock-item");
      if (isNav) {
        el.classList.toggle("active", el.getAttribute("data-nav") === target);
      }
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function syncRouteFromHash() {
    const hash = (window.location.hash || "#home").replace(/^#/, "");
    navigateTo(hash);
  }

  window.addEventListener("hashchange", syncRouteFromHash);

  // English Checklist Stats Helper
  function getSubjectProgress(subjectId) {
    const rm = DATA.roadmaps[subjectId];
    if (!rm) return { done: 0, total: 0, pct: 0 };
    let total = 0;
    let done = 0;
    rm.modules.forEach((mod) => {
      mod.checklist.forEach((item) => {
        total += 1;
        if (state.checked[item.id]) done += 1;
      });
    });
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return { done, total, pct };
  }

  // BOARD VIEW
  function renderPinnedBoard() {
    const container = document.getElementById("pinnedBoardContainer");
    const countText = document.getElementById("boardCountText");
    if (!container || !countText) return;

    const pinnedSubjects = state.pinned
      .map((id) => DATA.subjects.find((s) => s.id === id))
      .filter(Boolean);

    countText.textContent =
      pinnedSubjects.length === 0
        ? "nothing pinned yet"
        : `${pinnedSubjects.length} subject${pinnedSubjects.length > 1 ? "s" : ""} on your board`;

    if (pinnedSubjects.length === 0) {
      container.innerHTML = `
        <div class="empty-board">
          <div class="empty-emoji" aria-hidden="true">🎯</div>
          <h2>your board is empty.</h2>
          <p>Pin your CUET subjects below and track free YouTube progress right on your phone.</p>
          <div class="hero-ctas" style="justify-content:center;">
            <button type="button" class="btn-pill btn-yellow btn-sm" id="emptyPinEnglishBtn">
              + pin English (live)
            </button>
            <a href="#combo" class="btn-pill btn-dark btn-sm">find your combo →</a>
          </div>
        </div>
      `;
      const btn = document.getElementById("emptyPinEnglishBtn");
      if (btn) {
        btn.addEventListener("click", () => togglePinSubject("english"));
      }
      return;
    }

    container.innerHTML = `
      <div class="pinned-grid">
        ${pinnedSubjects
          .map((sub) => {
            const prog = getSubjectProgress(sub.id);
            const isLive = sub.status === "live";
            return `
              <article class="pinned-card tint-${escapeHtml(sub.color)}">
                <div class="pinned-top">
                  <div class="pinned-title-row">
                    <span aria-hidden="true">${escapeHtml(sub.emoji)}</span>
                    <div>
                      <h3>${escapeHtml(sub.name)}</h3>
                      <div class="pinned-sub">${escapeHtml(isLive ? "Live · Free Roadmap" : "Coming Soon")}</div>
                    </div>
                  </div>
                  <button type="button" class="unpin-btn" data-unpin="${escapeHtml(sub.id)}" title="Remove from board" aria-label="Remove ${escapeHtml(sub.name)}">×</button>
                </div>
                ${
                  isLive
                    ? `
                  <div>
                    <div class="progress-label">
                      <span>${prog.done} of ${prog.total} steps done</span>
                      <span>${prog.pct}%</span>
                    </div>
                    <div class="progress-track" style="margin-top:6px;">
                      <div class="progress-fill" style="width:${prog.pct}%"></div>
                    </div>
                  </div>
                  <a href="#roadmap" class="btn-pill btn-dark btn-sm" style="align-self:flex-start;">
                    open roadmap →
                  </a>
                `
                    : `
                  <p style="margin:0;font-size:0.86rem;color:rgba(23,23,23,0.75);">
                    Vote on Telegram so this roadmap drops next.
                  </p>
                  <a href="${escapeHtml(DATA.brand.telegramUrl)}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-dark btn-sm" style="align-self:flex-start;">
                    vote on telegram ↗
                  </a>
                `
                }
              </article>
            `;
          })
          .join("")}
      </div>
    `;

    container.querySelectorAll("[data-unpin]").forEach((btn) => {
      btn.addEventListener("click", () => {
        togglePinSubject(btn.getAttribute("data-unpin"));
      });
    });
  }

  function renderSubjectFilters() {
    const row = document.getElementById("subjectFilters");
    if (!row) return;
    row.innerHTML = DATA.subjectCategories
      .map(
        (cat) => `
        <button type="button" class="filter-pill ${cat === currentCategory ? "active" : ""}" data-cat="${escapeHtml(cat)}">
          ${escapeHtml(cat)}
        </button>
      `
      )
      .join("");

    row.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentCategory = btn.getAttribute("data-cat");
        renderSubjectFilters();
        renderSubjectsCatalog();
      });
    });
  }

  function renderSubjectsCatalog() {
    const grid = document.getElementById("subjectsCatalogGrid");
    if (!grid) return;

    const list = DATA.subjects.filter((s) => {
      if (currentCategory === "all") return true;
      if (currentCategory === "live now") return s.status === "live";
      return s.category === currentCategory;
    });

    grid.innerHTML = list
      .map((s) => {
        const pinned = state.pinned.includes(s.id);
        const isLive = s.status === "live";
        return `
          <article class="sticky-card tint-${escapeHtml(s.color)}" style="--tilt:${escapeHtml(s.tilt)};">
            <span class="tape"></span>
            <span class="card-sticker" aria-hidden="true">${escapeHtml(s.emoji)}</span>
            <span class="card-title-chip">${escapeHtml(s.name)}</span>
            <span class="card-desc" title="${escapeHtml(s.fullName)}">${escapeHtml(s.fullName)}</span>
            <span class="card-script">${escapeHtml(s.timeline)}</span>
            <span class="card-foot">${escapeHtml(s.foot)}</span>
            <div class="card-bottom">
              <span class="card-meta-sm">${escapeHtml(s.meta)}</span>
              ${
                isLive
                  ? `<button type="button" class="card-pill-btn ${pinned ? "is-added" : ""}" data-pin="${escapeHtml(s.id)}">
                      ${pinned ? "✓ added" : "+ add"}
                     </button>`
                  : `<a href="${escapeHtml(DATA.brand.telegramUrl)}" target="_blank" rel="noopener noreferrer" class="card-pill-btn">
                      vote ↗
                     </a>`
              }
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-pin]").forEach((btn) => {
      btn.addEventListener("click", () => {
        togglePinSubject(btn.getAttribute("data-pin"));
      });
    });
  }

  function togglePinSubject(id) {
    const sub = DATA.subjects.find((s) => s.id === id);
    if (!sub) return;
    if (state.pinned.includes(id)) {
      state.pinned = state.pinned.filter((x) => x !== id);
      showToast(`${sub.name} removed from board`);
    } else {
      state.pinned.push(id);
      showToast(`${sub.name} pinned to your board!`);
    }
    saveState();
    renderPinnedBoard();
    renderSubjectsCatalog();
  }

  // ROADMAP VIEW
  function renderUpNext() {
    const ul = document.getElementById("upNextList");
    if (!ul) return;
    const soon = DATA.subjects.filter((s) => s.status === "soon").slice(0, 6);
    ul.innerHTML = soon
      .map(
        (s) => `
        <li>
          <span>${escapeHtml(s.emoji)} ${escapeHtml(s.name)}</span>
          <span class="tag-soon">poll</span>
        </li>
      `
      )
      .join("");
  }

  function renderRoadmap() {
    const panel = document.getElementById("roadmapMainPanel");
    if (!panel) return;

    if (currentRmTab === "upcoming") {
      const soon = DATA.subjects.filter((s) => s.status === "soon");
      panel.innerHTML = `
        <div class="module-card">
          <span class="script-eyebrow">rolling drops</span>
          <h2 style="margin:0 0 8px;font-size:1.8rem;font-weight:800;letter-spacing:-0.03em;">coming soon roadmaps.</h2>
          <p style="margin:0 0 18px;color:var(--muted);font-size:0.94rem;">
            We drop 1–2 new zero-cost subject roadmaps every couple of days—starting with the top-voted subjects on <strong>${escapeHtml(DATA.brand.telegramHandle)}</strong>.
          </p>
          <div class="sticky-grid" style="grid-template-columns:repeat(auto-fill,minmax(175px,1fr));">
            ${soon
              .map(
                (s) => `
                <article class="sticky-card tint-${escapeHtml(s.color)}" style="--tilt:${escapeHtml(s.tilt)};">
                  <span class="tape"></span>
                  <span class="card-sticker" aria-hidden="true">${escapeHtml(s.emoji)}</span>
                  <span class="card-title-chip">${escapeHtml(s.name)}</span>
                  <span class="card-script">vote next</span>
                  <span class="card-foot">${escapeHtml(s.foot)}</span>
                  <div class="card-bottom">
                    <span class="card-meta-sm">${escapeHtml(s.category)}</span>
                    <a href="${escapeHtml(DATA.brand.telegramUrl)}" target="_blank" rel="noopener noreferrer" class="card-pill-btn">vote ↗</a>
                  </div>
                </article>
              `
              )
              .join("")}
          </div>
        </div>
      `;
      return;
    }

    const rm = DATA.roadmaps.english;
    const prog = getSubjectProgress("english");
    const isPinned = state.pinned.includes("english");

    panel.innerHTML = `
      <div class="rm-hero-card">
        <div class="rm-hero-top">
          <div>
            <div class="rm-badges">
              <span class="tag-chip tag-chip-green">LIVE NOW</span>
              <span class="tag-chip">${escapeHtml(rm.tag)}</span>
              <span class="tag-chip">${escapeHtml(rm.timeline)}</span>
              <span class="tag-chip">${escapeHtml(rm.marks)}</span>
            </div>
            <h2>📖 ${escapeHtml(rm.title)}</h2>
            <p>${escapeHtml(rm.summary)}</p>
          </div>
          <div class="rm-actions-inline">
            <button type="button" class="btn-pill btn-sm ${isPinned ? "btn-outline" : "btn-dark"}" id="rmPinBtn">
              ${isPinned ? "✓ pinned on board" : "+ pin to board"}
            </button>
          </div>
        </div>
        <div class="rm-progress-box">
          <div class="progress-label">
            <span>checklist progress: ${prog.done} / ${prog.total} done</span>
            <span>${prog.pct}%</span>
          </div>
          <div class="progress-track" style="margin-top:8px;">
            <div class="progress-fill" style="width:${prog.pct}%"></div>
          </div>
        </div>
      </div>

      ${rm.modules
        .map(
          (mod) => `
          <article class="module-card">
            <div class="module-head">
              <div>
                <h3>${escapeHtml(mod.emoji)} ${escapeHtml(mod.title)}</h3>
                <p class="module-sub">${escapeHtml(mod.subtitle)}</p>
              </div>
              <span class="tag-chip" style="background:var(--tint-yellow);flex-shrink:0;">${escapeHtml(mod.badge)}</span>
            </div>
            <div class="module-note">${escapeHtml(mod.note)}</div>
            <div class="checklist">
              ${mod.checklist
                .map((item) => {
                  const done = Boolean(state.checked[item.id]);
                  return `
                    <label class="check-item ${done ? "is-done" : ""}">
                      <input type="checkbox" data-check="${escapeHtml(item.id)}" ${done ? "checked" : ""} />
                      <span class="check-body">
                        <span class="check-text">${escapeHtml(item.text)}</span>
                        ${
                          item.linkUrl
                            ? `<a href="${escapeHtml(item.linkUrl)}" target="_blank" rel="noopener noreferrer" class="check-link">${escapeHtml(item.linkLabel)}</a>`
                            : ""
                        }
                      </span>
                    </label>
                  `;
                })
                .join("")}
            </div>
          </article>
        `
        )
        .join("")}

      <div class="tips-section">
        <span class="script-eyebrow">250/250 exam-day playbook</span>
        <h3 class="section-title">common traps &amp; high-score tips.</h3>
        <div class="tips-grid">
          ${rm.examTips
            .map(
              (tip) => `
              <article class="tip-note">
                <h4>${escapeHtml(tip.title)}</h4>
                <p>${escapeHtml(tip.desc)}</p>
              </article>
            `
            )
            .join("")}
        </div>
      </div>

      <div class="tips-section">
        <span class="script-eyebrow">2–3 month self-paced plan</span>
        <h3 class="section-title">suggested syllabus pace.</h3>
        <div class="pace-grid">
          ${rm.pacePlan
            .map(
              (p) => `
              <article class="pace-card">
                <span class="pace-tag">${escapeHtml(p.phase)}</span>
                <h4>${escapeHtml(p.title)}</h4>
                <p>${escapeHtml(p.desc)}</p>
              </article>
            `
            )
            .join("")}
        </div>
      </div>

      <div style="margin-top:20px;display:flex;justify-content:flex-end;">
        <button type="button" class="btn-pill btn-outline btn-sm" id="resetEnglishBtn">reset English checklist</button>
      </div>
    `;

    const rmPinBtn = document.getElementById("rmPinBtn");
    if (rmPinBtn) {
      rmPinBtn.addEventListener("click", () => {
        togglePinSubject("english");
        renderRoadmap();
      });
    }

    const resetBtn = document.getElementById("resetEnglishBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        rm.modules.forEach((m) =>
          m.checklist.forEach((c) => {
            delete state.checked[c.id];
          })
        );
        saveState();
        renderRoadmap();
        renderPinnedBoard();
        showToast("English checklist reset");
      });
    }

    panel.querySelectorAll("[data-check]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const key = cb.getAttribute("data-check");
        state.checked[key] = cb.checked;
        saveState();
        renderRoadmap();
        renderPinnedBoard();
      });
    });

    panel.querySelectorAll(".check-link").forEach((link) => {
      link.addEventListener("click", (e) => e.stopPropagation());
    });
  }

  function initRoadmapTabs() {
    document.querySelectorAll("[data-rm-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentRmTab = btn.getAttribute("data-rm-tab");
        document.querySelectorAll("[data-rm-tab]").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        renderRoadmap();
      });
    });
  }

  // Score Calculator (+5 / -1 out of 250)
  function initCalculator() {
    const cInput = document.getElementById("calcCorrect");
    const wInput = document.getElementById("calcWrong");
    const cVal = document.getElementById("calcCorrectVal");
    const wVal = document.getElementById("calcWrongVal");
    const scoreEl = document.getElementById("calcScore");
    const leftEl = document.getElementById("calcLeft");
    const accEl = document.getElementById("calcAcc");
    if (!cInput || !wInput) return;

    function update(changed) {
      let c = parseInt(cInput.value, 10) || 0;
      let w = parseInt(wInput.value, 10) || 0;
      if (c + w > 50) {
        if (changed === "c") {
          w = 50 - c;
          wInput.value = String(w);
        } else {
          c = 50 - w;
          cInput.value = String(c);
        }
      }
      const left = 50 - c - w;
      const score = c * 5 - w;
      const acc = c + w > 0 ? Math.round((c / (c + w)) * 100) : 0;

      cVal.textContent = String(c);
      wVal.textContent = String(w);
      scoreEl.textContent = String(score);
      leftEl.textContent = String(left);
      accEl.textContent = `${acc}%`;
    }

    cInput.addEventListener("input", () => update("c"));
    wInput.addEventListener("input", () => update("w"));
    update("c");
  }

  // COMBO QUIZ
  function getComboRecommendation(ans) {
    const chips = ["📖 English Language"];
    let note = "Always cross-check final subject-mapping eligibility on your target university's official CUET bulletin.";

    if (ans.goal === "mgmt") {
      chips.push("📐 Maths / Applied Maths", "🧠 General Aptitude Test (GAT)");
      note =
        "For programs like DU BMS/BBA/BFIA, Language + Mathematics/Applied Maths + GAT has been the core combo. Start English today while voting for GAT & Maths next on Telegram.";
    } else if (ans.goal === "bcom") {
      chips.push("🧾 Accountancy OR Maths/Applied", "📈 Economics", "💼 Business Studies");
      note =
        "For DU B.Com (Hons), students generally map 1 Language + Accountancy or Maths/Applied Maths + 2 Domain subjects. Verify the latest bulletin before locking your form.";
    } else if (ans.goal === "econ") {
      chips.push("📐 Mathematics / Applied Maths", "📈 Economics", "➕ 1 More Class 12 Domain");
      note =
        "Economics (Hons) at top central universities typically requires Maths/Applied Maths + Language + 2 Class 12 domain subjects.";
    } else {
      if (ans.stream === "pcm") chips.push("⚛️ Physics", "🧪 Chemistry", "📐 Mathematics");
      else if (ans.stream === "pcb") chips.push("🧬 Biology", "🧪 Chemistry", "⚛️ Physics");
      else if (ans.stream === "humanities") chips.push("🏛️ Political Science", "📜 History", "➕ 1 Class 12 Domain");
      else chips.push("📈 Economics", "💼 Business Studies", "🧾 Accountancy");
      note =
        "For most BA/B.Sc (Hons) routes, match your actual Class 12 board subjects as Domains plus English. Add GAT if targeting BHU/general programs.";
    }

    let pace = "30–45 min/day English RCs + 15 min vocab while board exams stay priority.";
    if (ans.hours === "3-4") pace = "1 hr/day English + 2 hrs Domains/GAT—ideal steady pace to finish cleanly in 2–3 months.";
    if (ans.hours === "5+") pace = "Deep block routine: daily Afterboards RC, Grammar + Vocab, plus timed Domain MCQs & mistake journal.";

    return { chips, note, pace };
  }

  function renderComboView() {
    const wrap = document.getElementById("comboContainer");
    if (!wrap) return;

    if (quizStep === 0) {
      wrap.innerHTML = `
        <span class="script-eyebrow">confused about subject mapping?</span>
        <h1 class="page-title">Find Your Combo.</h1>
        <p class="page-sub">3 quick questions. 30 seconds. your suggested CUET blueprint.</p>
        <div class="emoji-parade" aria-hidden="true">
          <span>📖</span><span>🧠</span><span>📈</span><span>🧾</span><span>💼</span>
          <span>🏛️</span><span>📜</span><span>📐</span><span>⚛️</span><span>🧬</span>
        </div>
        <button type="button" class="btn-pill btn-dark" id="startQuizBtn">
          chal, shuru karte hain →
        </button>
        <p style="margin-top:12px;font-size:0.82rem;color:var(--muted);">
          a planning check, not official eligibility advice. retake anytime.
        </p>
      `;
      document.getElementById("startQuizBtn").addEventListener("click", () => {
        quizStep = 1;
        renderComboView();
      });
      return;
    }

    if (quizStep >= 1 && quizStep <= DATA.quiz.steps.length) {
      const q = DATA.quiz.steps[quizStep - 1];
      wrap.innerHTML = `
        <span class="script-eyebrow">${escapeHtml(q.stepLabel)}</span>
        <div class="quiz-card">
          <h2>${escapeHtml(q.title)}</h2>
          <div class="quiz-options">
            ${q.options
              .map(
                (opt) => `
                <button type="button" class="quiz-opt" data-qval="${escapeHtml(opt.value)}">
                  ${escapeHtml(opt.label)}
                </button>
              `
              )
              .join("")}
          </div>
          <div style="margin-top:20px;display:flex;justify-content:space-between;">
            <button type="button" class="btn-pill btn-outline btn-sm" id="quizBackBtn">← back</button>
          </div>
        </div>
      `;
      wrap.querySelectorAll("[data-qval]").forEach((btn) => {
        btn.addEventListener("click", () => {
          quizAnswers[q.key] = btn.getAttribute("data-qval");
          quizStep += 1;
          renderComboView();
        });
      });
      document.getElementById("quizBackBtn").addEventListener("click", () => {
        quizStep -= 1;
        renderComboView();
      });
      return;
    }

    const rec = getComboRecommendation(quizAnswers);
    wrap.innerHTML = `
      <span class="script-eyebrow">your suggested lane</span>
      <h1 class="page-title">combo sorted.</h1>
      <div class="quiz-card">
        <span class="quiz-step-label">typical subject combination</span>
        <div class="quiz-result-chips">
          ${rec.chips.map((c) => `<span class="result-chip">${escapeHtml(c)}</span>`).join("")}
        </div>
        <p style="margin:0 0 12px;font-size:0.93rem;color:var(--ink);">
          <strong>Suggested pace:</strong> ${escapeHtml(rec.pace)}
        </p>
        <p style="margin:0 0 20px;font-size:0.86rem;color:var(--muted);">
          ${escapeHtml(rec.note)}
        </p>
        <div class="hero-ctas">
          <a href="#roadmap" class="btn-pill btn-yellow btn-sm" id="comboStartEngBtn">
            start English roadmap →
          </a>
          <a href="${escapeHtml(DATA.brand.telegramUrl)}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-dark btn-sm">
            vote your domains on TG ↗
          </a>
          <button type="button" class="btn-pill btn-outline btn-sm" id="retakeQuizBtn">retake</button>
        </div>
      </div>
    `;
    document.getElementById("comboStartEngBtn").addEventListener("click", () => {
      if (!state.pinned.includes("english")) {
        state.pinned.push("english");
        saveState();
        renderPinnedBoard();
        renderSubjectsCatalog();
      }
    });
    document.getElementById("retakeQuizBtn").addEventListener("click", () => {
      quizStep = 1;
      quizAnswers = {};
      renderComboView();
    });
  }

  // FAQS VIEW
  function renderFaqFilters() {
    const wrap = document.getElementById("faqFilters");
    if (!wrap) return;
    wrap.innerHTML = DATA.faqCategories
      .map(
        (cat) => `
        <button type="button" class="filter-pill ${cat === currentFaqCat ? "active" : ""}" data-fcat="${escapeHtml(cat)}">
          ${escapeHtml(cat)}
        </button>
      `
      )
      .join("");

    wrap.querySelectorAll("[data-fcat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFaqCat = btn.getAttribute("data-fcat");
        renderFaqFilters();
        renderFaqs();
      });
    });
  }

  function renderFaqs() {
    const list = document.getElementById("faqList");
    if (!list) return;

    const q = currentFaqQuery.trim().toLowerCase();
    const filtered = DATA.faqs.filter((item) => {
      const catMatch = currentFaqCat === "all" || item.cat === currentFaqCat;
      const textMatch =
        !q ||
        item.q.toLowerCase().includes(q) ||
        item.a.toLowerCase().includes(q);
      return catMatch && textMatch;
    });

    if (filtered.length === 0) {
      list.innerHTML = `
        <div class="module-card" style="text-align:center;">
          <p style="margin:0;color:var(--muted);">No matching FAQs found. Ask us directly on <a href="${escapeHtml(DATA.brand.telegramUrl)}" target="_blank" rel="noopener noreferrer" class="text-link-blue">Telegram ↗</a>.</p>
        </div>
      `;
      return;
    }

    list.innerHTML = filtered
      .map(
        (item, idx) => `
        <div class="faq-item ${idx === 0 && !q ? "open" : ""}">
          <button type="button" class="faq-q" aria-expanded="${idx === 0 && !q ? "true" : "false"}">
            <span>${escapeHtml(item.q)}</span>
            <span class="faq-toggle" aria-hidden="true">+</span>
          </button>
          <div class="faq-a">${item.a}</div>
        </div>
      `
      )
      .join("");

    list.querySelectorAll(".faq-q").forEach((btn) => {
      btn.addEventListener("click", () => {
        const parent = btn.closest(".faq-item");
        const isOpen = parent.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });
  }

  function initFaqSearch() {
    const input = document.getElementById("faqSearch");
    if (!input) return;
    input.addEventListener("input", () => {
      currentFaqQuery = input.value;
      renderFaqs();
    });
  }

  // PWA Install Prompt
  function initInstallPrompt() {
    const installBtn = document.getElementById("installBtn");
    let deferredPrompt = null;

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPrompt = e;
      if (installBtn) installBtn.hidden = false;
    });

    if (installBtn) {
      installBtn.addEventListener("click", async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
        installBtn.hidden = true;
      });
    }
  }

  // Quick Add Scroll button
  const jumpBtn = document.getElementById("jumpToPicksBtn");
  if (jumpBtn) {
    jumpBtn.addEventListener("click", () => {
      const target = document.getElementById("popularPicksSection");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  }

  // Boot
  initBrandLinks();
  renderPinnedBoard();
  renderSubjectFilters();
  renderSubjectsCatalog();
  renderUpNext();
  initRoadmapTabs();
  renderRoadmap();
  initCalculator();
  renderComboView();
  renderFaqFilters();
  renderFaqs();
  initFaqSearch();
  initInstallPrompt();
  syncRouteFromHash();
})();