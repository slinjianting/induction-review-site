(() => {
  "use strict";

  const rootElement = document.documentElement;
  const siteRoot = rootElement.dataset.siteRoot || "./";
  const catalog = () => window.INDUCTION_COURSE || { id: "induction-review", weeks: [] };
  const storageKey = () => catalog().storageKey || "induction-review:v1";

  function emptyWeek() {
    return {
      completed: [],
      answers: {},
      currentSection: "overview",
      lessonProgress: {},
      drafts: {},
      choices: {}
    };
  }

  function emptyData() {
    return {
      version: 2,
      theme: "system",
      languageMode: "bilingual",
      lastWeek: null,
      weeks: {}
    };
  }

  function weekMeta(id) {
    return (catalog().weeks || []).find((item) => item.id === id) || null;
  }

  function getWeekSections(id) {
    const week = weekMeta(id);
    return week && Array.isArray(week.sections) && week.sections.length
      ? week.sections.slice()
      : ["overview"];
  }

  function parseJson(value, fallback) {
    try {
      return JSON.parse(value);
    } catch {
      return fallback;
    }
  }

  function normalizeWeek(value, validSections) {
    const base = emptyWeek();
    if (!value || typeof value !== "object") return base;
    const sections = validSections || [];
    return {
      ...base,
      ...value,
      completed: Array.isArray(value.completed)
        ? value.completed.filter((id) => !sections.length || sections.includes(id))
        : [],
      answers: value.answers && typeof value.answers === "object" ? value.answers : {},
      lessonProgress: value.lessonProgress && typeof value.lessonProgress === "object" ? value.lessonProgress : {},
      drafts: value.drafts && typeof value.drafts === "object" ? value.drafts : {},
      choices: value.choices && typeof value.choices === "object" ? value.choices : {},
      currentSection: typeof value.currentSection === "string" ? value.currentSection : "overview"
    };
  }

  function loadData() {
    let raw = null;
    try {
      raw = localStorage.getItem(storageKey());
    } catch {
      raw = null;
    }
    let saved = parseJson(raw || "null", null);
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) saved = emptyData();
    saved.version = 2;
    saved.theme = ["system", "light", "dark"].includes(saved.theme) ? saved.theme : "system";
    saved.languageMode = ["english", "bilingual", "chinese"].includes(saved.languageMode)
      ? saved.languageMode
      : "bilingual";
    saved.weeks = saved.weeks && typeof saved.weeks === "object" ? saved.weeks : {};
    Object.keys(saved.weeks).forEach((id) => {
      saved.weeks[id] = normalizeWeek(saved.weeks[id], getWeekSections(id));
    });
    return saved;
  }

  let learningData = loadData();
  let memoryOnly = false;

  function saveData() {
    try {
      localStorage.setItem(storageKey(), JSON.stringify(learningData));
      memoryOnly = false;
    } catch {
      memoryOnly = true;
    }
  }

  function getWeek(id) {
    return normalizeWeek(learningData.weeks[id], getWeekSections(id));
  }

  function updateWeek(id, patch) {
    const next = normalizeWeek({ ...getWeek(id), ...patch }, getWeekSections(id));
    learningData.weeks[id] = next;
    learningData.lastWeek = id;
    saveData();
    return next;
  }

  function resetWeek(id) {
    const keptSection = "overview";
    learningData.weeks[id] = { ...emptyWeek(), currentSection: keptSection };
    learningData.lastWeek = id;
    saveData();
    return learningData.weeks[id];
  }

  function resetAllLearning() {
    const theme = learningData.theme;
    const languageMode = learningData.languageMode;
    learningData = emptyData();
    learningData.theme = theme;
    learningData.languageMode = languageMode;
    saveData();
  }

  function effectiveTheme(theme) {
    if (theme === "light" || theme === "dark") return theme;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    const safeTheme = ["system", "light", "dark"].includes(theme) ? theme : "system";
    learningData.theme = safeTheme;
    rootElement.dataset.theme = safeTheme;
    rootElement.dataset.effectiveTheme = effectiveTheme(safeTheme);
    rootElement.style.colorScheme = rootElement.dataset.effectiveTheme;
    saveData();
  }

  function setTheme(theme) {
    applyTheme(theme);
    document.dispatchEvent(new CustomEvent("induction:themechange", {
      detail: { theme: learningData.theme, effectiveTheme: effectiveTheme(learningData.theme) }
    }));
  }

  function setLanguageMode(mode) {
    const safeMode = ["english", "bilingual", "chinese"].includes(mode) ? mode : "bilingual";
    learningData.languageMode = safeMode;
    rootElement.dataset.languageMode = safeMode;
    saveData();
    if (window.INDUCTION_LESSON_KIT) window.INDUCTION_LESSON_KIT.applyLanguageMode(safeMode);
    document.dispatchEvent(new CustomEvent("induction:languagechange", { detail: { mode: safeMode } }));
  }

  function resolveCoursePath(path) {
    return new URL(path, new URL(siteRoot, document.baseURI)).href;
  }

  function weekProgress(id) {
    const completed = getWeek(id).completed;
    const sections = getWeekSections(id);
    return {
      completed: sections.filter((section) => completed.includes(section)).length,
      total: sections.length
    };
  }

  function toggleComplete(weekId, sectionId) {
    const week = getWeek(weekId);
    const has = week.completed.includes(sectionId);
    const completed = has
      ? week.completed.filter((id) => id !== sectionId)
      : week.completed.concat(sectionId);
    updateWeek(weekId, { completed, currentSection: sectionId });
    renderProgress(weekId);
    renderNavState(weekId);
    return !has;
  }

  function renderThemeControl() {
    document.querySelectorAll("[data-theme-control]").forEach((host) => {
      if (host.querySelector("select")) return;
      const label = document.createElement("label");
      label.className = "theme-control";
      const text = document.createElement("span");
      text.className = "sr-only";
      text.textContent = "主题";
      const select = document.createElement("select");
      select.setAttribute("aria-label", "选择主题");
      select.innerHTML = `
        <option value="system">跟随系统</option>
        <option value="light">浅色</option>
        <option value="dark">深色</option>
      `;
      select.value = learningData.theme;
      select.addEventListener("change", () => setTheme(select.value));
      label.append(text, select);
      host.append(label);
    });
  }

  function renderLanguageControl() {
    document.querySelectorAll("[data-language-control], .top-actions").forEach((host) => {
      if (host.matches(".top-actions") && host.querySelector("[data-language-control]")) return;
      if (host.dataset && host.dataset.languageControl !== undefined && host.querySelector("select")) return;
      if (host.matches(".top-actions") && !host.hasAttribute("data-language-host") && host.querySelector("[data-language-control]")) return;
      const existing = host.querySelector("[data-language-control]");
      if (existing) return;
      const wrap = document.createElement("div");
      wrap.dataset.languageControl = "";
      const label = document.createElement("label");
      label.className = "language-control theme-control";
      const text = document.createElement("span");
      text.className = "sr-only";
      text.textContent = "Language mode · 语言模式";
      const select = document.createElement("select");
      select.setAttribute("aria-label", "Language mode · 语言模式");
      select.innerHTML = `
        <option value="english">English</option>
        <option value="bilingual">双语 · Bilingual</option>
        <option value="chinese">中文</option>
      `;
      select.value = learningData.languageMode;
      select.addEventListener("change", () => setLanguageMode(select.value));
      label.append(text, select);
      wrap.append(label);
      if (host.matches(".top-actions")) {
        const theme = host.querySelector("[data-theme-control]");
        if (theme) host.insertBefore(wrap, theme);
        else host.append(wrap);
      } else {
        host.append(wrap);
      }
    });
  }

  function renderProgress(weekId) {
    if (!weekId) return;
    const progress = weekProgress(weekId);
    document.querySelectorAll(".progress-copy").forEach((el) => {
      el.textContent = progress.completed + " / " + progress.total;
    });
    document.querySelectorAll(".progress-track").forEach((el) => {
      el.setAttribute("aria-valuemax", String(progress.total));
      el.setAttribute("aria-valuenow", String(progress.completed));
      const fill = el.querySelector(".progress-fill");
      if (fill) fill.style.width = (progress.total ? (100 * progress.completed / progress.total) : 0) + "%";
    });
  }

  function renderNavState(weekId) {
    if (!weekId) return;
    const week = getWeek(weekId);
    document.querySelectorAll("[data-section-link]").forEach((link) => {
      const id = link.getAttribute("data-section-link");
      link.classList.toggle("is-complete", week.completed.includes(id));
      const current = week.currentSection || "overview";
      if (!document.querySelector("[data-section-link].is-active")) {
        link.classList.toggle("is-active", id === current);
      }
    });
    document.querySelectorAll("[data-complete]").forEach((button) => {
      const id = button.getAttribute("data-complete");
      const done = week.completed.includes(id);
      button.textContent = done ? "已完成 · 取消标记" : "标记完成";
      button.setAttribute("aria-pressed", done ? "true" : "false");
    });
  }

  function bindStationChrome(weekId) {
    document.querySelectorAll("[data-complete]").forEach((button) => {
      button.addEventListener("click", () => {
        const id = button.getAttribute("data-complete");
        toggleComplete(weekId, id);
      });
    });
    document.querySelectorAll("[data-section-link]").forEach((link) => {
      link.addEventListener("click", () => {
        const id = link.getAttribute("data-section-link");
        updateWeek(weekId, { currentSection: id });
        document.querySelectorAll("[data-section-link]").forEach((item) => {
          item.classList.toggle("is-active", item === link);
        });
      });
    });
    const resetButton = document.getElementById("reset-button");
    if (resetButton) {
      resetButton.addEventListener("click", () => {
        const ok = window.confirm("要清除本站的作答草稿和完成标记吗？主题和语言设置会保留。");
        if (!ok) return;
        resetWeek(weekId);
        location.reload();
      });
    }
    const resumeButton = document.getElementById("resume-button");
    if (resumeButton) {
      resumeButton.addEventListener("click", () => {
        const section = getWeek(weekId).currentSection || "overview";
        const target = document.getElementById(section) || document.querySelector("[data-section='" + section + "']");
        if (target) target.scrollIntoView({ block: "start" });
      });
    }
    renderProgress(weekId);
    renderNavState(weekId);
  }

  function renderHub() {
    const grid = document.querySelector("[data-week-grid]");
    if (!grid) return;
    const weeks = catalog().weeks || [];
    grid.innerHTML = "";
    weeks.forEach((week) => {
      const progress = weekProgress(week.id);
      const done = progress.total > 0 && progress.completed === progress.total;
      const card = document.createElement("a");
      card.className = "week-card" + (done ? " is-complete" : "");
      card.href = resolveCoursePath(week.path);
      card.innerHTML = `
        <div class="week-index">第 ${week.weekNumber} 站</div>
        <h2><span class="lang-zh">${escapeHtml(week.titleZh)}</span><span class="lang-en" lang="en">${escapeHtml(week.titleEn)}</span></h2>
        <p class="lang-zh">${escapeHtml(week.purposeZh || "")}</p>
        <p class="lang-en" lang="en">${escapeHtml(week.purposeEn || "")}</p>
        <ul class="topic-list">${(week.topics || []).map((topic) => `<li>${escapeHtml(topic)}</li>`).join("")}</ul>
        <div class="status-line">${done ? "已完成" : "进度 " + progress.completed + " / " + progress.total}</div>
      `;
      grid.append(card);
    });
    const continueLink = document.querySelector("[data-hub-continue]");
    if (continueLink) {
      const last = learningData.lastWeek || (weeks[0] && weeks[0].id);
      const week = weekMeta(last);
      if (week) {
        continueLink.hidden = false;
        continueLink.href = resolveCoursePath(week.path);
        continueLink.textContent = "继续上次学习 · " + week.titleZh;
      }
    }
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function bindHomeLinks() {
    document.querySelectorAll("[data-course-home]").forEach((link) => {
      link.href = resolveCoursePath("index.html");
    });
  }

  function bindSystemThemeListener() {
    if (!window.matchMedia) return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (learningData.theme === "system") setTheme("system");
    };
    if (media.addEventListener) media.addEventListener("change", onChange);
    else if (media.addListener) media.addListener(onChange);
  }

  function init() {
    applyTheme(learningData.theme);
    rootElement.dataset.languageMode = learningData.languageMode;
    renderThemeControl();
    renderLanguageControl();
    bindHomeLinks();
    renderHub();
    const weekId = rootElement.dataset.weekId;
    if (weekId) bindStationChrome(weekId);
    bindSystemThemeListener();
    document.dispatchEvent(new CustomEvent("induction:ready", {
      detail: { weekId, languageMode: learningData.languageMode, memoryOnly }
    }));
  }

  window.INDUCTION_SHELL = {
    getData: () => learningData,
    getWeek,
    updateWeek,
    resetWeek,
    resetAllLearning,
    setTheme,
    setLanguageMode,
    weekProgress,
    toggleComplete,
    resolveCoursePath,
    getLanguageMode: () => learningData.languageMode,
    getTheme: () => learningData.theme,
    storageKey,
    memoryOnly: () => memoryOnly
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
