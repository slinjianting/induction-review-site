(() => {
  "use strict";

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function cssVar(name, fallback) {
    const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return value || fallback;
  }

  function colors() {
    return {
      text: cssVar("--color-text", "#1c2823"),
      muted: cssVar("--color-text-muted", "#6b7770"),
      primary: cssVar("--color-primary", "#1f6256"),
      soft: cssVar("--color-primary-soft", "#e7f2ee"),
      danger: cssVar("--color-danger", "#a14831"),
      warning: cssVar("--color-warning", "#965f10"),
      border: cssVar("--color-border", "#d7ded5"),
      surface: cssVar("--color-surface-muted", "#f1f3ee")
    };
  }

  function makeController(frames, draw, captionEl) {
    let index = 0;
    let timer = null;
    const reduced = prefersReducedMotion();

    function show(i) {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      index = (i + frames.length) % frames.length;
      draw(index, frames[index]);
      if (captionEl) captionEl.textContent = frames[index].caption || "";
    }

    return {
      setFrame(i) {
        show(Math.max(0, Math.min(frames.length - 1, i)));
      },
      play() {
        if (reduced) {
          show(index);
          return;
        }
        if (timer) clearInterval(timer);
        timer = setInterval(() => {
          if (index >= frames.length - 1) {
            clearInterval(timer);
            timer = null;
            return;
          }
          show(index + 1);
        }, 1400);
      },
      pause() {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
      },
      next() { show(index + 1); },
      prev() { show(index - 1); },
      replay() { show(0); if (!reduced) this.play(); }
    };
  }

  function svgEl(name, attrs) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", name);
    Object.keys(attrs || {}).forEach((key) => el.setAttribute(key, attrs[key]));
    return el;
  }

  function mountModes(panel) {
    const stage = panel.querySelector("[data-stage]");
    const caption = panel.querySelector("[data-caption]");
    const svg = svgEl("svg", { viewBox: "0 0 360 200", role: "img", "aria-label": "四种归纳在数轴上的走法" });
    stage.innerHTML = "";
    stage.append(svg);

    const frames = [
      { caption: "普通归纳（定理 2.2）：从 1 出发，每次只用前一个推出后一个。", mode: "ordinary" },
      { caption: "改起点（定理 2.4）：基础步改在 m，例如 m = 3，再向右一格一格走。", mode: "shifted" },
      { caption: "向下归纳：基础步在最大的 m，每次从 k 推到 k − 1，往更小的整数走。", mode: "down" },
      { caption: "强归纳：假设从起点到 k 的整段都成立，再推出 k + 1。不一定只用紧邻的前一格。", mode: "strong" },
      { caption: "四种走法都是同一原理的变形。选错的通常不是「会不会写步骤」，而是「该从哪一格走、假设给多宽」。", mode: "summary" }
    ];

    function draw(index, frame) {
      const c = colors();
      svg.innerHTML = "";
      const title = svgEl("text", { x: 16, y: 22, fill: c.text, "font-size": "13", "font-family": "sans-serif" });
      title.textContent = ["定理 2.2", "定理 2.4", "向下归纳", "强归纳", "对照"][index];
      svg.append(title);
      const y = 110;
      svg.append(svgEl("line", { x1: 20, y1: y, x2: 340, y2: y, stroke: c.border, "stroke-width": "2" }));
      const start = frame.mode === "shifted" || frame.mode === "down" ? 3 : 1;
      for (let n = 1; n <= 8; n += 1) {
        const x = 30 + (n - 1) * 40;
        let fill = c.surface;
        let stroke = c.border;
        let shapeR = 12;
        if (frame.mode === "ordinary" && n >= 1 && n <= 4) { fill = c.soft; stroke = c.primary; }
        if (frame.mode === "shifted" && n >= 3 && n <= 6) { fill = c.soft; stroke = c.primary; }
        if (frame.mode === "down" && n <= 3) { fill = c.soft; stroke = c.primary; }
        if (frame.mode === "strong") {
          if (n <= 5) { fill = c.soft; stroke = c.primary; }
          if (n === 6) { fill = c.primary; stroke = c.primary; }
        }
        if (frame.mode === "summary") { fill = c.soft; stroke = c.primary; }
        const circle = svgEl("circle", { cx: x, cy: y, r: shapeR, fill, stroke, "stroke-width": "2" });
        if (frame.mode === "strong" && n === 6) {
          // square-ish via rounded rect to show "next after a block"
        }
        svg.append(circle);
        const label = svgEl("text", { x, y: y + 4, fill: c.text, "font-size": "11", "text-anchor": "middle", "font-family": "serif" });
        label.textContent = String(n);
        svg.append(label);
      }
      const note = svgEl("text", { x: 16, y: 170, fill: c.muted, "font-size": "12", "font-family": "sans-serif" });
      if (frame.mode === "ordinary") note.textContent = "点亮 1 → 2 → 3 → 4，箭头只连接相邻两格。";
      if (frame.mode === "shifted") note.textContent = "1 和 2 先不点亮。从 m = 3 才开始。";
      if (frame.mode === "down") note.textContent = "从 3 走向 2、再走向 1，方向反过来。";
      if (frame.mode === "strong") note.textContent = "1 到 5 整段作为假设，一次推出 6。";
      if (frame.mode === "summary") note.textContent = "先看清走法，再决定假设该写多宽。";
      svg.append(note);
      if (frame.mode === "ordinary" || frame.mode === "shifted") {
        const a0 = frame.mode === "shifted" ? 3 : 1;
        for (let n = a0; n <= (frame.mode === "shifted" ? 5 : 3); n += 1) {
          const x1 = 30 + (n - 1) * 40 + 14;
          const x2 = 30 + n * 40 - 14;
          svg.append(svgEl("path", { d: `M${x1} ${y - 22} L${x2} ${y - 22} L${x2 - 5} ${y - 27} M${x2} ${y - 22} L${x2 - 5} ${y - 17}`, fill: "none", stroke: c.primary, "stroke-width": "2" }));
        }
      }
      if (frame.mode === "down") {
        for (let n = 3; n >= 2; n -= 1) {
          const x1 = 30 + (n - 1) * 40 - 14;
          const x2 = 30 + (n - 2) * 40 + 14;
          svg.append(svgEl("path", { d: `M${x1} ${y - 22} L${x2} ${y - 22} L${x2 + 5} ${y - 27} M${x2} ${y - 22} L${x2 + 5} ${y - 17}`, fill: "none", stroke: c.primary, "stroke-width": "2" }));
        }
      }
      if (frame.mode === "strong") {
        svg.append(svgEl("rect", { x: 16, y: y - 28, width: 5 * 40 + 8, height: 16, fill: "none", stroke: c.primary, "stroke-dasharray": "4 3" }));
        svg.append(svgEl("path", { d: "M228 82 L250 82 L245 77 M250 82 L245 87", fill: "none", stroke: c.primary, "stroke-width": "2" }));
      }
    }

    const api = makeController(frames, draw, caption);
    api.setFrame(0);
    return api;
  }

  function mountHairstyle(panel) {
    const stage = panel.querySelector("[data-stage]");
    const caption = panel.querySelector("[data-caption]");
    const svg = svgEl("svg", { viewBox: "0 0 360 210", role: "img", "aria-label": "发型悖论在 k = 1 到 k = 2 断开" });
    stage.innerHTML = "";
    stage.append(svg);
    const frames = [
      { caption: "P(1) 没问题：单独一个人，跟自己发型相同是废话，但也成立。", k: 1 },
      { caption: "归纳步声称：从 k + 1 个人里去掉一个，剩下 k 个相同；再去掉另一个，也相同。于是全部相同。", k: "claim" },
      { caption: "当 k ≥ 2 时，两组剩余的人会重叠，重叠的那个人把两边的发型锁在一起。", k: 3 },
      { caption: "致命断点在 k = 1：这时 k + 1 = 2。去掉 A 剩 {B}，去掉 B 剩 {A}。两组没有交集，推不出 A 与 B 相同。", k: 2 },
      { caption: "所以归纳步并不是对所有 k ≥ 1 都成立。基础步和归纳步在 k = 1 到 k = 2 之间接不上。", k: "break" }
    ];
    function person(x, y, label, fill, stroke) {
      const g = svgEl("g", {});
      g.append(svgEl("circle", { cx: x, cy: y, r: 18, fill, stroke, "stroke-width": "2" }));
      const t = svgEl("text", { x, y: y + 5, "text-anchor": "middle", fill: stroke, "font-size": "14", "font-family": "sans-serif" });
      t.textContent = label;
      g.append(t);
      return g;
    }
    function draw(index, frame) {
      const c = colors();
      svg.innerHTML = "";
      const title = svgEl("text", { x: 16, y: 22, fill: c.text, "font-size": "13", "font-family": "sans-serif" });
      title.textContent = frame.k === 1 ? "基础步 P(1)" : frame.k === 2 || frame.k === "break" ? "断点：k = 1 → 2" : "归纳步在说什么";
      svg.append(title);
      if (frame.k === 1) {
        svg.append(person(180, 100, "A", c.soft, c.primary));
        const t = svgEl("text", { x: 180, y: 150, "text-anchor": "middle", fill: c.muted, "font-size": "12" });
        t.textContent = "一个人的集合，无法比较两个人。";
        svg.append(t);
      } else if (frame.k === 3) {
        ["A", "B", "C"].forEach((name, i) => svg.append(person(90 + i * 90, 100, name, c.soft, c.primary)));
        svg.append(svgEl("rect", { x: 60, y: 70, width: 150, height: 70, fill: "none", stroke: c.primary, "stroke-dasharray": "4 3" }));
        svg.append(svgEl("rect", { x: 150, y: 70, width: 150, height: 70, fill: "none", stroke: c.warning, "stroke-dasharray": "4 3" }));
        const t = svgEl("text", { x: 180, y: 175, "text-anchor": "middle", fill: c.muted, "font-size": "12" });
        t.textContent = "B 同时属于两组，重叠把两边锁在一起。";
        svg.append(t);
      } else {
        svg.append(person(110, 100, "A", c.soft, c.primary));
        svg.append(person(250, 100, "B", c.soft, c.danger));
        svg.append(svgEl("rect", { x: 80, y: 70, width: 60, height: 70, fill: "none", stroke: c.primary, "stroke-dasharray": "4 3" }));
        svg.append(svgEl("rect", { x: 220, y: 70, width: 60, height: 70, fill: "none", stroke: c.danger, "stroke-dasharray": "4 3" }));
        const t = svgEl("text", { x: 180, y: 175, "text-anchor": "middle", fill: c.danger, "font-size": "12" });
        t.textContent = "两组没有交集，推不出 A 与 B 发型相同。";
        svg.append(t);
      }
    }
    const api = makeController(frames, draw, caption);
    api.setFrame(0);
    return api;
  }

  function mountFermat(panel) {
    const stage = panel.querySelector("[data-stage]");
    const caption = panel.querySelector("[data-caption]");
    const svg = svgEl("svg", { viewBox: "0 0 360 210", role: "img", "aria-label": "枚举不能代替归纳步骤" });
    stage.innerHTML = "";
    stage.append(svg);
    const frames = [
      { caption: "F₀ 到 F₄ 确实都是素数。把它们列出来，只是在做基础步附近的验证。", n: 4, ok: true },
      { caption: "教材用省略号宣布：若 Fₖ 是素数，则 Fₖ₊₁ 也是素数。这一步并没有被证明。", n: 4, dots: true },
      { caption: "F₅ = 2³² + 1 = 4,294,967,297 = 641 × 6,700,417，不是素数。原命题是假的。", n: 5, ok: false },
      { caption: "教训：基础步验再多，也不能代替归纳步。枚举永远只是验证。", n: 5, lesson: true }
    ];
    function draw(index, frame) {
      const c = colors();
      svg.innerHTML = "";
      const values = ["3", "5", "17", "257", "65537", "641×6700417"];
      const labels = ["F0", "F1", "F2", "F3", "F4", "F5"];
      values.forEach((value, i) => {
        const x = 28 + (i % 3) * 112;
        const y = 40 + Math.floor(i / 3) * 70;
        const on = i <= frame.n;
        const bad = i === 5 && frame.ok === false;
        svg.append(svgEl("rect", {
          x, y, width: 100, height: 54, rx: 8,
          fill: !on ? c.surface : bad ? "#f9ebe6" : c.soft,
          stroke: !on ? c.border : bad ? c.danger : c.primary,
          "stroke-width": "2"
        }));
        const t1 = svgEl("text", { x: x + 50, y: y + 22, "text-anchor": "middle", fill: c.text, "font-size": "12" });
        t1.textContent = labels[i];
        const t2 = svgEl("text", { x: x + 50, y: y + 40, "text-anchor": "middle", fill: bad ? c.danger : c.muted, "font-size": "11" });
        t2.textContent = on ? value : (frame.dots && i === 5 ? "⋮ ?" : "…");
        svg.append(t1, t2);
      });
    }
    const api = makeController(frames, draw, caption);
    api.setFrame(0);
    return api;
  }

  function mountPostage(panel) {
    const stage = panel.querySelector("[data-stage]");
    const caption = panel.querySelector("[data-caption]");
    const svg = svgEl("svg", { viewBox: "0 0 360 220", role: "img", "aria-label": "用 3 分和 5 分邮票凑出 n ≥ 8" });
    stage.innerHTML = "";
    stage.append(svg);
    const frames = [
      { caption: "先单独验 8、9、10：8 = 3+5，9 = 3+3+3，10 = 5+5。这三格是基础步，因为后面要往回退 3。", show: [8, 9, 10], next: null },
      { caption: "要证 11。11 − 3 = 8，而 8 已经在基础步里。加上一张 3 分邮票即可。这里用到的不是 10，而是更早的 8。", show: [8, 9, 10], next: 11 },
      { caption: "同样，12 用 9，13 用 10。归纳假设必须覆盖从 8 到 n 的整段，而不能只给你前一格。", show: [8, 9, 10, 11], next: 12 },
      { caption: "若只用普通归纳的 P(n) ⇒ P(n+1)，从 10 推 11 并没有现成的 +1 邮票。缺的就是「整段假设」。", show: [8, 9, 10], next: "gap" },
      { caption: "也可以把「连续三个数都能凑出」打包成一个新命题，再用普通归纳。下一节会看到作业 Q10 正是这种等价写法。", show: [8, 9, 10, 11, 12, 13], next: null }
    ];
    function draw(index, frame) {
      const c = colors();
      svg.innerHTML = "";
      for (let n = 8; n <= 13; n += 1) {
        const x = 24 + (n - 8) * 56;
        const active = frame.show.indexOf(n) !== -1;
        const isNext = frame.next === n;
        svg.append(svgEl("rect", {
          x, y: 50, width: 48, height: 48, rx: isNext ? 6 : 24,
          fill: isNext ? c.primary : active ? c.soft : c.surface,
          stroke: isNext || active ? c.primary : c.border,
          "stroke-width": "2"
        }));
        const t = svgEl("text", { x: x + 24, y: 80, "text-anchor": "middle", fill: isNext ? "#102019" : c.text, "font-size": "16", "font-family": "serif" });
        t.textContent = String(n);
        svg.append(t);
      }
      const note = svgEl("text", { x: 24, y: 140, fill: c.muted, "font-size": "12" });
      if (frame.next === 11) note.textContent = "11 = 8 + 3，箭头从 8 出发，不是从 10。";
      else if (frame.next === 12) note.textContent = "12 = 9 + 3，同样跳过了紧邻的前一格。";
      else if (frame.next === "gap") note.textContent = "只有 P(10) 时，到 11 缺一张「1 分邮票」。";
      else if (index === 0) note.textContent = "三枚基础格：8、9、10。";
      else note.textContent = "整段落稳后，后面的数都能用 +3 得到。";
      svg.append(note);
      if (frame.next === 11) {
        svg.append(svgEl("path", { d: "M48 108 L48 160 L248 160 L248 108", fill: "none", stroke: c.primary, "stroke-width": "2" }));
      }
      if (frame.next === 12) {
        svg.append(svgEl("path", { d: "M104 108 L104 160 L304 160 L304 108", fill: "none", stroke: c.primary, "stroke-width": "2" }));
      }
    }
    const api = makeController(frames, draw, caption);
    api.setFrame(0);
    return api;
  }

  function mountSkeleton(panel) {
    const stage = panel.querySelector("[data-stage]");
    const caption = panel.querySelector("[data-caption]");
    const svg = svgEl("svg", { viewBox: "0 0 360 210", role: "img", "aria-label": "证明骨架四段" });
    stage.innerHTML = "";
    stage.append(svg);
    const frames = [
      { caption: "先声明：Let P(n) be the statement … 把要证的那句话写清楚，不要只写「对 n 用归纳法」。", on: 1 },
      { caption: "基础步必须算出具体数字。写「显然」在这门课的写法里通常不得分。", on: 2 },
      { caption: "归纳步要写清假设，并在某一步真正引用它，最后化成「把 n 换成 k+1」的形状。", on: 3 },
      { caption: "收尾点名用了哪条原理：定理 2.2、定理 2.4，或强归纳 / 完全归纳。", on: 4 },
      { caption: "写完再问三句：基础步数字对不对？假设真用到了吗？k 的范围和起点接得上吗？", on: 5 }
    ];
    const labels = ["声明 P(n)", "基础步验算", "归纳步引用假设", "结论点名原理", "三问自检"];
    function draw(index, frame) {
      const c = colors();
      svg.innerHTML = "";
      labels.forEach((label, i) => {
        const y = 18 + i * 36;
        const active = i < frame.on;
        svg.append(svgEl("rect", { x: 20, y, width: 320, height: 30, rx: i === 4 ? 4 : 15, fill: active ? c.soft : c.surface, stroke: active ? c.primary : c.border, "stroke-width": "2" }));
        const t = svgEl("text", { x: 36, y: y + 20, fill: c.text, "font-size": "13" });
        t.textContent = (i + 1) + ". " + label;
        svg.append(t);
      });
    }
    const api = makeController(frames, draw, caption);
    api.setFrame(0);
    return api;
  }

  window.INDUCTION_ANIMATIONS = {
    "induction-modes": { mount: mountModes },
    hairstyle: { mount: mountHairstyle },
    fermat: { mount: mountFermat },
    postage: { mount: mountPostage },
    skeleton: { mount: mountSkeleton }
  };
})();
