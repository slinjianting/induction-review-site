(() => {
  "use strict";

  window.INDUCTION_COURSE = {
    id: "induction-review",
    titleZh: "数学归纳法复习站",
    titleEn: "Mathematical Induction Review",
    storageKey: "induction-review:v1",
    brandMark: "ℕ",
    weeks: [
      {
        id: "diagnose",
        weekNumber: 1,
        titleZh: "诊断：先判断用哪一种",
        titleEn: "Diagnose: choose the right form",
        path: "diagnose/index.html",
        topics: ["定理 2.2", "定理 2.4", "向下归纳", "强归纳 / 完全归纳"],
        sections: ["overview", "theorems", "practice", "recap"],
        status: "available",
        purposeZh: "不看答案，先判断该用普通归纳、改起点、向下归纳，还是强归纳，并写出 P(n) 和起点。",
        purposeEn: "Without peeking, choose the right form of induction and write P(n) with its starting value."
      },
      {
        id: "write",
        weekNumber: 2,
        titleZh: "练「写对」：陈述、起点与衔接",
        titleEn: "Write it correctly",
        path: "write/index.html",
        topics: ["陈述 P(n)", "基础步验算", "相邻两步能否接上", "归纳步真用假设"],
        sections: ["overview", "fermat", "hairstyle", "question8", "recap"],
        status: "available",
        purposeZh: "盯住五件事：P(n) 怎么陈述、起点怎么选、两步能否接上、归纳步有没有真用到假设、基础步必须算出具体数字。",
        purposeEn: "Focus on stating P(n), choosing the start, connecting consecutive steps, actually using the hypothesis, and computing the base case."
      },
      {
        id: "strong",
        weekNumber: 3,
        titleZh: "强归纳专节",
        titleEn: "Strong induction",
        path: "strong/index.html",
        topics: ["术语统一", "邮资入门例", "整段假设", "Q6、FTA、E-prime、Q10"],
        sections: ["overview", "terms", "postage", "principle", "applications", "recap"],
        status: "available",
        purposeZh: "先统一术语，再用一道干净的入门例把「整段假设」和「有时要验两个基础步」写熟，再连回作业与应用。",
        purposeEn: "Unify the names, learn the whole-range hypothesis with a clean example, then return to the official applications."
      },
      {
        id: "practice",
        weekNumber: 4,
        titleZh: "综合练习：先写骨架",
        titleEn: "Practice: skeleton first",
        path: "practice/index.html",
        topics: ["按缺口选题", "先写骨架", "对照已有解答", "三问自检"],
        sections: ["overview", "guided", "checklist", "sources"],
        status: "available",
        purposeZh: "不要把官方 10 题全部对着答案重做。按诊断缺口，重练最能暴露问题的题；先写骨架，再对照解答。",
        purposeEn: "Do not rework all ten official questions against the answers. Revisit the items that expose gaps; write a skeleton before comparing."
      }
    ]
  };
})();
