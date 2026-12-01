(() => {
  "use strict";

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Convert a compact TeX-like subset into HTML, for offline file:// use with no CDN.
  function renderMath(raw) {
    if (raw == null) return "";
    let s = String(raw);
    if (s.indexOf("<math") !== -1 || s.indexOf("<span") !== -1 || s.indexOf("<sup") !== -1) return s;
    const macros = [
      [/\\mathbb\{N\}/g, "ℕ"],
      [/\\mathbb\{Z\}/g, "ℤ"],
      [/\\mathbb\{C\}/g, "ℂ"],
      [/\\mathbb\{R\}/g, "ℝ"],
      [/\\N\b/g, "ℕ"],
      [/\\Z\b/g, "ℤ"],
      [/\\implies/g, "⟹"],
      [/\\Rightarrow/g, "⇒"],
      [/\\iff/g, "⟺"],
      [/\\Leftrightarrow/g, "⇔"],
      [/\\le\b/g, "≤"],
      [/\\ge\b/g, "≥"],
      [/\\neq/g, "≠"],
      [/\\times/g, "×"],
      [/\\cdots/g, "⋯"],
      [/\\ldots/g, "…"],
      [/\\cdot/g, "·"],
      [/\\in\b/g, "∈"],
      [/\\notin/g, "∉"],
      [/\\subset/g, "⊂"],
      [/\\subseteq/g, "⊆"],
      [/\\cup/g, "∪"],
      [/\\cap/g, "∩"],
      [/\\emptyset/g, "∅"],
      [/\\forall/g, "∀"],
      [/\\exists/g, "∃"],
      [/\\neg/g, "¬"],
      [/\\ell/g, "ℓ"],
      [/\\pi\b/g, "π"],
      [/\\theta/g, "θ"],
      [/\\alpha/g, "α"],
      [/\\beta/g, "β"],
      [/\\infty/g, "∞"],
      [/\\mid/g, "∣"],
      [/\\nmid/g, "∤"],
      [/\\to\b/g, "→"],
      [/\\quad/g, "&nbsp;&nbsp;"],
      [/\\, ?/g, " "],
      [/\\\\\n/g, "<br>"],
      [/\\(?![A-Za-z])/g, ""]
    ];
    macros.forEach((pair) => { s = s.replace(pair[0], pair[1]); });
    s = s.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, (_m, a, b) => {
      return `<span class="frac">(<span class="num">${a}</span>)/(<span class="den">${b}</span>)</span>`;
    });
    s = s.replace(/\\sum_\{([^{}]+)\}\^\{([^{}]+)\}/g, (_m, lo, hi) => {
      return `∑<sub>${lo}</sub><sup>${hi}</sup>`;
    });
    s = s.replace(/\\prod_\{([^{}]+)\}\^\{([^{}]+)\}/g, (_m, lo, hi) => {
      return `∏<sub>${lo}</sub><sup>${hi}</sup>`;
    });
    // Superscripts / subscripts: a^{...} a_{...} and simple a^n a_n
    s = s.replace(/([A-Za-z0-9ℕℤℝℂπθFPnmkabij]|\)|\])\^\{([^{}]+)\}/g, "$1<sup>$2</sup>");
    s = s.replace(/([A-Za-z0-9ℕℤℝℂπθFPnmkabij]|\)|\])_\{([^{}]+)\}/g, "$1<sub>$2</sub>");
    s = s.replace(/([A-Za-z0-9ℕℤℝℂπθFPnmkabij])\^([A-Za-z0-9]+)/g, "$1<sup>$2</sup>");
    s = s.replace(/([A-Za-z0-9ℕℤℝℂπθFPnmkabij])_([A-Za-z0-9]+)/g, "$1<sub>$2</sub>");
    s = s.replace(/\\left\(/g, "(").replace(/\\right\)/g, ")");
    s = s.replace(/\\left\[/g, "[").replace(/\\right\]/g, "]");
    // Remaining backslash commands: drop the slash if still present
    s = s.replace(/\\([A-Za-z]+)/g, "$1");
    return s;
  }

  function mathHtml(raw) {
    return renderMath(escapeHtml(raw));
  }

  function formatRich(raw) {
    if (raw == null) return "";
    const source = String(raw);
    if (source.indexOf("<p") !== -1 || source.indexOf("<div") !== -1 || source.indexOf("<ul") !== -1 || source.indexOf("<ol") !== -1) {
      return source;
    }
    return source.split(/\n\n+/).map((para) => {
      const escaped = escapeHtml(para);
      const withMath = escaped.replace(/\\\(([\s\S]+?)\\\)/g, (_m, inner) => {
        return `<span class="formula">${renderMath(inner)}</span>`;
      }).replace(/`([^`]+)`/g, (_m, inner) => `<code>${inner}</code>`);
      return `<p>${withMath.replace(/\n/g, "<br>")}</p>`;
    }).join("");
  }

  function kindLabel(kind) {
    const map = {
      definition: { zh: "定义", en: "Definition" },
      derivation: { zh: "推导", en: "Derivation" },
      computation: { zh: "计算", en: "Computation" },
      counterexample: { zh: "反例 / 找错", en: "Counterexample" },
      boundary: { zh: "边界", en: "Boundary" }
    };
    return map[kind] || { zh: kind || "提问", en: kind || "Prompt" };
  }

  function applyLanguageMode(mode) {
    const safe = ["english", "bilingual", "chinese"].includes(mode) ? mode : "bilingual";
    document.documentElement.dataset.languageMode = safe;
  }

  function theoremCard(lesson) {
    const th = lesson.theorem || {};
    const source = (lesson.source || "").split(/[;·]/)[0].trim();
    return `
      <article class="theorem-card" id="${escapeHtml(lesson.id)}">
        <header>
          <h3>
            <span class="lang-zh">${escapeHtml(lesson.titleZh)}</span>
            <span class="lang-en" lang="en">${escapeHtml(lesson.titleEn || lesson.titleZh)}</span>
          </h3>
          ${source ? `<span class="source-chip">${escapeHtml(source)}</span>` : ""}
        </header>
        <div class="bi-pair">
          <div class="lang-zh">${formatRich(th.statementZh || "")}</div>
          <div class="lang-en" lang="en">${formatRich(th.statementEn || "")}</div>
        </div>
        ${th.hypotheses && th.hypotheses.length ? `
          <h4 class="lang-zh">前提</h4>
          <h4 class="lang-en" lang="en">Hypotheses</h4>
          <ul class="hypothesis-list">${th.hypotheses.map((item) => `<li>${formatRich(item)}</li>`).join("")}</ul>
        ` : ""}
        ${th.formula ? `<div class="formula-block" role="math">${mathHtml(th.formula)}</div>` : ""}
        ${th.oneLineZh ? `<p class="one-line-insight lang-zh">${escapeHtml(th.oneLineZh)}</p>` : ""}
        ${lesson.insight && lesson.insight !== th.oneLineZh ? `<p class="one-line-insight lang-zh">${escapeHtml(lesson.insight)}</p>` : ""}
      </article>
    `;
  }

  function numericProbe(probe) {
    if (!probe) return "";
    return `
      <div class="numeric-probe">
        <strong class="lang-zh">先用数字看一看</strong>
        <strong class="lang-en" lang="en">A numeric probe</strong>
        <div class="bi-pair">
          <div class="lang-zh">${formatRich(probe.zh || "")}</div>
          <div class="lang-en" lang="en">${formatRich(probe.en || "")}</div>
        </div>
      </div>
    `;
  }

  function symbolTable(symbols) {
    if (!symbols || !symbols.length) return "";
    const rows = symbols.map((row) => {
      const symbol = row[0] || "";
      const en = row[1] || "";
      const zh = row[2] || "";
      const note = row[3] || "";
      return `<tr>
        <td class="formula">${mathHtml(symbol)}</td>
        <td class="lang-en" lang="en">${escapeHtml(en)}</td>
        <td class="lang-zh">${escapeHtml(zh)}</td>
        <td>${escapeHtml(note)}</td>
      </tr>`;
    }).join("");
    return `
      <div class="symbol-decoder">
        <strong class="lang-zh">符号对照</strong>
        <strong class="lang-en" lang="en">Symbols</strong>
        <table>
          <thead>
            <tr>
              <th>符号</th>
              <th class="lang-en" lang="en">English</th>
              <th class="lang-zh">中文</th>
              <th class="lang-zh">备注</th>
              <th class="lang-en" lang="en">Note</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

  function qaList(lesson, weekId) {
    const steps = lesson.qaSteps || [];
    if (!steps.length) return "";
    const progress = readProgress(weekId, lesson.id);
    return `<div class="qa-list" data-qa-list="${escapeHtml(lesson.id)}">${steps.map((step, index) => {
      const kind = kindLabel(step.kind);
      const open = progress.revealed.includes(index) ? " open" : "";
      return `<details class="qa-item" data-qa-index="${index}"${open}>
        <summary>
          <span class="kind-badge" data-kind="${escapeHtml(step.kind || "definition")}">${escapeHtml(kind.zh)} · ${escapeHtml(kind.en)}</span>
          <span class="qa-label">
            <span class="lang-zh">${escapeHtml(step.labelZh || step.questionZh || "")}</span>
            <span class="lang-en" lang="en">${escapeHtml(step.labelEn || step.questionEn || "")}</span>
          </span>
          <span class="qa-question">
            <span class="lang-zh">${escapeHtml(step.questionZh || "")}</span>
            <span class="lang-en" lang="en">${escapeHtml(step.questionEn || "")}</span>
          </span>
        </summary>
        <div class="qa-body">
          ${step.hint || step.hintEn ? `<div class="hint-line">
            <span class="lang-zh">提示：${escapeHtml(step.hint || "")}</span>
            <span class="lang-en" lang="en">Hint: ${escapeHtml(step.hintEn || step.hint || "")}</span>
          </div>` : ""}
          <div class="bi-pair">
            <div class="lang-zh">${formatRich(step.answerZh || "")}</div>
            <div class="lang-en" lang="en">${formatRich(step.answerEn || "")}</div>
          </div>
          ${step.formula ? `<div class="formula-block" role="math">${mathHtml(step.formula)}</div>` : ""}
        </div>
      </details>`;
    }).join("")}</div>`;
  }

  function counterexampleBlock(block) {
    if (!block) return "";
    return `
      <div class="callout danger">
        <div class="callout-icon">!</div>
        <div>
          <p><strong class="lang-zh">易错对照</strong><strong class="lang-en" lang="en">Common error</strong></p>
          <p class="lang-zh"><strong>错的说法：</strong>${escapeHtml(block.wrong || "")}</p>
          <p class="lang-en" lang="en"><strong>Incorrect:</strong> ${escapeHtml(block.wrongEn || block.wrong || "")}</p>
          <p class="lang-zh"><strong>应改成：</strong>${escapeHtml(block.correct || "")}</p>
          <p class="lang-en" lang="en"><strong>Instead:</strong> ${escapeHtml(block.correctEn || block.correct || "")}</p>
          <p class="lang-zh">${escapeHtml(block.why || "")}</p>
          <p class="lang-en" lang="en">${escapeHtml(block.whyEn || "")}</p>
        </div>
      </div>
    `;
  }

  function readProgress(weekId, lessonId) {
    const shell = window.INDUCTION_SHELL;
    if (!shell || !weekId) return { revealed: [] };
    const week = shell.getWeek(weekId);
    const item = week.lessonProgress && week.lessonProgress[lessonId];
    return item && Array.isArray(item.revealed) ? item : { revealed: [] };
  }

  function writeProgress(weekId, lessonId, revealed) {
    const shell = window.INDUCTION_SHELL;
    if (!shell || !weekId) return;
    const week = shell.getWeek(weekId);
    const lessonProgress = { ...(week.lessonProgress || {}) };
    lessonProgress[lessonId] = { revealed };
    shell.updateWeek(weekId, { lessonProgress, currentSection: week.currentSection });
  }

  function bindQa(lesson, weekId, host) {
    const list = host.querySelector(`[data-qa-list="${lesson.id}"]`);
    if (!list) return;
    list.querySelectorAll("details.qa-item").forEach((item) => {
      item.addEventListener("toggle", () => {
        const revealed = [];
        list.querySelectorAll("details.qa-item").forEach((el) => {
          if (el.open) revealed.push(Number(el.getAttribute("data-qa-index")));
        });
        writeProgress(weekId, lesson.id, revealed);
        if (item.open && lesson.animation) {
          const index = Number(item.getAttribute("data-qa-index"));
          const api = animationInstances[lesson.animation];
          if (api && typeof api.setFrame === "function") api.setFrame(index);
        }
      });
    });
  }

  function animationPanel(lesson) {
    if (!lesson.animation) return "";
    return `
      <aside class="micro-animation" data-animation="${escapeHtml(lesson.animation)}">
        <div class="animation-stage" data-stage></div>
        <p class="animation-caption" data-caption></p>
        <div class="animation-controls">
          <button type="button" class="button secondary small" data-anim="prev">上一帧</button>
          <button type="button" class="button small" data-anim="play">播放</button>
          <button type="button" class="button secondary small" data-anim="pause">暂停</button>
          <button type="button" class="button secondary small" data-anim="next">下一帧</button>
          <button type="button" class="button ghost small" data-anim="replay">重放</button>
        </div>
      </aside>
    `;
  }

  const animationInstances = {};

  function mountAnimation(lesson, host) {
    if (!lesson.animation) return;
    const panel = host.querySelector(`[data-animation="${lesson.animation}"]`);
    const factory = window.INDUCTION_ANIMATIONS && window.INDUCTION_ANIMATIONS[lesson.animation];
    if (!panel || !factory || typeof factory.mount !== "function") return;
    const api = factory.mount(panel);
    animationInstances[lesson.animation] = api;
    panel.querySelectorAll("[data-anim]").forEach((button) => {
      button.addEventListener("click", () => {
        const name = button.getAttribute("data-anim");
        if (api && typeof api[name] === "function") api[name]();
      });
    });
  }

  function renderLesson(lesson, weekId) {
    const flag = lesson.sourceFlag
      ? `<div class="source-flag${lesson.sourceFlagOfficial ? " official" : ""}">${escapeHtml(lesson.sourceFlag)}</div>`
      : "";
    const explanation = (lesson.explanationZh || lesson.explanationEn) ? `
      <div class="bi-pair">
        <div class="lang-zh">${(lesson.explanationZh || []).map((p) => formatRich(p)).join("")}</div>
        <div class="lang-en" lang="en">${(lesson.explanationEn || []).map((p) => formatRich(p)).join("")}</div>
      </div>
    ` : "";
    const check = lesson.check ? `
      <details class="qa-item">
        <summary>
          <span class="kind-badge" data-kind="boundary">自测 · Self-check</span>
          <span class="qa-label lang-zh">${escapeHtml(lesson.check)}</span>
          <span class="qa-label lang-en" lang="en">${escapeHtml(lesson.checkEn || lesson.check)}</span>
        </summary>
        <div class="qa-body">
          <div class="bi-pair">
            <div class="lang-zh">${formatRich(lesson.answer || "")}</div>
            <div class="lang-en" lang="en">${formatRich(lesson.answerEn || lesson.answer || "")}</div>
          </div>
        </div>
      </details>
    ` : "";
    const hasTheorem = !!(lesson.theorem && (lesson.theorem.statementZh || lesson.theorem.statementEn || lesson.theorem.formula));
    return `
      <section class="lesson-card" data-lesson="${escapeHtml(lesson.id)}">
        ${flag}
        <div class="lesson-layout">
          <div class="lesson-reading">
            ${hasTheorem ? theoremCard(lesson) : `<h3><span class="lang-zh">${escapeHtml(lesson.titleZh)}</span><span class="lang-en" lang="en">${escapeHtml(lesson.titleEn || "")}</span></h3>`}
            ${numericProbe(lesson.numericProbe)}
            ${symbolTable(lesson.symbols)}
            ${explanation}
            ${qaList(lesson, weekId)}
            ${counterexampleBlock(lesson.counterexample)}
            ${check}
          </div>
          ${animationPanel(lesson)}
        </div>
      </section>
    `;
  }

  function mountLessons(weekId) {
    document.querySelectorAll("[data-lesson-mount]").forEach((host) => {
      const key = host.getAttribute("data-lesson-mount");
      const bank = (window.INDUCTION_CONTENT && window.INDUCTION_CONTENT.lessons) || {};
      const list = bank[key] || [];
      host.innerHTML = list.map((lesson) => renderLesson(lesson, weekId)).join("");
      list.forEach((lesson) => {
        bindQa(lesson, weekId, host);
        mountAnimation(lesson, host);
      });
    });
  }

  function renderNetwork(weekId) {
    const nets = (window.INDUCTION_CONTENT && window.INDUCTION_CONTENT.networks) || {};
    document.querySelectorAll("[data-knowledge-network]").forEach((host) => {
      const key = host.getAttribute("data-knowledge-network");
      const net = nets[key];
      if (!net) return;
      const week = window.INDUCTION_SHELL ? window.INDUCTION_SHELL.getWeek(weekId) : { completed: [] };
      const incoming = net.incoming || {};
      const outgoing = net.outgoing || {};
      const nodes = (net.nodes || []).map((node, index) => {
        const done = (week.completed || []).includes(node.section) || (week.completed || []).includes(node.id);
        return `<a class="network-node${done ? " is-done" : ""}" href="${escapeHtml(node.href || "#")}">
          <span class="node-index">${String(index + 1).padStart(2, "0")}</span>
          <strong class="lang-zh">${escapeHtml(node.titleZh)}</strong>
          <strong class="lang-en" lang="en">${escapeHtml(node.titleEn || "")}</strong>
          <span class="node-purpose lang-zh">${escapeHtml(node.purpose || "")}</span>
          <span class="node-purpose lang-en" lang="en">${escapeHtml(node.purposeEn || "")}</span>
          <span class="node-pitfall lang-zh">易卡：${escapeHtml(node.pitfall || "")}</span>
          <span class="node-pitfall lang-en" lang="en">Watch: ${escapeHtml(node.pitfallEn || "")}</span>
        </a>`;
      }).join("");
      host.innerHTML = `
        <div class="network-meta">
          <strong class="lang-zh">本站知识网络</strong>
          <strong class="lang-en" lang="en">Knowledge network</strong>
          <p class="lang-zh">点击节点跳到对应卡片。完成标记用文字和形状表示，不只靠颜色。</p>
          <p class="lang-en" lang="en">Each node jumps to its card. Completion uses text and shape, not colour alone.</p>
        </div>
        <div class="network-route">${nodes}</div>
        <div class="network-io">
          <div>
            <strong class="lang-zh">从哪里来</strong>
            <strong class="lang-en" lang="en">Incoming</strong>
            <p class="lang-zh">${escapeHtml(incoming.zh || "")}</p>
            <p class="lang-en" lang="en">${escapeHtml(incoming.en || "")}</p>
          </div>
          <div>
            <strong class="lang-zh">下一站用在哪</strong>
            <strong class="lang-en" lang="en">Outgoing</strong>
            <p class="lang-zh">${escapeHtml(outgoing.zh || "")}</p>
            <p class="lang-en" lang="en">${escapeHtml(outgoing.en || "")}</p>
          </div>
        </div>
      `;
    });
  }

  function persistField(weekId, store, key, value) {
    const shell = window.INDUCTION_SHELL;
    if (!shell || !weekId) return;
    const week = shell.getWeek(weekId);
    const bag = { ...(week[store] || {}) };
    bag[key] = value;
    const patch = {};
    patch[store] = bag;
    shell.updateWeek(weekId, patch);
  }

  function bindDrafts(weekId) {
    const shell = window.INDUCTION_SHELL;
    if (!shell || !weekId) return;
    const week = shell.getWeek(weekId);
    document.querySelectorAll("[data-draft]").forEach((field) => {
      const key = field.getAttribute("data-draft");
      if (week.drafts && week.drafts[key] != null) field.value = week.drafts[key];
      if (!field.dataset.bound) { field.dataset.bound = "1"; field.addEventListener("input", () => persistField(weekId, "drafts", key, field.value)); }
    });
    document.querySelectorAll("[data-choice]").forEach((input) => {
      const key = input.getAttribute("data-choice");
      if (week.choices && week.choices[key] === input.value) input.checked = true;
      if (!input.dataset.bound) { input.dataset.bound = "1"; input.addEventListener("change", () => { if (input.checked) persistField(weekId, "choices", key, input.value); }); }
    });
    document.querySelectorAll("[data-reveal]").forEach((button) => {
      if (button.dataset.bound) return;
      button.dataset.bound = "1";
      button.addEventListener("click", () => {
        const id = button.getAttribute("data-reveal");
        const panel = document.querySelector(`[data-answer="${id}"]`);
        if (!panel) return;
        const willOpen = panel.hasAttribute("hidden");
        if (willOpen) panel.removeAttribute("hidden");
        else panel.setAttribute("hidden", "");
        button.setAttribute("aria-expanded", willOpen ? "true" : "false");
        button.textContent = willOpen ? "收起要点" : (button.getAttribute("data-reveal-label") || "对照要点（先自己写完再看）");
        const revealed = { ...(week.lessonProgress || {}) };
        revealed[id] = { revealed: willOpen ? [0] : [] };
        shell.updateWeek(weekId, { lessonProgress: revealed });
      });
    });
    const weekNow = shell.getWeek(weekId);
    Object.keys(weekNow.lessonProgress || {}).forEach((id) => {
      const item = weekNow.lessonProgress[id];
      if (item && Array.isArray(item.revealed) && item.revealed.length) {
        const panel = document.querySelector(`[data-answer="${id}"]`);
        const button = document.querySelector(`[data-reveal="${id}"]`);
        if (panel) panel.removeAttribute("hidden");
        if (button) {
          button.setAttribute("aria-expanded", "true");
          button.textContent = "收起要点";
        }
      }
    });
  }

  function init() {
    const weekId = document.documentElement.dataset.weekId;
    if (window.INDUCTION_SHELL) applyLanguageMode(window.INDUCTION_SHELL.getLanguageMode());
    if (typeof window.INDUCTION_MOUNT_PROBES === "function") window.INDUCTION_MOUNT_PROBES();
    renderNetwork(weekId);
    mountLessons(weekId);
    bindDrafts(weekId);
    if (typeof window.INDUCTION_AFTER_MOUNT === "function") window.INDUCTION_AFTER_MOUNT(weekId);
  }

  window.INDUCTION_LESSON_KIT = {
    applyLanguageMode,
    renderMath,
    mathHtml,
    formatRich,
    init,
    escapeHtml
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      // Shell also binds on DOMContentLoaded; run after it.
      setTimeout(init, 0);
    });
  } else {
    setTimeout(init, 0);
  }
})();
