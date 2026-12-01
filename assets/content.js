(() => {
  "use strict";

  const networks = {
    diagnose: {
      incoming: {
        zh: "你已经知道有普通归纳和强归纳，也记得大概要写基础步和归纳步。这一站不看答案，先练「选对工具」。",
        en: "You already know ordinary and strong induction, and the rough shape of a proof. This station is only about choosing the right form."
      },
      outgoing: {
        zh: "下一站不再选工具，而是盯住：P(n) 怎么陈述、起点怎么选、相邻两步能否接上。",
        en: "The next station keeps the form fixed and trains you to write P(n), the start, and the join between consecutive steps."
      },
      nodes: [
        { id: "thm22", section: "theorems", href: "#lesson-thm22", titleZh: "普通归纳 · 定理 2.2", titleEn: "Ordinary induction, Thm 2.2", purpose: "从 1 出发，用 P(k) 推 P(k+1)。", purposeEn: "Start at 1 and pass from P(k) to P(k+1).", pitfall: "默认一切命题都从 1 开始。", pitfallEn: "Assuming every claim starts at 1." },
        { id: "thm24", section: "theorems", href: "#lesson-thm24", titleZh: "改起点 · 定理 2.4", titleEn: "Shifted start, Thm 2.4", purpose: "基础步改在任意整数 m。", purposeEn: "The base may be any integer m.", pitfall: "起点没自己验，或把不成立的前几项硬算进去。", pitfallEn: "Not checking where the claim first becomes true." },
        { id: "downward", section: "theorems", href: "#lesson-downward", titleZh: "向下归纳", titleEn: "Downward induction", purpose: "对 n ≤ m 的命题，从 m 往更小的整数走。", purposeEn: "For statements on n ≤ m, start at m and step downward.", pitfall: "整数在 m 以下没有最小元，不能直接套原型。", pitfallEn: "There is no least integer below m." },
        { id: "strong-def", section: "theorems", href: "#lesson-strong-def", titleZh: "强归纳 / 完全归纳", titleEn: "Strong / complete induction", purpose: "假设从起点到 k 的整段都成立。", purposeEn: "Assume the whole initial segment up to k.", pitfall: "只给了 P(k)，却要用到更早的某一格。", pitfallEn: "Using an earlier case while assuming only P(k)." }
      ]
    },
    write: {
      incoming: {
        zh: "上一站已经区分四种走法。这一站用教材里的两道错例和官方作业 Q8，练把步骤写对。",
        en: "You can already tell the four forms apart. Here you practise writing the steps correctly, using two official mistakes and Question 8."
      },
      outgoing: {
        zh: "下一站专攻教材正文没有命名的强归纳，并连回作业 Q6、第 5 章和 Assessment 02。",
        en: "The next station treats strong induction, which the notes never name, and returns to Q6, Chapter 5 and Assessment 02."
      },
      nodes: [
        { id: "state-p", section: "fermat", href: "#lesson-fermat", titleZh: "陈述 P(n)", titleEn: "State P(n)", purpose: "先写出要证的那一句话。", purposeEn: "Write the exact claim being proved.", pitfall: "把「n=1 是奇数」这类无关的真话当成 P(1)。", pitfallEn: "Treating an unrelated true sentence as P(1)." },
        { id: "base-numbers", section: "fermat", href: "#lesson-fermat", titleZh: "基础步要算出数字", titleEn: "Compute the base", purpose: "验具体值，枚举再多也代替不了归纳步。", purposeEn: "A computed base never replaces the inductive step.", pitfall: "用省略号把验证伪装成证明。", pitfallEn: "Using dots as if they were a proof." },
        { id: "join", section: "hairstyle", href: "#lesson-hairstyle", titleZh: "相邻两步能否接上", titleEn: "Do the steps join?", purpose: "检查归纳步需要的 k 是否紧接在基础步之后。", purposeEn: "Check that the step applies right after the base.", pitfall: "k = 1 到 k = 2 的隐藏缺口。", pitfallEn: "A hidden gap from k = 1 to k = 2." },
        { id: "use-ih", section: "question8", href: "#lesson-q8", titleZh: "归纳步真用假设", titleEn: "Use the hypothesis", purpose: "分清：错在基础步，还是错在归纳步。", purposeEn: "Tell a wrong base from a wrong step.", pitfall: "看到命题为假就笼统说「归纳步错了」。", pitfallEn: "Blaming the step whenever the claim is false." }
      ]
    },
    strong: {
      incoming: {
        zh: "弱归纳的写法已经能自检。这一站补上教材没给名字的那一档：强归纳。",
        en: "Ordinary write-ups can already be self-checked. This station fills in the form the notes never name."
      },
      outgoing: {
        zh: "最后一站按你的缺口选题，先写骨架，再对照已有官方解答和中文思路。",
        en: "The last station picks items from your gaps: write a skeleton, then compare with the existing solutions."
      },
      nodes: [
        { id: "terms", section: "terms", href: "#lesson-terms", titleZh: "术语统一", titleEn: "Names", purpose: "强归纳就是官方解答里的 total/complete induction。", purposeEn: "Strong induction is what the official solutions call total/complete induction.", pitfall: "以为教材另有一条没学过的新原理。", pitfallEn: "Thinking the notes hid a separate axiom." },
        { id: "postage", section: "postage", href: "#lesson-postage", titleZh: "邮资入门例", titleEn: "Postage example", purpose: "看清：要用到的是 n − 3，不是 n − 1。", purposeEn: "The step uses n − 3, not n − 1.", pitfall: "只验一个基础步，后面退 3 格时落空。", pitfallEn: "One base case is not enough when the step jumps by 3." },
        { id: "principle", section: "principle", href: "#lesson-q6", titleZh: "作业 Q6 原理", titleEn: "Official Q6", purpose: "把「整段成立」打包成 Q(n)，再回到普通归纳。", purposeEn: "Pack the initial segment into Q(n) and return to ordinary induction.", pitfall: "会用强归纳，却写不出它为什么合法。", pitfallEn: "Using the form without knowing why it is legal." },
        { id: "apps", section: "applications", href: "#lesson-apps", titleZh: "FTA、E-prime、Q10", titleEn: "FTA, E-primes, Q10", purpose: "把原理放回已经见过的应用里。", purposeEn: "Put the principle back into applications you have already met.", pitfall: "以为 Q10 只能用某一种写法。", pitfallEn: "Thinking Q10 admits only one writing." }
      ]
    },
    practice: {
      incoming: {
        zh: "四种走法、写对步骤、强归纳的假设宽度，前面都练过了。现在按缺口选题。",
        en: "The four forms, the write-up, and the width of the strong hypothesis have all been practised. Now choose by your gaps."
      },
      outgoing: {
        zh: "需要时再打开旁边的讲义、官方解答或你自己的 Assessment 02 作答，对照骨架，而不是从头抄答案。",
        en: "When needed, open the notes or official solutions beside this page and compare skeletons, rather than copying answers from scratch."
      },
      nodes: [
        { id: "pick", section: "guided", href: "#guided", titleZh: "按缺口选题", titleEn: "Choose by gaps", purpose: "优先重练 Q6、Q8、Q10，而不是十题全做。", purposeEn: "Revisit Q6, Q8 and Q10 first, not all ten questions.", pitfall: "对着现成答案把 10 题再抄一遍。", pitfallEn: "Copying all ten solutions." },
        { id: "skeleton", section: "guided", href: "#lesson-skeleton", titleZh: "先写骨架", titleEn: "Skeleton first", purpose: "声明、基础步、假设、结论四段先落在纸上。", purposeEn: "State, base, hypothesis and conclusion go on paper first.", pitfall: "一打开解答就觉得自己会了。", pitfallEn: "Mistaking recognition for recall." },
        { id: "compare", section: "guided", href: "#guided", titleZh: "对照已有解答", titleEn: "Compare solutions", purpose: "官方解答看格式，中文思路看想法。", purposeEn: "Use the official write-up for form, the Chinese notes for ideas.", pitfall: "把自编思路当成官方评分标准。", pitfallEn: "Treating unofficial notes as a mark scheme." },
        { id: "three-q", section: "checklist", href: "#checklist", titleZh: "三问自检", titleEn: "Three checks", purpose: "数字、引用假设、范围衔接。", purposeEn: "Numbers, use of the hypothesis, and the join.", pitfall: "只检查代数有没有算错。", pitfallEn: "Checking only the algebra." }
      ]
    }
  };

  const lessons = {};

  lessons.theorems = [
    {
      id: "thm22",
      station: "theorems",
      titleZh: "定理 2.2 普通数学归纳法",
      titleEn: "Theorem 2.2 — Principle of mathematical induction",
      source: "Theorem 2.2; Lecture-Notes p.11–12",
      animation: "induction-modes",
      theorem: {
        statementZh: "对每个自然数 \\(n \\in \\mathbb{N}\\)，设 \\(P(n)\\) 是一个命题。若 (i) \\(P(1)\\) 为真，且 (ii) 对每个 \\(k \\in \\mathbb{N}\\)，由 \\(P(k)\\) 为真可以推出 \\(P(k+1)\\) 为真，则对一切 \\(n \\in \\mathbb{N}\\)，\\(P(n)\\) 为真。",
        statementEn: "For each \\(n \\in \\mathbb{N}\\), let \\(P(n)\\) be a statement. If (i) \\(P(1)\\) is true, and (ii) for each \\(k \\in \\mathbb{N}\\), \\(P(k)\\) is true implies \\(P(k+1)\\) is true, then \\(P(n)\\) is true for all \\(n \\in \\mathbb{N}\\).",
        hypotheses: [
          "这套讲义里的 \\(\\mathbb{N}\\) 从 1 开始，所以基础步是 \\(P(1)\\)，不是 \\(P(0)\\)。",
          "(i) 叫 base step（基础步）；(ii) 叫 induction step（归纳步）。",
          "教材把整句 \\(P(n)\\) 叫做 induction hypothesis。很多书把「假设 \\(P(k)\\) 成立」才叫归纳假设。读官方解答时，不要被这个名字绕进去。"
        ],
        formula: "P(1) \\quad\\ and\ \\quad (P(k)\\implies P(k+1)) \\quad\\implies\\quad \\forall n\\in\\mathbb{N},\\ P(n)",
        oneLineZh: "从 1 出发，每次只向前走一格。"
      },
      insight: "定理 2.2 的教材证明是反证后取最小反例，用的是自然数的良序，但讲义没有把良序写成一条独立定理。",
      numericProbe: {
        zh: "要证：对一切 \\(n \\in \\mathbb{N}\\)，\\(1+3+5+\\cdots+(2n-1)=n^2\\)。先看 \\(n=1\\)：左边是 1，右边是 \\(1^2=1\\)。这只说明基础步成立，还不能下结论。",
        en: "For the claim \\(1+3+\\cdots+(2n-1)=n^2\\), the case \\(n=1\\) only checks the base. It does not finish the proof."
      },
      symbols: [
        ["P(n)", "the statement at n", "第 n 格上的那句命题", "教材称它为 induction hypothesis"],
        ["base step", "condition (i)", "基础步", "必须算出具体数字"],
        ["induction step", "condition (ii)", "归纳步", "要用到假设，并凑回 n=k+1 的形状"]
      ],
      explanationZh: [
        "普通归纳适合「从 1 开始、每一步只需要前一格」的命题：求和公式、许多整除式、把二元法则推广到 n 项，都是这一类。",
        "写的时候固定四句：先声明 \\(P(n)\\) 是什么；再验 \\(P(1)\\)；然后假设某个 \\(k\\) 处成立，推出 \\(k+1\\)；最后点名定理 2.2。"
      ],
      explanationEn: [
        "Use ordinary induction when the claim starts at 1 and the step only needs the previous case.",
        "The write-up has four sentences: state P(n), check P(1), pass from k to k+1, and cite Theorem 2.2."
      ],
      qaSteps: [
        {
          kind: "definition",
          labelZh: "教材里的「归纳假设」",
          labelEn: "The phrase induction hypothesis",
          questionZh: "在这套讲义里，induction hypothesis 指的是哪一句？",
          questionEn: "In these notes, what does “induction hypothesis” refer to?",
          hint: "不要按其它教材的习惯自动翻译。",
          hintEn: "Do not import the phrase from another book.",
          answerZh: "结论：指整句 P(n)，不是单指「假设 P(k) 成立」那一步。写证明时，仍要把「假设 P(k) 为真」写清楚，只是名称不要和教材打架。",
          answerEn: "It is the whole statement P(n), not only the assumed case P(k). You should still write “assume P(k) is true” in the step."
        },
        {
          kind: "derivation",
          labelZh: "最小反例",
          labelEn: "Minimal counterexample",
          questionZh: "教材怎样证明定理 2.2？这一步和后面的强归纳有什么关系？",
          questionEn: "How do the notes prove Theorem 2.2, and how does that meet strong induction later?",
          hint: "看证明里 “by taking the smallest such n̄”。",
          hintEn: "Look at the phrase “by taking the smallest such n̄”.",
          answerZh: "结论：用反证，取使 P 失败的最小自然数 n̄。因为 P(1) 真，所以 n̄ > 1，于是 P(n̄−1) 真，再由归纳步推出 P(n̄) 真，矛盾。取最小反例，就是后面把「前面全部成立」当成假设的同一件工具。",
          answerEn: "The proof takes the least counterexample. That same idea — everything before a point is already known — is what strong induction writes into the hypothesis."
        },
        {
          kind: "boundary",
          labelZh: "什么时候不够用",
          labelEn: "When this is not enough",
          questionZh: "什么样的证明会让定理 2.2 显得不够？",
          questionEn: "When does Theorem 2.2 feel too narrow?",
          hint: "想一想：归纳步要用的那个更早的对象，是不是恰好是 k。",
          hintEn: "Ask whether the earlier object you need is exactly the predecessor.",
          answerZh: "结论：只要归纳步用到的不是 k，而是某个更小的、位置不固定的数，只假设 P(k) 就不够。分解问题、递推关系、一次后退好几格，都是这种场合。",
          answerEn: "If the step needs some earlier case, not necessarily k itself, assuming only P(k) is not enough."
        },
        {
          kind: "computation",
          labelZh: "基础步不是证明的结束",
          labelEn: "The base is not the proof",
          questionZh: "为什么把 n=1,2,3,4,5 都算对了，仍然不能宣布命题成立？",
          questionEn: "Why is checking the first five values not a proof?",
          hint: "回想教材例 2.7 的省略号。",
          hintEn: "Think of the dots in Example 2.7.",
          answerZh: "结论：那只是更多的验证。归纳法要的是「从任意一格都能走到下一格」这条普遍规则。少了归纳步，链条没有发动机。",
          answerEn: "Those checks are still only checks. The engine is the universal step from k to k+1."
        }
      ]
    },
    {
      id: "thm24",
      station: "theorems",
      titleZh: "定理 2.4 起点可以不是 1",
      titleEn: "Theorem 2.4 — induction from an arbitrary integer",
      source: "Theorem 2.4; Lecture-Notes p.12–13",
      theorem: {
        statementZh: "固定一个整数 \\(m \\in \\mathbb{Z}\\)。设对每个整数 \\(n \\ge m\\) 都有命题 \\(P(n)\\)。若 (i) \\(P(m)\\) 为真，且 (ii) 对每个 \\(k \\ge m\\)，由 \\(P(k)\\) 为真可以推出 \\(P(k+1)\\) 为真，则对一切整数 \\(n \\ge m\\)，\\(P(n)\\) 为真。",
        statementEn: "For a fixed integer \\(m \\in \\mathbb{Z}\\), let \\(P(n)\\) be a statement for each integer \\(n \\ge m\\). If (i) \\(P(m)\\) is true and (ii) for each \\(k \\ge m\\), \\(P(k)\\) implies \\(P(k+1)\\), then \\(P(n)\\) is true for all integers \\(n \\ge m\\).",
        hypotheses: [
          "\\(m\\) 可以是 0、负数，也可以是 3、4、5 这类「命题从某格才开始成立」的正整数。",
          "教材的证明是令 \\(Q(n)=P(n+m-1)\\)（对 \\(n \\in \\mathbb{N}\\)），把问题送回定理 2.2。"
        ],
        formula: "P(m)\\quad\\ and\ \\quad (k\\ge m:\\ P(k)\\implies P(k+1)) \\quad\\implies\\quad \\forall n\\ge m,\\ P(n)",
        oneLineZh: "定理 2.2 就是 m = 1 的特例。看到「n ≥ 3」就换定理 2.4。"
      },
      numericProbe: {
        zh: "教材例 2.5 要证 \\(3^n \\ge 10+2^n\\) 对一切 \\(n \\ge 3\\) 成立。\\(n=2\\) 时 \\(9 \\ge 10+4\\) 是假的，所以起点不能取 1 或 2。\\(n=3\\) 时 \\(27 \\ge 18\\)，这才是基础步。",
        en: "In Example 2.5 the inequality fails at n = 2, so the base is n = 3, not n = 1."
      },
      symbols: [
        ["m", "starting index", "起点", "要自己验，不是随便取"],
        ["Q(n)=P(n+m-1)", "reduction to Theorem 2.2", "把起点翻译回从 1 开始", "官方证明的手法"]
      ],
      explanationZh: [
        "不等式和阶乘比较最常见的卡点，就是命题并非对所有自然数成立，只从某一个 m 开始成立。先找到第一个成立的格子，再写归纳步。",
        "归纳步里用到的不等式（例如 k ≥ 4 所以 k+1 > 2）必须写理由，而且这个理由要和起点接得上。"
      ],
      explanationEn: [
        "Inequalities often start to hold only after some m. Find that m first.",
        "Any estimate in the step, such as k+1 > 2, must be justified using k ≥ m."
      ],
      qaSteps: [
        {
          kind: "computation",
          labelZh: "起点要自己验",
          labelEn: "Check the start",
          questionZh: "若要证 \\(n! > 2^n\\)，起点能不能取 1？该取几？",
          questionEn: "For \\(n! > 2^n\\), can the induction start at 1? Where should it start?",
          hint: "先算 n=1,2,3,4。",
          hintEn: "Compute n = 1,2,3,4 first.",
          answerZh: "结论：不能从 1 起。1! = 1 并不大于 2，2! = 2 并不大于 4，3! = 6 并不大于 8，4! = 24 > 16。起点是 4，应引用定理 2.4。",
          answerEn: "It fails for n = 1,2,3 and first holds at n = 4. Use Theorem 2.4 with m = 4.",
          formula: "4! = 24 > 16 = 2^4"
        },
        {
          kind: "derivation",
          labelZh: "怎样回到定理 2.2",
          labelEn: "Reduction to Theorem 2.2",
          questionZh: "为什么令 Q(n) = P(n+m−1) 就能用定理 2.2？",
          questionEn: "Why does Q(n) = P(n+m−1) reduce the claim to Theorem 2.2?",
          hint: "看 Q(1) 和 Q(k)⇒Q(k+1) 分别是什么。",
          hintEn: "Translate Q(1) and the step for Q.",
          answerZh: "结论：Q(1) 就是 P(m)，Q(k)⇒Q(k+1) 就是 P(k+m−1)⇒P(k+m)。于是 Q 满足定理 2.2，再把变量翻译回去，就得到一切 n ≥ m。",
          answerEn: "Q(1) is P(m), and the step for Q is the step for P starting at m."
        },
        {
          kind: "boundary",
          labelZh: "结论句里的范围",
          labelEn: "The range in the conclusion",
          questionZh: "用了定理 2.4 之后，结论句该怎么写？",
          questionEn: "How should the conclusion be phrased after Theorem 2.4?",
          hint: "不要仍写成 for all n ∈ ℕ。",
          hintEn: "Do not automatically write “for all n in N”.",
          answerZh: "结论：要写 for all integers n ≥ m，并点名定理 2.4。如果仍写「对一切自然数」，范围就和基础步对不上。",
          answerEn: "Write “for all integers n ≥ m” and cite Theorem 2.4."
        },
        {
          kind: "counterexample",
          labelZh: "把不成立的项算进基础步",
          labelEn: "Starting too early",
          questionZh: "有人从 n=1 写起，发现前三项不成立，却说「这些是例外，从后面开始归纳」。这样行吗？",
          questionEn: "May one ignore early exceptions and start the induction later without changing the statement?",
          hint: "命题的范围必须和原理的范围一致。",
          hintEn: "The range of the claim must match the theorem you cite.",
          answerZh: "结论：不行。要么改写命题为「对一切 n ≥ m」，用定理 2.4；要么承认原命题对全部自然数不真。不能在同一句 P(n) 里既说「对一切 n」，又偷偷改起点。",
          answerEn: "Rewrite the claim as “for all n ≥ m”, or admit that the unrestricted claim is false."
        }
      ]
    }
  ];

  window.INDUCTION_CONTENT = window.INDUCTION_CONTENT || {};
  window.INDUCTION_CONTENT.networks = Object.assign(window.INDUCTION_CONTENT.networks || {}, networks);
  window.INDUCTION_CONTENT.lessons = Object.assign(window.INDUCTION_CONTENT.lessons || {}, lessons);
})();
(() => {
  "use strict";
  const lessons = {};

  lessons.theorems2 = [
    {
      id: "downward",
      station: "theorems",
      titleZh: "向下归纳：从 m 往更小的整数走",
      titleEn: "Downward induction",
      source: "Official Q2 idea; not a numbered theorem in the notes",
      sourceFlag: "下面的陈述是复习站根据官方作业 Question 2 的解法整理的，不是教材里的独立定理编号。",
      theorem: {
        statementZh: "固定整数 \\(m\\)。设对每个整数 \\(n \\le m\\) 都有命题 \\(P(n)\\)。若 (i) \\(P(m)\\) 为真，且 (ii) 对每个 \\(k \\le m\\)，由 \\(P(k)\\) 为真可以推出 \\(P(k-1)\\) 为真，则对一切整数 \\(n \\le m\\)，\\(P(n)\\) 为真。",
        statementEn: "Fix an integer \\(m\\). If \\(P(m)\\) is true and, for each \\(k \\le m\\), \\(P(k)\\) implies \\(P(k-1)\\), then \\(P(n)\\) is true for all integers \\(n \\le m\\).",
        hypotheses: [
          "整数在 m 以下没有最小元，会一直降到负无穷，所以不能把「取最小反例」直接套在这条链上。",
          "合法做法是做变量替换，例如令 \\(Q(n)=P(m-n+1)\\)，把「往下数」翻译成「往上数」，再套定理 2.2 或 2.4。"
        ],
        formula: "P(m)\\quad\\ and\ \\quad (P(k)\\implies P(k-1)) \\quad\\implies\\quad \\forall n\\le m,\\ P(n)",
        oneLineZh: "基础步验最大的那一格，归纳步从 k 走到 k−1。"
      },
      numericProbe: {
        zh: "假如要证明「一切整数 n ≤ 5 都满足某句 P(n)」。先验 P(5)，再说明「若 P(k) 真则 P(k−1) 真」。不能先验 P(1)，因为这条链的起点在 5 那一端。",
        en: "To prove a statement for all n ≤ 5, the base is P(5), not P(1)."
      },
      symbols: [
        ["P(m)", "base at the top", "最大端的基础步", "方向和定理 2.4 相反"],
        ["Q(n)=P(m-n+1)", "translation to upward induction", "把向下翻成向上", "官方 Q2 解答的手法"]
      ],
      explanationZh: [
        "向下归纳在这门课里不是另起一条公理，只是把指标反过来后，仍然使用定理 2.2 或 2.4。",
        "看见「对一切小于等于某数的整数」时，先问自己：链条的起点在哪一端？"
      ],
      explanationEn: [
        "Downward induction is not a new axiom; it is Theorem 2.2 or 2.4 after a change of index.",
        "When the claim runs over all integers below a bound, ask which end is the base."
      ],
      qaSteps: [
        {
          kind: "definition",
          labelZh: "基础步在哪一端",
          labelEn: "Where the base sits",
          questionZh: "对 n ≤ m 的命题，基础步为什么是 P(m) 而不是 P(1)？",
          questionEn: "Why is the base P(m), not P(1), when the claim runs over n ≤ m?",
          hint: "想一想递推的方向。",
          hintEn: "Look at the direction of the step.",
          answerZh: "结论：归纳步是从 k 推到 k−1，链条从大走到小，所以要先钉住最大的那一格 P(m)。P(1) 在这条链里既不是起点，也可能根本不在讨论范围内。",
          answerEn: "The step goes from k to k−1, so the chain is anchored at the largest value m."
        },
        {
          kind: "derivation",
          labelZh: "变量替换",
          labelEn: "The change of index",
          questionZh: "令 Q(n)=P(m−n+1) 之后，Q(1) 和「Q(k)⇒Q(k+1)」分别对应 P 的哪一句？",
          questionEn: "After setting Q(n)=P(m−n+1), what do Q(1) and the step for Q become in terms of P?",
          hint: "把 n=1 和 n=k, k+1 代进去。",
          hintEn: "Substitute n = 1 and n = k, k+1.",
          answerZh: "结论：Q(1)=P(m)，这是基础步。Q(k)⇒Q(k+1) 就是 P(m−k+1)⇒P(m−k)，也就是从某一格走到更小的一格。于是 Q 可以用普通归纳。",
          answerEn: "Q(1) is P(m). The step for Q is precisely the downward step for P."
        },
        {
          kind: "boundary",
          labelZh: "为什么不能直接取最小反例",
          labelEn: "No least integer",
          questionZh: "为什么「在全体整数里取最小反例」不能直接用在 n ≤ m 这条链上？",
          questionEn: "Why can one not take a least counterexample directly inside all integers ≤ m?",
          hint: "整数没有下界。",
          hintEn: "The integers are not bounded below.",
          answerZh: "结论：小于 m 的整数可以一直往下走，没有最小元。最小反例这个方法依赖「自然数的非空子集有最小元」。所以要先把问题翻译回从 1 往上走的那条链。",
          answerEn: "The integers ≤ m have no least element. Least-counterexample arguments need the well-ordering of the natural numbers."
        },
        {
          kind: "counterexample",
          labelZh: "方向写反",
          labelEn: "The wrong direction",
          questionZh: "有人在 n ≤ m 的题目里仍写「假设 P(k) 推出 P(k+1)」。会出什么问题？",
          questionEn: "What goes wrong if one still writes P(k)⇒P(k+1) for a claim on n ≤ m?",
          hint: "k+1 可能已经大于 m，而且方向和要证的范围相反。",
          hintEn: "k+1 may already exceed m.",
          answerZh: "结论：方向反了。你要进入的是更小的整数，不是更大的整数。这样写出的归纳步，即使形式上很像定理 2.2，也证不到题目要求的范围。",
          answerEn: "The step points the wrong way and does not cover integers below m."
        }
      ]
    },
    {
      id: "strong-def",
      station: "theorems",
      titleZh: "强归纳：假设写成一整段",
      titleEn: "Strong induction: a whole initial segment",
      source: "Official Q6; official solutions say total/complete induction",
      sourceFlag: "教材正文没有 strong induction / complete induction 这个词。下面的陈述来自官方作业 Question 6，官方解答称之为 total/complete induction。",
      sourceFlagOfficial: true,
      theorem: {
        statementZh: "设 \\(m\\) 为整数，\\(P(n)\\) 对每个 \\(n \\ge m\\) 是一句命题。若 (i) \\(P(m)\\) 为真，且 (ii) 对每个 \\(k \\ge m\\)，只要「所有满足 \\(m \\le n \\le k\\) 的 P(n) 都真」就能推出 \\(P(k+1)\\) 为真，则对一切 \\(n \\ge m\\)，\\(P(n)\\) 为真。",
        statementEn: "If P(m) is true and, for each k ≥ m, the truth of P(n) for all m ≤ n ≤ k implies P(k+1), then P(n) holds for every n ≥ m.",
        hypotheses: [
          "和定理 2.4 的唯一差别：假设从「P(k) 这一格」升级成「从 m 到 k 的整段」。",
          "基础步仍然要验。有时要验两个甚至三个，因为归纳步可能一次后退好几格。",
          "它不是一条新的公理：官方解答的办法是令 Q(n) 表示「P(l) 对所有 m ≤ l ≤ n 都真」，再套普通归纳。"
        ],
        formula: "P(m)\\quad\\ and\ \\quad \(\\forall n\\ (m\\le n\\le k)\\ P(n)\)\\implies P(k+1)",
        oneLineZh: "强在假设，不强在起点。一次给一整段，是因为下一步不一定用前一格。"
      },
      numericProbe: {
        zh: "后面邮资例里，要证 11 能用 3 分和 5 分凑出，用到的是已经成立的 8，因为 11 = 8 + 3。如果你手里只有「前一格 10」，并没有一张 1 分邮票可以把 10 变成 11。",
        en: "In the postage example, 11 is reached from 8 by adding 3, not from 10. A hypothesis that only gives you 10 is not enough."
      },
      symbols: [
        ["m \\le n \\le k", "the whole initial segment", "整段假设", "强归纳的「强」在这里"],
        ["total / complete induction", "official solution wording", "官方解答用的名字", "本站与「强归纳」视为同一原理"]
      ],
      explanationZh: [
        "判断要不要用强归纳，只问一句：归纳步里，我真正调用的那一格，是不是一定是 k？如果可能是更早的某一格，就把假设写成一整段。",
        "这一站只先把原理放在桌上。第 3 站会用一道自编的邮资例把「两个基础步」和「整段假设」写熟，再连回 Q6、第 5 章和 Assessment 02。"
      ],
      explanationEn: [
        "Use a whole-range hypothesis when the step may need an earlier case, not necessarily k.",
        "Station 3 will practise this with a postage example, then return to Q6 and the official applications."
      ],
      qaSteps: [
        {
          kind: "definition",
          labelZh: "两个名字是同一件事",
          labelEn: "Two names, one principle",
          questionZh: "「强归纳」和官方解答里的 total/complete induction 是不是两套原理？",
          questionEn: "Are “strong induction” and “total/complete induction” different principles?",
          hint: "看官方 Q6 的条件 (ii)。",
          hintEn: "Look at condition (ii) in official Question 6.",
          answerZh: "结论：是同一件事。教材正文没有给它起名，官方解答在 Q6 末尾才写下 total/complete induction。本站统一称为强归纳，并在正式场合同时写上官方用名。",
          answerEn: "They are the same principle. The notes never name it; the official solutions do, at Question 6."
        },
        {
          kind: "boundary",
          labelZh: "基础步还在",
          labelEn: "The base remains",
          questionZh: "用了更强的假设，还要不要验基础步？为什么有时要验两格？",
          questionEn: "Does a stronger hypothesis remove the need for a base? Why are two bases sometimes required?",
          hint: "想一想归纳步要往回退几格。",
          hintEn: "See how far the step looks backward.",
          answerZh: "结论：基础步必须验。强在假设，不强在起点。如果归纳步调用的是 n−2 或 n−3，那么最前面那几格没有「更早的格子」可用，必须单独验。",
          answerEn: "The base is still required. If the step looks two or three places back, the first few values have to be checked separately."
        },
        {
          kind: "derivation",
          labelZh: "它能从定理 2.2 推出来",
          labelEn: "It follows from Theorem 2.2",
          questionZh: "怎样用普通归纳证明强归纳原理本身？",
          questionEn: "How is the strong principle deduced from ordinary induction?",
          hint: "把「前若干个都对」打包成新命题 Q(n)。",
          hintEn: "Pack the initial segment into a new statement Q(n).",
          answerZh: "结论：令 Q(n) 表示「P(l) 对所有 m ≤ l ≤ n 都真」。Q(m) 就是 P(m)。若 Q(k) 真，条件 (ii) 正好给出 P(k+1)，于是 Q(k+1) 真。再套定理 2.4（起点为 m）或先平移再套定理 2.2。",
          answerEn: "Let Q(n) say that P holds on the whole segment from m to n. Ordinary induction on Q is strong induction on P."
        },
        {
          kind: "counterexample",
          labelZh: "假设写窄了",
          labelEn: "A hypothesis that is too narrow",
          questionZh: "若归纳步要用到 P(k−1) 和 P(k)，却只写了「假设 P(k) 成立」，错在哪里？",
          questionEn: "What is wrong if the step needs both P(k−1) and P(k), but you only assume P(k)?",
          hint: "你引用了一句你没有假设的话。",
          hintEn: "You would be citing a sentence you did not assume.",
          answerZh: "结论：那一步没有依据。不是代数算错，而是假设的宽度不够。应改成：假设对所有 m ≤ n ≤ k，P(n) 都真。",
          answerEn: "The citation is unjustified. Widen the hypothesis to the whole segment up to k."
        }
      ]
    }
  ];

  window.INDUCTION_CONTENT = window.INDUCTION_CONTENT || {};
  window.INDUCTION_CONTENT.lessons = window.INDUCTION_CONTENT.lessons || {};
  window.INDUCTION_CONTENT.lessons.theorems = (window.INDUCTION_CONTENT.lessons.theorems || []).concat(lessons.theorems2);
})();
(() => {
  "use strict";

  const writeLessons = {
    fermat: [
      {
        id: "fermat",
        station: "fermat",
        titleZh: "教材例 2.7：费马数，错在用枚举代替归纳步",
        titleEn: "Example 2.7 — Fermat numbers",
        source: "Example 2.7; Lecture-Notes p.14",
        sourceFlag: "官方教材例 2.7。讲义只要求你找出错误，没有在正文给出标准答案。下面的解说是复习站根据讲义原文整理的。",
        sourceFlagOfficial: true,
        animation: "fermat",
        theorem: {
          statementZh: "教材给出的命题是：一切形如 \\(F_n = 2^{2^n}+1\\) 的数（\\(n \\in \\mathbb{N}_0\\)）都是素数。它先验证 \\(F_0,\\ldots,F_4\\) 都是素数，再用省略号宣布归纳步成立。",
          statementEn: "The notes claim that every Fermat number \\(F_n=2^{2^n}+1\\) is prime, after checking F_0 through F_4 and writing a row of dots.",
          hypotheses: [
            "基础步附近的验证：F_0=3，F_1=5，F_2=17，F_3=257，F_4=65537，确实都是素数。",
            "教材接着写：Hence, for k ∈ ℕ₀, if F_k is prime, then F_{k+1} is prime. 这一句并没有被证明。"
          ],
          formula: "F_n = 2^{2^n}+1",
          oneLineZh: "基础步验再多，也不能代替归纳步。"
        },
        numericProbe: {
          zh: "F_5 = 2^{32}+1 = 4294967297 = 641 \\times 6700417，不是素数。所以原命题本身是假的；那条「证明」不可能是对的。",
          en: "F_5 = 2^{32}+1 = 641 × 6,700,417 is composite, so the claim is false."
        },
        symbols: [
          ["F_n", "Fermat number", "费马数", "这里的指数是 2^n，不是 2n"],
          ["\\mathbb{N}_0", "natural numbers including 0", "包含 0 的自然数", "因此基础步从 n=0 看起"]
        ],
        explanationZh: [
          "先把错误写成一句结论：条件 (ii) 根本没有被证明。省略号不是证明。",
          "这件事还提醒你：P(n) 必须是「F_n 是素数」这一句。把前五个值列出来，只是在做验证，不是在写归纳步。"
        ],
        explanationEn: [
          "The mistake is that condition (ii) was never proved. A row of dots is not a proof.",
          "P(n) is the sentence “F_n is prime”. Listing early values does not write the inductive step."
        ],
        qaSteps: [
          {
            kind: "definition",
            labelZh: "这道题的 P(n) 是哪一句",
            labelEn: "What P(n) should be",
            questionZh: "如果要认真用归纳法讨论费马数，P(n) 该怎么陈述？",
            questionEn: "If one really tried to use induction here, how should P(n) be stated?",
            hint: "写完整的一句话，不要只写 F_n。",
            hintEn: "Write a complete sentence.",
            answerZh: "结论：令 P(n) 为「F_n 是素数」。基础步是验某一个起点上的这句命题，例如 P(0)。归纳步则必须证明：若 F_k 是素数，则 F_{k+1} 是素数。教材恰好缺了这第二步。",
            answerEn: "Let P(n) be “F_n is prime”. The missing piece is a genuine proof that P(k) implies P(k+1)."
          },
          {
            kind: "counterexample",
            labelZh: "错在哪一步",
            labelEn: "Where the argument fails",
            questionZh: "这段「证明」是基础步错了，还是归纳步错了？",
            questionEn: "Is the error in the base or in the step?",
            hint: "F_0 到 F_4 的验证并没有算错。",
            hintEn: "The checks of F_0 to F_4 are correct.",
            answerZh: "结论：错在归纳步——更准确说，归纳步被省略号冒充了，它根本不存在。基础步附近的那些验证可以算对，但它们代替不了「从任意 k 走到 k+1」。",
            answerEn: "The early checks are fine. The inductive step is simply missing."
          },
          {
            kind: "computation",
            labelZh: "反例 F_5",
            labelEn: "The counterexample F_5",
            questionZh: "为什么指出 F_5 就足以说明原命题为假？还要不要再往下算 F_6？",
            questionEn: "Why is F_5 enough to refute the claim? Must one also compute F_6?",
            hint: "要推翻「对一切 n 都成立」，一个反例就够。",
            hintEn: "One counterexample refutes a universal claim.",
            answerZh: "结论：一个反例就够。F_5 不是素数，命题已经失败。再算 F_6 既不是证明，也不是必要的反驳。",
            answerEn: "A single counterexample is enough. There is no need to compute F_6."
          },
          {
            kind: "boundary",
            labelZh: "验证与证明的边界",
            labelEn: "Checks versus proofs",
            questionZh: "如果一个命题其实是真的，只把前二十项算对，算不算归纳证明？",
            questionEn: "If a claim happens to be true, is checking the first twenty cases an induction proof?",
            hint: "真和被证明不是同一件事。",
            hintEn: "Truth and proof are different.",
            answerZh: "结论：不算。命题为真，只说明「有可能被证明」；归纳证明仍然要写出普遍的归纳步。例 2.7 之所以适合当反面教材，是因为它同时还是假命题，错误暴露得更清楚。",
            answerEn: "No. Even a true claim is not proved by a long list of checks."
          }
        ],
        counterexample: {
          wrong: "F_0 到 F_4 都是素数，所以后面也都是素数。",
          wrongEn: "F_0 through F_4 are prime, hence all later F_n are prime.",
          correct: "必须证明从 F_k 素数能推出 F_{k+1} 素数；事实上 F_5 已经不是素数。",
          correctEn: "One must prove that primality passes from F_k to F_{k+1}; F_5 is already composite.",
          why: "枚举只能验证，不能代替归纳步。",
          whyEn: "Enumeration can only check; it cannot replace the inductive step."
        },
        check: "用一句话说明：为什么「我已经验了前五项」在归纳法里仍然不够。",
        checkEn: "In one sentence: why are the first five checks still not enough?",
        answer: "因为归纳法要的是对任意 k 都能走到 k+1 的普遍规则，而不是一张更长的验证表。",
        answerEn: "Induction needs a uniform rule from k to k+1, not a longer table of checks."
      }
    ],
    hairstyle: [
      {
        id: "hairstyle",
        station: "hairstyle",
        titleZh: "教材例 2.8：发型悖论，错在两步接不上",
        titleEn: "Example 2.8 — the hairstyle fallacy",
        source: "Example 2.8; Lecture-Notes p.14",
        sourceFlag: "官方教材例 2.8。讲义同样只要求找出错误。下面的解说是复习站根据讲义原文整理的。",
        sourceFlagOfficial: true,
        animation: "hairstyle",
        theorem: {
          statementZh: "错误命题：房间里任意 n 个人发型都相同。错误证明先说 P(1) 显然成立，再声称：从 k+1 个人里去掉一个，剩下 k 个人由假设发型相同；再去掉另一个人，剩下的也相同；于是全部相同。",
          statementEn: "The false claim is that any n people in the room have the same hairstyle. The false step removes one person, then another, and concludes that everyone matches.",
          hypotheses: [
            "P(1) 确实为真：单独一个人与自己发型相同。",
            "归纳步并不是对所有 k ≥ 1 都合法。要让两组剩余的人把发型锁在一起，这两组必须有重叠，这需要 k ≥ 2。"
          ],
          formula: "P(k)\\ \\ does not imply\ \\ P(k+1)\\ \\ when\ \\ k=1",
          oneLineZh: "写归纳步时，检查它用到的 k 的范围是否真的接在基础步之后的第一格。"
        },
        numericProbe: {
          zh: "取 k=1，则 k+1=2。去掉 A，剩下 {B}；去掉 B，剩下 {A}。两个单人集合都「发型相同」，但它们没有公共元素，推不出 A 与 B 相同。",
          en: "When k = 1 there are two people. The leftover sets {B} and {A} are disjoint, so they cannot transfer a hairstyle."
        },
        symbols: [
          ["P(n)", "any n people have the same hairstyle", "任意 n 个人发型相同", "先把这句话写清楚"],
          ["k=1 \\to k+1=2", "the first step after the base", "基础步后面的第一格", "两组必须有交集才能传递"]
        ],
        explanationZh: [
          "这道例题的价值不是发型，而是「相邻两步能否接上」。P(1) 对，归纳步在 k ≥ 2 时看起来也像那么回事，偏偏从 1 走到 2 这一格是空的。",
          "以后每写完归纳步，都问：我在这一步默认 k 至少是多少？这个下界和基础步给的起点，中间有没有缺口？"
        ],
        explanationEn: [
          "The point is the join: the base is fine, and the step may work for k ≥ 2, but it fails at the first step from 1 to 2.",
          "After writing a step, ask what lower bound on k it silently uses."
        ],
        qaSteps: [
          {
            kind: "definition",
            labelZh: "P(n) 怎么陈述",
            labelEn: "How to state P(n)",
            questionZh: "这道题的 P(n) 该怎样写，才不会和「房间里恰好有 n 个人」混在一起？",
            questionEn: "How should P(n) be phrased?",
            hint: "教材写的是 For any n people in this room…",
            hintEn: "The notes say: for any n people in this room…",
            answerZh: "结论：P(n) 是「从这个房间里任意取出 n 个人，他们的发型都相同」。不是「房间总人数等于 n」。陈述一窄，后面去掉一个人的论证就会对不上。",
            answerEn: "P(n) says that any n people from the room have the same hairstyle, not that the room has size n."
          },
          {
            kind: "counterexample",
            labelZh: "缺口在哪一格",
            labelEn: "Where the join fails",
            questionZh: "为什么偏偏是 k=1 到 k=2 这一步断了，而不是后面某一步？",
            questionEn: "Why does the argument fail at k = 1 rather than later?",
            hint: "看两组剩余的人有没有交集。",
            hintEn: "Look at whether the two leftover groups overlap.",
            answerZh: "结论：只有当剩下的两组至少有一个公共的人时，才能把「左边相同」和「右边相同」锁成「全部相同」。k=1 时两组都是单人且不相交；k≥2 时会有重叠。所以缺口正好卡在基础步后面的第一格。",
            answerEn: "The two leftover groups overlap only when k ≥ 2. At k = 1 they are disjoint, so the first step after the base is empty."
          },
          {
            kind: "derivation",
            labelZh: "基础步没有错",
            labelEn: "The base is fine",
            questionZh: "能不能说「基础步也是错的」？",
            questionEn: "Is the base step also wrong?",
            hint: "一个人跟自己比，这句话本身成不成立？",
            hintEn: "Is a single person comparable with themselves?",
            answerZh: "结论：基础步没有错。一个人的发型与自己相同，这是真的。整段论证的问题是归纳步对 k=1 不成立，因此链条无法从 P(1) 走到 P(2)。",
            answerEn: "The base is true. The step does not apply at k = 1, so the chain never reaches two people."
          },
          {
            kind: "boundary",
            labelZh: "自检第三问",
            labelEn: "The third checklist question",
            questionZh: "写完证明后的三问里，哪一问专门在防这道例题？",
            questionEn: "Which of the three end-of-proof questions is aimed at this example?",
            hint: "三问是：数字、引用假设、范围衔接。",
            hintEn: "Numbers, use of the hypothesis, and the join.",
            answerZh: "结论：第三问——归纳步用的 k 范围，和基础步给的起点接得上吗？例 2.8 就是这问的标准反面教材。",
            answerEn: "The third question: does the range required by the step sit immediately after the base?"
          }
        ],
        check: "如果有人把基础步改成 P(2)，再对 k ≥ 2 写归纳步，这个论证还剩什么问题？",
        checkEn: "If one started at P(2) and used the step only for k ≥ 2, what would still be wrong?",
        answer: "论证结构可以接上了，但命题仍然是假的：两个人完全可以发型不同，P(2) 本身不成立。改起点不能把假命题救成真命题。",
        answerEn: "The join would be repaired, but P(2) is still false: two people need not share a hairstyle."
      }
    ],
    question8: [
      {
        id: "q8",
        station: "question8",
        titleZh: "官方作业 Question 8：基础步写错了",
        titleEn: "Official Question 8 — a wrong base",
        source: "Official practice Question 8",
        sourceFlag: "官方作业 Question 8 及官方解答。下面先给出题目中的错误论证，请你先判断，再展开对照。",
        sourceFlagOfficial: true,
        theorem: {
          statementZh: "错误命题：对一切 \\(n \\in \\mathbb{N}\\)，\\(n^2+n\\) 是奇数。错误证明先说「Certainly it is true that n=1 is odd」，再假设 \\(k^2+k\\) 为奇，推出 \\((k+1)^2+(k+1)= (k^2+k)+(2k+2)\\) 是奇数加偶数，仍为奇数。",
          statementEn: "The false claim is that n^2+n is odd for every natural number n. The write-up says “n=1 is odd”, then adds an even number in the step.",
          hypotheses: [
            "题目要求你判断这段证明是否正确，并说明理由。",
            "要分清：命题本身真不真、基础步写的是不是 P(1)、归纳步本身有没有形式错误。"
          ],
          formula: "n^2+n = n(n+1)",
          oneLineZh: "基础步一错，后面的推理再漂亮也没有意义。"
        },
        numericProbe: {
          zh: "任意取一个奇数，比如 n=1：1+1=2，是偶数。再取 n=2：4+2=6，也是偶数。其实 n(n+1) 是相邻两整数之积，必为偶数。命题对每个自然数都是假的。",
          en: "n(n+1) is a product of two consecutive integers, hence even. The claim is false for every n."
        },
        symbols: [
          ["P(n)", "n^2+n is odd", "n^2+n 为奇数", "基础步必须验这句，而不是「n=1 是奇数」"],
          ["2k+2", "an even increment", "偶数增量", "归纳步的代数本身可以是对的"]
        ],
        explanationZh: [
          "官方解答的结论是：证明不正确。致命错误在基础步——「n=1 是奇数」虽然为真，但它不是 P(1)。P(1) 应当是「1^2+1 为奇数」，而 2 并不是奇数。",
          "归纳步本身没有形式错误：如果 k^2+k 真是奇数，加上偶数 2k+2，结果仍是奇数。不要写成「归纳步出错了」。正确的说法是：起点就是假的，链条没有起点；而且命题本身恒为偶数。"
        ],
        explanationEn: [
          "The official solution says the proof is not correct. The fatal error is the base: “n=1 is odd” is not P(1).",
          "The inductive step is formally fine if the hypothesis were true. The chain simply never starts, and the claim is itself false."
        ],
        qaSteps: [
          {
            kind: "definition",
            labelZh: "P(1) 到底是哪一句",
            labelEn: "What P(1) actually is",
            questionZh: "把 P(n) 写成「n^2+n 是奇数」之后，P(1) 应该验什么？",
            questionEn: "Once P(n) is “n^2+n is odd”, what must P(1) check?",
            hint: "把 n=1 代进那句话，不要另写一句关于 1 的真话。",
            hintEn: "Substitute n = 1 into that same sentence.",
            answerZh: "结论：应验 1^2+1 是否为奇数。计算得 2，是偶数，所以 P(1) 为假。原文那句 “n=1 is odd” 把自然数 1 的奇偶性，和命题在 n=1 处的取值混为一谈了。",
            answerEn: "Check whether 1+1 is odd. It is even, so P(1) is false. “n=1 is odd” is a different sentence."
          },
          {
            kind: "counterexample",
            labelZh: "主次要分清",
            labelEn: "Name the main error",
            questionZh: "这段证明里，归纳步有没有错？你的判断句该怎么写？",
            questionEn: "Is the inductive step wrong? How should you phrase the verdict?",
            hint: "官方解答先给判断，再指明错在基础步。",
            hintEn: "The official write-up starts with “The proof is not correct.”",
            answerZh: "结论：证明不正确。致命错误在基础步。归纳步在「假如假设为真」的前提下，代数推理是合法的。不要写成「归纳步出错了」。同时还应当指出：命题本身对一切自然数为假，因为 n^2+n 恒为偶数。",
            answerEn: "The proof is not correct. The mistake is in the base step. The step would be formally valid if the hypothesis held, but the claim is itself false."
          },
          {
            kind: "derivation",
            labelZh: "为什么命题恒假",
            labelEn: "Why the claim is always false",
            questionZh: "怎样一眼看出 n^2+n 不可能是奇数？",
            questionEn: "Why is n^2+n never odd?",
            hint: "因式分解。",
            hintEn: "Factor the expression.",
            answerZh: "结论：n^2+n=n(n+1)，是相邻两整数相乘，其中必有一个偶数，乘积就是偶数。所以「对一切 n 为奇数」这句命题没有一个真的实例。",
            answerEn: "n(n+1) is a product of consecutive integers, hence even for every n."
          },
          {
            kind: "boundary",
            labelZh: "和例 2.7、例 2.8 对照",
            labelEn: "Compare with the two examples",
            questionZh: "例 2.7、例 2.8 和本题 Q8，三道找错题分别卡在哪一环？",
            questionEn: "Where do Example 2.7, Example 2.8 and Question 8 each fail?",
            hint: "枚举、衔接、基础步陈述。",
            hintEn: "Enumeration, the join, and the wording of the base.",
            answerZh: "结论：例 2.7 缺了归纳步（用枚举冒充）；例 2.8 基础步对，但归纳步在第一格接不上；Q8 归纳步形式合法，但基础步写的不是 P(1)，而且命题本身为假。三道题分别训练三个不同的自检点。",
            answerEn: "Example 2.7 is missing a step. Example 2.8 has a broken join. Question 8 misstates the base, and the claim is false."
          }
        ],
        counterexample: {
          wrong: "因为后面推出了奇数，所以这段归纳是对的。",
          wrongEn: "The step produces an odd number, so the induction is correct.",
          correct: "先看基础步写的是不是 P(1)；再单独判断命题真假。",
          correctEn: "First check whether the base is really P(1); then assess the claim itself.",
          why: "归纳步再合法，也救不了一个从第一格就假的命题。",
          whyEn: "A formally correct step cannot rescue a false base."
        }
      }
    ]
  };

  window.INDUCTION_CONTENT = window.INDUCTION_CONTENT || {};
  window.INDUCTION_CONTENT.lessons = window.INDUCTION_CONTENT.lessons || {};
  Object.keys(writeLessons).forEach((key) => {
    window.INDUCTION_CONTENT.lessons[key] = writeLessons[key];
  });
})();
(() => {
  "use strict";

  const strongLessons = {
    terms: [
      {
        id: "terms",
        station: "terms",
        titleZh: "先把名字说清楚",
        titleEn: "Unify the names first",
        source: "Official Q6 wording; Lecture-Notes Ch.2 has no name",
        sourceFlag: "教材 91 页正文没有出现 strong induction / complete induction。官方作业 Q6 要求你陈述并证明这条原理；官方解答称之为 total/complete induction。",
        sourceFlagOfficial: true,
        theorem: {
          statementZh: "本站把下列三个说法视为同一原理：强归纳法；官方解答中的 total induction / complete induction；条件「P(m) 真，且从整段 m 到 k 推出 P(k+1)」。",
          statementEn: "This station treats “strong induction”, the official wording “total/complete induction”, and the whole-segment hypothesis as the same principle.",
          hypotheses: [
            "讲义第 5 章在命题 5.23 和定理 5.24(b) 里直接使用了整段假设，但没有给它起名。所以你当初觉得陌生是正常的。",
            "弱归纳、强归纳和「取最小反例」（良序）在逻辑上可以互相推出。教材证明定理 2.2 时已经用过最小反例。"
          ],
          formula: "Q(n):\\ P(l)\\ \\ holds for all\ \\ m\\le l\\le n",
          oneLineZh: "它不是一条新公理，只是把「前面全部成立」写进假设里。"
        },
        numericProbe: {
          zh: "弱归纳给你的是一格：只知道 k。强归纳给你的是一段：从起点一直到 k。若下一步要用的是这段里不确定的某一格，就必须用后者。",
          en: "Ordinary induction gives you one cell; strong induction gives you the whole block up to k."
        },
        symbols: [
          ["strong induction", "common name in later courses", "强归纳", "本站默认用名"],
          ["total / complete induction", "name in the official solutions", "完全归纳 / 总体归纳", "写作业时可以同时写上"]
        ],
        explanationZh: [
          "后面会看到作业 Q10 的两种写法：一种把连续三个数打包，再用普通归纳；一种直接用强归纳。那是同一事实的两种书写，不是两套互相排斥的规定。",
          "先把名字放平，再进入邮资例。那道例是自编的，目的是比第 5 章和 Assessment 02 更干净地露出「整段假设」和「有时要验两个基础步」。"
        ],
        explanationEn: [
          "Question 10 can be written either by packing three consecutive numbers or by strong induction. Those are two writings of the same fact.",
          "The postage example below is supplementary, and is built to show the whole-segment hypothesis cleanly."
        ],
        qaSteps: [
          {
            kind: "definition",
            labelZh: "为什么教材里找不到这个词",
            labelEn: "Why the notes never say the name",
            questionZh: "是不是这门课不要求强归纳？",
            questionEn: "Does the absence of the name mean the course does not require strong induction?",
            hint: "看第 5 章证明里的假设句，再看官方作业 Q6。",
            hintEn: "Look at Chapter 5 and official Question 6.",
            answerZh: "结论：不是。教材在第 5 章已经在用它，作业第 6 题就是要你把这条原理写出来并证明。只是教材没有给它起名，官方解答把它叫做 total/complete induction。本站不编造考试范围，只根据这些已经出现的材料来复习。",
            answerEn: "No. Chapter 5 already uses it, and Question 6 asks you to state and prove it. The notes simply never name it."
          },
          {
            kind: "derivation",
            labelZh: "三个等价物",
            labelEn: "Three equivalent tools",
            questionZh: "弱归纳、强归纳、取最小反例，为什么说是同一套工具的三个面？",
            questionEn: "Why are ordinary induction, strong induction and least counterexamples described as equivalent?",
            hint: "Q(n) 的打包，以及定理 2.2 的教材证明。",
            hintEn: "The packing into Q(n), and the official proof of Theorem 2.2.",
            answerZh: "结论：强归纳可以通过把整段打包成 Q(n) 回到弱归纳；弱归纳的教材证明又正是取最小反例。最小反例之所以能用，是因为自然数非空子集有最小元。三者可以互相翻译，不是三套互相独立的规定。",
            answerEn: "Strong induction reduces to ordinary induction by packing a segment into Q(n). The official proof of Theorem 2.2 already uses a least counterexample."
          },
          {
            kind: "boundary",
            labelZh: "写作业时用哪个名字",
            labelEn: "Which name to write",
            questionZh: "在英文作业里，写 strong induction 可不可以？要不要写成教材里出现过的词？",
            questionEn: "May one write “strong induction” in an English solution?",
            hint: "官方解答自己用了 total/complete induction。",
            hintEn: "The official solutions use “total/complete induction”.",
            answerZh: "结论：可以写 strong induction，也可以写 complete induction 或 total induction。更稳妥的做法是：先把条件 (i)(ii) 写清楚，再点名原理。不要指望阅卷只认某一个中文词。本站不把任何一种译名说成学院规定。",
            answerEn: "Any of these names is understandable if the two conditions are written clearly. This page does not treat one English phrase as an official requirement."
          },
          {
            kind: "counterexample",
            labelZh: "不要把「没看见名字」当成「没学过」",
            labelEn: "A missing name is not a missing tool",
            questionZh: "读命题 5.23 时看到 “assume that the claim holds for all n from 2 to m−1”，却在目录里找不到强归纳，该怎么办？",
            questionEn: "What should you do when Chapter 5 uses a whole-range hypothesis but the contents page has no such heading?",
            hint: "那句话本身就是原理。",
            hintEn: "The sentence is already the principle.",
            answerZh: "结论：把那句假设按原样抄进自己的证明骨架里即可。不必先在目录里找到一个标题。第 3 站后面会把这句话和 Q6、邮资例对上号。",
            answerEn: "Copy the whole-range hypothesis as it stands. You do not need a heading in the contents page first."
          }
        ]
      }
    ],
    postage: [
      {
        id: "postage",
        station: "postage",
        titleZh: "自编入门例：3 分与 5 分的邮资",
        titleEn: "Supplementary postage example",
        source: "Supplementary example written for this review",
        sourceFlag: "自编，不是官方题目 / 官方答案。用来补磁盘上缺少的「比 FTA 和 Assessment 02 更干净」的强归纳入门例。",
        animation: "postage",
        theorem: {
          statementZh: "用面值 3 分和 5 分的邮票，证明每个整数 \\(n \\ge 8\\) 都能凑出恰好 n 分。也就是：存在非负整数 a,b，使得 \\(3a+5b=n\\)。",
          statementEn: "Every integer n ≥ 8 can be written as 3a+5b with non-negative integers a,b.",
          hypotheses: [
            "归纳步一次后退 3 格，所以基础步要连续验 8、9、10 三格。",
            "假设必须写成：对所有满足 8 ≤ k ≤ n 的 k，k 都能凑出。然后用 (n+1)−3 那一格。"
          ],
          formula: "3a+5b=n\\quad (n\\ge 8,\\ a,b\\ge 0)",
          oneLineZh: "要用到的是 n−3，不是 n−1，所以假设得给一整段。"
        },
        numericProbe: {
          zh: "8=3+5，9=3+3+3，10=5+5。这三格先单独验。11=8+3，12=9+3，13=10+3。后面每一个数都是前面某一格加 3，而不是加 1。",
          en: "Check 8, 9 and 10 by hand. Then 11=8+3, 12=9+3, 13=10+3."
        },
        symbols: [
          ["a,b \\ge 0", "non-negative numbers of stamps", "邮票张数不能为负", "0 张是允许的"],
          ["n-3", "the case actually used", "真正被调用的那一格", "它不一定是 n-1"]
        ],
        explanationZh: [
          "先写结论再补步骤。结论：这是一道标准的强归纳题，起点 m=8，基础步要验三格。",
          "证明骨架如下。令 P(n) 为「n 可以写成 3a+5b」。验 P(8)、P(9)、P(10)。再设 n ≥ 10，并假设所有 8 ≤ k ≤ n 都成立。要证 P(n+1)：此时 n+1 ≥ 11，所以 (n+1)-3 = n-2 ≥ 8，且 n-2 ≤ n，于是由整段假设，n-2 能凑出，再加上一张 3 分邮票即可。",
          "若只用普通归纳的 P(n)⇒P(n+1)，从 10 到 11 并没有「加 1 分」的邮票。缺的不是计算，而是假设的宽度。"
        ],
        explanationEn: [
          "This is a standard strong-induction example with three base cases, starting at 8.",
          "Assume the whole segment from 8 to n, and reach n+1 from n-2 by adding a 3-cent stamp.",
          "Ordinary induction, which only gives n, cannot step from 10 to 11 with these stamp values."
        ],
        qaSteps: [
          {
            kind: "definition",
            labelZh: "P(n) 和起点",
            labelEn: "P(n) and the start",
            questionZh: "这道题的 P(n) 是哪一句？起点为什么不是 3 或 5？",
            questionEn: "What is P(n), and why not start at 3 or 5?",
            hint: "先检查 3、4、5、6、7。",
            hintEn: "Check 3,4,5,6,7 first.",
            answerZh: "结论：P(n) 是「存在非负整数 a,b 使 3a+5b=n」。3、5 虽然自己能凑出，但 4、7 不能，1、2 也不能。题目要证的范围是一切 n ≥ 8，所以用定理 2.4 的起点语言，再配上强归纳的整段假设。",
            answerEn: "P(n) says n is a non-negative combination of 3 and 5. The claim starts at 8 because 4 and 7 cannot be formed."
          },
          {
            kind: "computation",
            labelZh: "为什么要验三格",
            labelEn: "Why three bases",
            questionZh: "只验 P(8) 够不够？为什么 8、9、10 都要写出来？",
            questionEn: "Is P(8) alone enough? Why check 8, 9 and 10?",
            hint: "归纳步每次加 3。",
            hintEn: "The step adds 3 each time.",
            answerZh: "结论：不够。归纳步从已经成立的某一格加 3 得到新的一格。若只验 8，则 9 和 10 没有来源。验了连续三格之后，后面的数分别落在三条链上：8,11,14,…；9,12,15,…；10,13,16,…。",
            answerEn: "The step jumps by 3, so three consecutive bases are needed to cover every later integer."
          },
          {
            kind: "derivation",
            labelZh: "假设要写成一整段",
            labelEn: "Write the whole segment",
            questionZh: "在证 P(n+1) 时，被引用的是哪一格？假设该怎么写？",
            questionEn: "Which earlier case is cited when proving P(n+1), and how wide must the hypothesis be?",
            hint: "看 11 是从谁来的。",
            hintEn: "See how 11 is obtained.",
            answerZh: "结论：引用的是 P((n+1)-3)=P(n-2)，不是必须为 P(n)。因此假设应写成：对所有 8 ≤ k ≤ n，P(k) 都真。只写「假设 P(n) 真」就没有依据去调用 n-2。",
            answerEn: "The cited case is n-2, so the hypothesis must cover the whole segment from 8 to n."
          },
          {
            kind: "boundary",
            labelZh: "另一种等价写法",
            labelEn: "An equivalent packing",
            questionZh: "能不能不用强归纳，改成普通归纳？",
            questionEn: "Can the same fact be written with ordinary induction?",
            hint: "把连续三个数打包。作业 Q10 会再次出现这种手法。",
            hintEn: "Pack three consecutive integers. Question 10 uses the same idea.",
            answerZh: "结论：能。令 Q(n) 表示「n、n+1、n+2 都能凑出」。先验 Q(8)，即 8、9、10。若 Q(k) 真，则 k、k+1、k+2 都能凑出，再加 3 得到 k+3，于是 Q(k+1) 真。这是普通归纳。两种写法说的是同一件事。",
            answerEn: "Yes. Let Q(n) say that n, n+1 and n+2 are all representable, and induct ordinarily from n=8."
          },
          {
            kind: "counterexample",
            labelZh: "少验一格会怎样",
            labelEn: "A missing base",
            questionZh: "如果只验了 8 和 9，漏掉 10，后面哪一条链会断？",
            questionEn: "If 10 is not checked, which later numbers are lost?",
            hint: "10,13,16,… 这一条。",
            hintEn: "The residue class of 10.",
            answerZh: "结论：所有形如 10+3t 的数都没有起点，13、16、19 都会失去依据。表面上归纳步写得很像那么回事，其实有一整条链悬空。",
            answerEn: "The chain 10,13,16,… never starts, so those values are unjustified."
          }
        ],
        check: "把上面的证明改成只假设 P(n)，你能指出哪一行没有依据吗？",
        checkEn: "If the hypothesis is narrowed to P(n) only, which line becomes unjustified?",
        answer: "「因为 n-2 能凑出，所以 n+1 能凑出」这一行没有依据，因为 n-2 不一定等于 n。",
        answerEn: "The appeal to n-2 is unjustified if one only assumed P(n)."
      }
    ]
  };

  window.INDUCTION_CONTENT = window.INDUCTION_CONTENT || {};
  window.INDUCTION_CONTENT.lessons = window.INDUCTION_CONTENT.lessons || {};
  Object.keys(strongLessons).forEach((key) => {
    window.INDUCTION_CONTENT.lessons[key] = strongLessons[key];
  });
})();
(() => {
  "use strict";

  window.INDUCTION_CONTENT = window.INDUCTION_CONTENT || {};
  window.INDUCTION_CONTENT.lessons = window.INDUCTION_CONTENT.lessons || {};

  window.INDUCTION_CONTENT.lessons.principle = [
    {
      id: "q6",
      station: "principle",
      titleZh: "官方作业 Question 6：把强归纳原理本身证出来",
      titleEn: "Official Question 6 — prove the principle",
      source: "Official practice Question 6 and official solution",
      sourceFlag: "官方作业 Question 6 及官方解答。请先自己写出陈述和证明骨架，再展开对照。官方解答把这种归纳称为 total/complete induction。",
      sourceFlagOfficial: true,
      theorem: {
        statementZh: "官方题目的陈述是：设对每个 \\(n \\ge m\\) 有命题 \\(P(n)\\)。若 (i) \\(P(m)\\) 真，且 (ii) 对每个 k，只要所有满足 \\(m \\le n \\le k\\) 的 P(n) 都真，就能推出 P(k+1) 真，则对一切 \\(n \\ge m\\)，P(n) 真。提示是 Consider Theorem 2.2。",
        statementEn: "Question 6 asks you to prove the complete/total induction principle from Theorem 2.2, by packing a segment into a new statement.",
        hypotheses: [
          "不要把这道题当成「再抄一遍定义」。它要你证明：强归纳可以从普通归纳推出来。",
          "官方解答的关键句：令 Q(n) 表示「P(l) 对所有 m ≤ l ≤ n 都真」。"
        ],
        formula: "Q(n):\\ \\forall l\\ (m\\le l\\le n)\\ P(l)",
        oneLineZh: "把「前若干个都对」打包成一个新命题，强归纳就退化成普通归纳。"
      },
      numericProbe: {
        zh: "假如 m=1。Q(1) 就是 P(1)。若 Q(3) 真，则 P(1)、P(2)、P(3) 都真；条件 (ii) 在 k=3 时正好给出 P(4)，于是 Q(4) 也真。打包之后，每一步只需要「前一个 Q」。",
        en: "If Q(3) holds, then P(1), P(2) and P(3) all hold, and condition (ii) yields P(4), hence Q(4)."
      },
      symbols: [
        ["Q(n)", "P holds on the whole segment up to n", "整段打包后的新命题", "对 Q 用普通归纳"],
        ["condition (ii)", "segment up to k implies P(k+1)", "官方题目的条件 (ii)", "正好给 Q(k)⇒Q(k+1) 补上最后一格"]
      ],
      explanationZh: [
        "先写骨架，再看官方答案。骨架可以是：声明 Q(n)；指出 Q(m) 由 (i) 得到；指出 Q(k)⇒Q(k+1) 由 (ii) 得到；引用定理 2.4（或先平移再引用定理 2.2）；最后由 Q(n) 推出 P(n)。",
        "官方解答写的是 “via the PMI (Theorem 2.2)”，同时把 Q 定义在 n ≥ m 上。用定理 2.4 在范围上更贴切，本质相同。对照时抓住「打包」这一步即可，不必在编号上纠缠。",
        "最后一步常被忽略：Q(n) 对一切 n ≥ m 成立，取其中的 l=n，才得到单独的 P(n)。"
      ],
      explanationEn: [
        "Write the skeleton first: define Q, check Q(m), pass from Q(k) to Q(k+1), cite ordinary induction, then recover P(n) from Q(n).",
        "The official solution cites Theorem 2.2 while defining Q for n ≥ m. Theorem 2.4 is a closer label; the idea is the same.",
        "Do not forget the last unwrapping: Q(n) gives the whole segment, hence in particular P(n)."
      ],
      qaSteps: [
        {
          kind: "definition",
          labelZh: "Q(n) 怎么定义",
          labelEn: "How to define Q(n)",
          questionZh: "为什么不能仍把 Q(n) 定义成和 P(n) 同一句话？",
          questionEn: "Why should Q(n) not be the same sentence as P(n)?",
          hint: "普通归纳的假设只有一格。",
          hintEn: "Ordinary induction only assumes one cell.",
          answerZh: "结论：如果 Q 就是 P，那你手里仍然只有一格，条件 (ii) 要的「整段」就拿不出来。Q(n) 必须把从 m 到 n 的所有 P(l) 一次装进去，普通归纳才用得上。",
          answerEn: "Q must carry the whole segment. If Q were just P, the step would again have only one cell."
        },
        {
          kind: "derivation",
          labelZh: "条件怎样配对",
          labelEn: "How the conditions match",
          questionZh: "Q(m) 和 Q(k)⇒Q(k+1) 分别对应题目的哪一条？",
          questionEn: "Which given conditions yield Q(m) and the step for Q?",
          hint: "一对一地写出来。",
          hintEn: "Match them one-to-one.",
          answerZh: "结论：Q(m) 就是「P(l) 对 m ≤ l ≤ m 都真」，也就是 P(m)，对应条件 (i)。Q(k) 真表示整段到 k 都真，条件 (ii) 于是给出 P(k+1)，补上这一格后恰好得到 Q(k+1)。",
          answerEn: "Q(m) is P(m), from (i). Q(k) is the segment up to k, so (ii) supplies P(k+1) and yields Q(k+1)."
        },
        {
          kind: "boundary",
          labelZh: "从 Q 回到 P",
          labelEn: "Unwrap Q to P",
          questionZh: "证明写到「Q(n) 对一切 n ≥ m 成立」就停笔，够不够？",
          questionEn: "Is it enough to stop once Q(n) is known for all n ≥ m?",
          hint: "题目要的结论是关于 P 的。",
          hintEn: "The required conclusion is about P.",
          answerZh: "结论：还差一步。Q(n) 是一整段都真，其中包含 P(n) 这一格。把这一句写出来，才回到题目要的结论。",
          answerEn: "One still has to unwrap Q(n) to obtain the single statement P(n)."
        },
        {
          kind: "computation",
          labelZh: "用这道题自检邮资例",
          labelEn: "Reconnect to postage",
          questionZh: "邮资例里的整段假设，怎样看成这里的 Q(n)？",
          questionEn: "How is the postage hypothesis an instance of this Q(n)?",
          hint: "m=8，P 是「能凑出」。",
          hintEn: "Here m = 8 and P says “can be formed”.",
          answerZh: "结论：令 P(n) 为「n 能用 3 和 5 凑出」，Q(n) 就是「从 8 到 n 每一个都能凑出」。邮资例的归纳步正是在用 Q(n) 推出 P(n+1)，从而得到 Q(n+1)。Q6 不是另一套东西，而是把这种写法写成原理。",
          answerEn: "In the postage example, Q(n) says that every value from 8 to n can be formed. The step uses Q(n) to get P(n+1)."
        }
      ]
    }
  ];

  window.INDUCTION_CONTENT.lessons.applications = [
    {
      id: "apps",
      station: "applications",
      titleZh: "把原理放回 FTA、E-prime 和作业 Q10",
      titleEn: "Return to FTA, E-primes and Question 10",
      source: "Lecture-Notes Prop. 5.23, Thm 5.24; Assessment 02 Q2; official Q10",
      sourceFlag: "本卡片讲解已有官方材料中的用法，不提供官方评分，也不默认这些题你已经掌握。",
      sourceFlagOfficial: true,
      theorem: {
        statementZh: "强归纳出现在三类已经见过的场合：第 5 章算术基本定理的存在性（以及唯一性的归纳），Assessment 02 第 (2) 题的 E-prime 分解，以及作业 Q10 的「正方形剖分」。Q10 还可以改写成普通归纳。",
        statementEn: "Strong induction already appears in the existence half of the fundamental theorem of arithmetic, in the E-prime question on Assessment 02, and in official Question 10, which also admits an ordinary packing.",
        hypotheses: [
          "第 5 章把 m 写成 d·m′ 时，m′ 是 2 到 m−1 之间的某个数，不一定是 m−1。",
          "Assessment 02 第 (2) 题你已经写过。这里只重写骨架，不把任何一份作答当成标准答案，也不报告分数。",
          "Q10 官方解答把 P(n) 打包成「n、n+1、n+2 都可填」，从 6 起用普通归纳；也可用强归纳直接对「n 可填」下手。"
        ],
        formula: "m=d\\cdot m'\\quad (2\\le m'<m)",
        oneLineZh: "判断标准仍是那一句：下一步用到的，是不是一定是前一格？"
      },
      numericProbe: {
        zh: "比如把 12 分解：12=3×4，这里用到的是比 12 小的 3 和 4，不是 11。所以「只假设 P(11)」不够。",
        en: "In 12=3×4 the induction calls on 3 and 4, not on 11."
      },
      symbols: [
        ["E-prime", "an even number that is not a product of two evens", "正偶数中不能写成两个正偶数之积的数", "Assessment 02 第 (2) 题"],
        ["fulfilling", "a square can be tiled by n subsquares", "能用 n 个小正方形填满一个正方形", "官方作业 Q10"]
      ],
      explanationZh: [
        "算术基本定理的存在性：先对 n=2 取自身为素数。归纳步假设 2 到 m−1 的每个数都能写成素数之积。若 m 本身是素数就结束；否则 m=d·m′，两者都严格小于 m，于是由整段假设可以分解。这正是强归纳。",
        "Assessment 02 第 (2) 题结构类似：若 n 不是 E-prime，则 n=ab，其中 a,b 是更小的正偶数，再对各因子用整段假设。建议你先只写骨架：P(n) 是什么、基础步在 n=2、假设写到哪些更小的偶数、怎样拼回 n。然后再打开自己当时的作答对照，而不是默认当时已经写对。",
        "官方 Q10：定义「n 是 fulfilling」为能用 n 个小正方形填满一个正方形。(b) 给出「若 k 可填，则 k+3 可填」。官方 (c) 令 P(n) 为「n、n+1、n+2 都可填」，基础步用 6、7、8（其中 6 来自题目已给的图，7、8 在 (a) 中证明），再用普通归纳。等价的强归纳写法是：令 R(n) 为「n 可填」，验 R(6)、R(7)、R(8)，对 n≥9 调用 R(n−3)。两种写法是同一事实，不是只能用一种。"
      ],
      explanationEn: [
        "Existence in the fundamental theorem of arithmetic uses a factor m′ that need not be m−1, so a whole-range hypothesis is required.",
        "Assessment 02 question (2) has the same shape: if n is not E-prime, it splits into smaller even factors. Write a skeleton before reopening your own attempt; this page does not assume that attempt was already correct, and it does not report a mark.",
        "Official Question 10 can be written by packing three consecutive numbers and using ordinary induction, or by strong induction with three bases. These are two writings of the same fact."
      ],
      qaSteps: [
        {
          kind: "derivation",
          labelZh: "FTA 为什么必须用整段假设",
          labelEn: "Why FTA needs a segment",
          questionZh: "把 m 拆成 d·m′ 时，为什么不能只用 P(m−1)？",
          questionEn: "When m = d·m′, why is P(m−1) not enough?",
          hint: "m′ 可以是哪些值？",
          hintEn: "Which values can m′ take?",
          answerZh: "结论：m′ 只要满足 2 ≤ m′ < m 即可，它完全可能是 2、3，或别的远小于 m−1 的数。P(m−1) 只给你前一格，用不上 m′。所以假设必须覆盖 2 到 m−1 的整段。",
          answerEn: "The complementary factor m′ can be any integer from 2 to m−1, not necessarily m−1 itself."
        },
        {
          kind: "definition",
          labelZh: "E-prime 题的骨架",
          labelEn: "A skeleton for E-primes",
          questionZh: "不看旧作答，先写出 Assessment 02 第 (2) 题的四段骨架。",
          questionEn: "Without opening an old write-up, give a four-part skeleton for Assessment 02 question (2).",
          hint: "范围在正偶数里，基础步是最小的正偶数。",
          hintEn: "The universe is the positive even numbers; the smallest is 2.",
          answerZh: "结论（自编提纲，不是官方评分标准）：令 E 为正偶数集，P(n) 为「n 是 E-prime，或可写成两个及以上 E-prime 之积」。基础步：n=2 不能写成两个正偶数之积（因为那样至少是 4），故 2 是 E-prime。归纳步：设对一切满足 2 ≤ m < n 的偶数 m，P(m) 都真。若 n 自己是 E-prime 就结束；否则 n=ab，其中 a,b ∈ E 且都严格小于 n，于是由整段假设把 n 写成至少两个 E-prime 之积。最后点名强归纳。",
          answerEn: "This is a supplementary skeleton, not an official mark scheme: P(n) says n is an E-prime or a product of E-primes; the base is n=2; the step splits a non-E-prime into smaller even factors and applies the whole-range hypothesis."
        },
        {
          kind: "boundary",
          labelZh: "Q10 的两种写法",
          labelEn: "Two writings of Q10",
          questionZh: "为什么「打包成连续三个数再用弱归纳」和「对单个 n 用强归纳」说的是同一件事？",
          questionEn: "Why are the official packing and the strong-induction writing the same fact?",
          hint: "回忆邮资例里的 Q(n) 与 P(n)。",
          hintEn: "Compare with Q(n) and P(n) in the postage example.",
          answerZh: "结论：官方的 P(n) 其实就是把 R(n)、R(n+1)、R(n+2) 三格打包后的命题，和 Q6 里那个 Q 是同一手法。强归纳则直接对 R 下手，基础步验三格，归纳步调用 n−3。一边把三格装进命题，一边把三格放进基础步，覆盖的是同一条 +3 的链。",
          answerEn: "The official P(n) is already a packing of three consecutive cases, which is the same idea as Q(n) in Question 6. Strong induction keeps the original predicate and uses three bases."
        },
        {
          kind: "counterexample",
          labelZh: "不要只认一种格式",
          labelEn: "Do not treat one layout as mandatory",
          questionZh: "如果有人在 Q10 里用了强归纳而没有打包，算不算没按官方解答写？",
          questionEn: "If a Q10 solution uses strong induction instead of the official packing, is it automatically wrong?",
          hint: "看是不是同一件事实。",
          hintEn: "Ask whether the same fact is proved.",
          answerZh: "结论：只要基础步覆盖了 6、7、8，归纳步合法地用了「可填加上 3 仍可填」，论证就是在证明同一件事。官方解答选择了打包写法，并不意味着另一种写法不成立。本站不把官方解答的版式说成唯一给分格式。",
          answerEn: "A correctly written strong-induction argument proves the same fact. This page does not treat the official layout as the only acceptable form."
        }
      ]
    }
  ];

  window.INDUCTION_CONTENT.lessons.skeleton = [
    {
      id: "skeleton",
      station: "guided",
      titleZh: "综合练习前的骨架清单",
      titleEn: "A skeleton checklist before the guided practice",
      source: "House style taken from the official solutions",
      sourceFlag: "清单是复习站根据官方解答的固定格式整理的，用来先写骨架。完整解答仍以官方 PDF 为准。",
      sourceFlagOfficial: true,
      animation: "skeleton",
      theorem: {
        statementZh: "任何归纳证明都可以先写成四段骨架：声明 P(n)；写出并验算基础步；在归纳步里写出假设、真正引用它、并化成 n 换成下一格的形状；结论点名所用原理。",
        statementEn: "Every induction proof can start as a four-part skeleton: state P(n), compute the base, write and use the hypothesis, and cite the principle.",
        hypotheses: [
          "官方解答的习惯：把后面要引用的式子标成 (1)、(2)、(3)，引用时写 By the induction hypothesis (3) 或 via (18)。",
          "起点不是 1 时，结论句写 for all n ≥ m，并引用定理 2.4。强归纳的假设写成一整段。"
        ],
        formula: "P(n)\\ \\to\\ \\ base\ \\ \\to\\ \\ step with IH\ \\ \\to\\ \\ cite the principle\ ",
        oneLineZh: "先写骨架，再打开解答。认出来不等于自己会写。"
      },
      numericProbe: {
        zh: "例如要证一个求和公式：先在草稿纸上写出 P(n) 的等式、n=1 时两边的数字、假设的那一行、加上第 k+1 项后要凑成的形状，以及最后要点名的定理 2.2。这五行还没有完整代数，但已经能看出会不会写。",
        en: "For a sum, five unsimplified lines already show whether the write-up is under control: P(n), the base numbers, the hypothesis, the target shape at k+1, and the cited theorem."
      },
      symbols: [
        ["Let P(n) be the statement ...", "fixed opening", "固定开场句", "官方解答几乎每题都这样起笔"],
        ["as required.", "closing phrase", "收尾套话", "结论句不要省"]
      ],
      explanationZh: [
        "下一节只会引导你重练最能暴露问题的官方题：Q6（原理本身）、Q8（基础步写错）、Q10（两种写法），必要时补看向下归纳的 Q2。不要把官方 10 题全部对着答案重做。",
        "对照时分两份看：官方解答看英文格式和标号习惯；`week2_数学归纳法_作业答案.pdf` 里每题后面的「思路」是自编说明，不是官方答案。"
      ],
      explanationEn: [
        "The guided practice revisits Q6, Q8 and Q10, and Q2 if downward induction was shaky. It does not rework all ten official questions.",
        "Use the official PDF for form, and the unofficial Chinese commentary for ideas. The commentary is not an official solution."
      ],
      qaSteps: [
        {
          kind: "definition",
          labelZh: "四段各写什么",
          labelEn: "What each part contains",
          questionZh: "声明、基础步、归纳步、结论，各自最少要有哪一句？",
          questionEn: "What is the least that each of the four parts must contain?",
          hint: "可以先不写完整代数。",
          hintEn: "The algebra can wait.",
          answerZh: "结论：声明要有完整的 P(n)；基础步要有具体数字或具体验证；归纳步要有假设句、一次真正的引用、以及「换成下一格」的目标形状；结论要有范围，并点名定理 2.2、定理 2.4 或强归纳 / complete induction。",
          answerEn: "State P(n) in full; compute the base; write, use and close the hypothesis; cite the principle and the range."
        },
        {
          kind: "boundary",
          labelZh: "三问自检",
          labelEn: "The three checks",
          questionZh: "写完后的三问分别防哪一类错？",
          questionEn: "Which mistakes do the three final questions catch?",
          hint: "分别对应 Q8、普通的「重说结论」、例 2.8。",
          hintEn: "They match Q8, a unused hypothesis, and Example 2.8.",
          answerZh: "结论：第一问防基础步没算或写错对象，如 Q8。第二问防归纳步没有真用假设，只是把结论重说一遍。第三问防范围衔接，如发型悖论。三问都过了，代数再细算。",
          answerEn: "The first check catches a wrong or missing base, the second an unused hypothesis, and the third a broken join."
        },
        {
          kind: "derivation",
          labelZh: "先写后看",
          labelEn: "Write before looking",
          questionZh: "为什么这一站不建议把 10 题解答摊开重抄？",
          questionEn: "Why not recopy all ten official solutions?",
          hint: "你的起点是「步骤有印象，但不扎实」。",
          hintEn: "The starting point is a shaky recall of the steps.",
          answerZh: "结论：答案已经在磁盘上，直接对照很容易产生「我都会了」的错觉。先写骨架，才能暴露选错原理、写错 P(n)、或假设宽度不够这些问题。10 题里最能暴露这些问题的，是 Q6、Q8、Q10，而不是全部重做。",
          answerEn: "The solutions are already on disk. Recognition is easy; producing a skeleton is what exposes the remaining gaps."
        },
        {
          kind: "computation",
          labelZh: "英文开场句",
          labelEn: "The English opening",
          questionZh: "官方解答几乎每题都会用的那句开场，你能默写出来吗？",
          questionEn: "Can you recall the official opening sentence?",
          hint: "Let P(n) be…",
          hintEn: "Let P(n) be…",
          answerZh: "结论：Let P(n) be the statement … 然后立刻写出那句命题。不要只写 We prove it by induction 就进入计算。",
          answerEn: "“Let P(n) be the statement …” followed by the claim itself, not only “we prove it by induction”."
        }
      ]
    }
  ];
})();
(() => {
  "use strict";

  const METHODS = [
    { value: "thm22", zh: "普通归纳（定理 2.2）", en: "Ordinary induction (Theorem 2.2)" },
    { value: "thm24", zh: "改起点的归纳（定理 2.4）", en: "Induction with a shifted start (Theorem 2.4)" },
    { value: "down", zh: "向下归纳", en: "Downward induction" },
    { value: "strong", zh: "强归纳（官方解答中的 total / complete induction）", en: "Strong / complete / total induction" }
  ];

  const probes = {
    diagnose: [
      {
        id: "d1",
        flag: "自编，不是官方题目 / 官方答案",
        official: false,
        titleZh: "诊断 1 · 一个求和公式",
        titleEn: "Probe 1 · A sum",
        promptZh: "要证明：对一切 \\(n \\in \\mathbb{N}\\)，\\(1\\cdot 2 + 2\\cdot 3 + \\cdots + n(n+1) = n(n+1)(n+2)/3\\)。请判断该用哪一种归纳，并写出 P(n) 和起点。这一题只要判断，不要写完整证明。",
        promptEn: "Prove that the displayed sum equals n(n+1)(n+2)/3 for every natural number n. Choose the form of induction, and write P(n) with its starting value. Do not write a full proof.",
        method: "thm22",
        answerZh: "结论：用定理 2.2。P(n) 就是该等式本身，起点是 n=1。归纳步只需要把第 n+1 项拆出来，再用假设替换前 n 项，属于「从前一格走到下一格」。",
        answerEn: "Use Theorem 2.2. P(n) is the displayed equality, starting at n=1. The step only needs the previous partial sum."
      },
      {
        id: "d2",
        flag: "自编，不是官方题目 / 官方答案",
        official: false,
        titleZh: "诊断 2 · 一个从某处才成立的不等式",
        titleEn: "Probe 2 · An inequality that starts late",
        promptZh: "要证明：对一切整数 \\(n \\ge 4\\)，\\(2^n \\ge n^2\\)。请先自己验一下 n=1,2,3,4，再判断该用哪一种归纳，写出 P(n) 和起点。",
        promptEn: "Prove 2^n ≥ n^2 for all integers n ≥ 4. Check n=1,2,3,4 first, then choose the form and write P(n) with its start.",
        method: "thm24",
        answerZh: "结论：用定理 2.4。P(n) 为「2^n ≥ n^2」，起点 m=4。验算：2^1=2 不大于 1^2 以外，更关键的是 2^3=8 < 9=3^2，所以 1、2、3 都不能当起点；4 时 16≥16 成立。归纳步仍然只从前一格走到下一格，只是起点不是 1。",
        answerEn: "Use Theorem 2.4 with m=4, because the inequality fails at n=3 (8<9) and first holds at n=4."
      },
      {
        id: "d3",
        flag: "自编，不是官方题目 / 官方答案。官方作业 Question 2 是同类题，这里不照搬原题。",
        official: false,
        titleZh: "诊断 3 · 范围在 m 以下",
        titleEn: "Probe 3 · A claim running downward",
        promptZh: "固定一个整数 m。现在要证明某句命题 P(n) 对一切整数 n ≤ m 都成立。请判断该用哪一种归纳，并写出基础步和归纳步各是什么（用 P 来写），以及起点在哪一端。",
        promptEn: "A statement P(n) is to be proved for every integer n ≤ m. Which form of induction applies? Write the base, the step, and which end is the start.",
        method: "down",
        answerZh: "结论：用向下归纳。基础步是 P(m)，起点在最大的那一端。归纳步：对每个 k ≤ m，由 P(k) 推出 P(k−1)。合法的证明是令 Q(n)=P(m−n+1)，把方向翻过来再套定理 2.2 或 2.4。不要在这条链上直接取「最小反例」，因为整数没有下界。",
        answerEn: "Use downward induction: the base is P(m), and the step is P(k)⇒P(k−1). Translate to an upward induction by Q(n)=P(m−n+1)."
      },
      {
        id: "d4",
        flag: "自编，不是官方题目 / 官方答案",
        official: false,
        titleZh: "诊断 4 · 斐波那契不等式",
        titleEn: "Probe 4 · A Fibonacci inequality",
        promptZh: "定义 F_1=1，F_2=1，并且当 n≥3 时 F_n=F_{n−1}+F_{n−2}。要证明：对一切 n ∈ ℕ，F_n ≤ 2^{n−1}。请判断该用哪一种归纳，写出 P(n) 和基础步要验几格。",
        promptEn: "With the usual Fibonacci start F_1=F_2=1, prove F_n ≤ 2^{n−1} for every natural number n. Choose the form, and say how many base cases you need.",
        method: "strong",
        answerZh: "结论：用强归纳。P(n) 为「F_n ≤ 2^{n−1}」。基础步要验两格：P(1) 是 1≤2^0=1，P(2) 是 1≤2^1=2。归纳步在 n≥3 时要用到 P(n−1) 和 P(n−2) 两格，所以只假设 P(n−1) 不够。",
        answerEn: "Use strong induction with two bases. The step for n≥3 calls on both n−1 and n−2."
      },
      {
        id: "d5",
        flag: "自编，不是官方题目 / 官方答案。这与第 3 站的邮资例是同一类判断题，这里只要求选原理。",
        official: false,
        titleZh: "诊断 5 · 3 和 5 的组合",
        titleEn: "Probe 5 · Combinations of 3 and 5",
        promptZh: "要证明：每个整数 n ≥ 8 都可以写成 3a+5b，其中 a,b 是非负整数。请判断该用哪一种归纳，写出 P(n)、起点，以及基础步大概要验几格。先不要翻第 3 站的完整解答。",
        promptEn: "Every integer n ≥ 8 can be written as 3a+5b with a,b ≥ 0. Choose the form, the start, and how many bases you expect.",
        method: "strong",
        answerZh: "结论：用强归纳，起点 m=8。因为常用的一步是「已经能凑出的数再加 3」，基础步需要连续三格：8、9、10。也可以把「连续三个数都能凑出」打包，再用定理 2.4 做普通归纳。两种判断都对；若你只选了定理 2.4 但没想到要打包或要验三格，假设宽度就还不够。",
        answerEn: "Strong induction from 8, with three consecutive bases; or ordinary induction after packing three consecutive integers. Both are correct if the width is right."
      },
      {
        id: "d6",
        flag: "命题来自教材命题 5.23 的存在性一半，不是自编命题。本题只要求判断方法，不要求写出完整证明。",
        official: true,
        titleZh: "诊断 6 · 素数分解的存在性",
        titleEn: "Probe 6 · Existence of a prime factorisation",
        promptZh: "教材要证明：每个整数 n ≥ 2 都能写成一个或多个素数的乘积。在归纳步里，若 m 不是素数，则 m=d·m′，其中 m′ 满足 2 ≤ m′ < m。请判断该用哪一种归纳，写出 P(n) 和起点。",
        promptEn: "Every integer n ≥ 2 is a product of one or more primes. If m is composite then m=d·m′ with 2 ≤ m′ < m. Choose the form, and write P(n) with its start.",
        method: "strong",
        answerZh: "结论：用强归纳。P(n) 为「n 能写成素数之积」，起点是 n=2。归纳步用到的 m′ 不必等于 m−1，所以必须假设从 2 到 m−1 的整段都成立。这正是教材第 5 章已经用过、却没有命名的那一档。",
        answerEn: "Use strong induction from n=2, because the complementary factor m′ need not be m−1."
      }
    ],
    practice: [
      {
        id: "p-q6",
        flag: "官方作业 Question 6。对照时：英文格式看官方解答 PDF；中文「思路」来自自编解答，不是官方答案。",
        official: true,
        titleZh: "引导重练 · 官方 Q6",
        titleEn: "Guided revisit · Official Q6",
        promptZh: "先不要打开解答。请在下面写出：题目要你证明的那条原理（用自己的话或用符号）、Q(n) 打算怎么定义、基础步、归纳步、最后怎样回到 P(n)。写完再对照要点。",
        promptEn: "Without opening a solution, write the principle, your definition of Q(n), the base, the step, and the unwrapping back to P(n).",
        method: null,
        answerZh: "要点（官方思路，由复习站压缩，完整写法见官方解答 PDF）：令 Q(n) 表示「P(l) 对所有 m ≤ l ≤ n 都真」。Q(m) 由条件 (i) 得到。若 Q(k) 真，条件 (ii) 给出 P(k+1)，从而 Q(k+1) 真。对 Q 使用普通归纳（官方写 Theorem 2.2；范围从 m 起时用定理 2.4 更贴切，本质相同）。最后由 Q(n) 推出其中的一格 P(n)。官方解答把这种归纳称为 total/complete induction。\n\n自编思路（不是官方答案）：强归纳的「强」不在起点，而在把整段打包。配对一定要对准：Q(k) 恰好是条件 (ii) 的前提。",
        answerEn: "Define Q(n) as “P holds on the whole segment from m to n”, induct ordinarily on Q, then unwrap to P(n). The official solutions call this total/complete induction."
      },
      {
        id: "p-q8",
        flag: "官方作业 Question 8。完整错误论证已在第 2 站出现过。这里只写判断骨架。",
        official: true,
        titleZh: "引导重练 · 官方 Q8",
        titleEn: "Guided revisit · Official Q8",
        promptZh: "那段证明声称 n^2+n 对一切自然数为奇数。请先写出三行判断，再对照：1. 证明对不对？2. 致命错误在基础步还是归纳步？具体错在哪一句？3. 命题本身真还是假？",
        promptEn: "Write three lines first: is the proof correct? is the fatal error in the base or the step? is the claim itself true?",
        method: null,
        answerZh: "要点（官方解答）：证明不正确。致命错误在基础步——“Certainly it is true that n=1 is odd” 虽然为真，但不是 P(1)。P(1) 应是 1^2+1 为奇数，而 2 是偶数。归纳步在假设为真的前提下形式合法，不要写成归纳步出错。命题本身为假：任意奇数 n 都会使 n^2+n 为偶数；更干脆的是 n(n+1) 恒为偶数。\n\n自编思路（不是官方答案）：这道题考的是能不能把两个错误分清主次。起点假了，后面再漂亮也没有意义。",
        answerEn: "The official verdict is that the proof is not correct because the base is not P(1). The step is formally fine, and the claim is false because n(n+1) is always even."
      },
      {
        id: "p-q10",
        flag: "官方作业 Question 10。官方解答用了打包后的普通归纳；自编思路会同时写出强归纳写法。两种都是同一事实。",
        official: true,
        titleZh: "引导重练 · 官方 Q10",
        titleEn: "Guided revisit · Official Q10",
        promptZh: "题目把能用 n 个小正方形填满一个正方形的数叫做 fulfilling，并已给出：若 k 可填则 k+3 可填。请先写出两种骨架（不必画图）：(1) 官方那种把连续三个数打包、再用普通归纳的写法；(2) 直接对「n 可填」做强归纳的写法。然后说明为什么它们是同一件事。",
        promptEn: "Write two skeletons: the official packing of three consecutive integers, and a direct strong-induction writing. Then say why they are the same fact.",
        method: null,
        answerZh: "要点（官方解答的写法）：令 P(n) 为「n、n+1、n+2 都是 fulfilling」。用 (a) 与题目已给的 6，得到基础步 P(6)。若 P(k) 真，再由「可填 ⇒ 可填+3」得到 k+3 也可填，于是 P(k+1) 真。引用普通归纳，得到一切 n≥6。再单独讨论 1 可填，2、3、5 不可填，从而描述全部 fulfilling 数。\n\n自编的等价写法（不是官方答案）：令 R(n) 为「n 是 fulfilling」。验 R(6)、R(7)、R(8)。对 n≥9，由强归纳假设取 R(n−3)，再加 3。\n\n二者是同一事实：一边把三格装进命题，一边把三格放进基础步，覆盖的都是 +3 这条链。不要以为只能用其中一种。",
        answerEn: "The official writing packs three consecutive integers and uses ordinary induction from 6. The strong writing uses three bases and the step n−3. They cover the same +3 chains."
      },
      {
        id: "p-q2",
        flag: "官方作业 Question 2。若诊断第 3 题已经很稳，可以只浏览骨架，不必重写。",
        official: true,
        titleZh: "按需补看 · 官方 Q2（向下归纳）",
        titleEn: "Optional revisit · Official Q2",
        promptZh: "题目问：若 P(n) 对一切整数 n ≤ m 有定义，要证明这些 P(n) 全真，基础步和归纳步该怎样用 P 写出来？请先自己写两行，再对照。",
        promptEn: "State, in terms of P, a base and a step that could prove P(n) for all integers n ≤ m.",
        method: null,
        answerZh: "要点（官方解答）：基础步是 P(m) 真。归纳步是：对每个 k ≤ m，由 P(k) 真推出 P(k−1) 真。证明这两条足够时，令 Q(n)=P(m−n+1)，把向下翻成向上，再套定理 2.2 或 2.4。\n\n自编思路（不是官方答案）：整数在 m 以下没有最小元，所以不要直接在这条链上取最小反例。",
        answerEn: "The official base is P(m); the official step is P(k)⇒P(k−1). A change of index reduces this to ordinary upward induction."
      }
    ]
  };

  function methodChoices(probeId) {
    return METHODS.map((item) => `
      <label>
        <input type="radio" name="choice-${probeId}" value="${item.value}" data-choice="${probeId}">
        <span><span class="lang-zh">${item.zh}</span> <span class="lang-en" lang="en">${item.en}</span></span>
      </label>
    `).join("");
  }

  function renderProbe(probe, withMethod) {
    const kit = window.INDUCTION_LESSON_KIT;
    const fmt = kit ? (s) => kit.formatRich(s) : (s) => s;
    const flagClass = probe.official ? "source-flag official" : "source-flag";
    return `
      <article class="probe-card" id="probe-${probe.id}">
        <div class="${flagClass}">${probe.flag}</div>
        <h3>
          <span class="lang-zh">${probe.titleZh}</span>
          <span class="lang-en" lang="en">${probe.titleEn}</span>
        </h3>
        <div class="bi-pair">
          <div class="lang-zh">${fmt(probe.promptZh)}</div>
          <div class="lang-en" lang="en">${fmt(probe.promptEn)}</div>
        </div>
        ${withMethod ? `<fieldset>
          <legend class="lang-zh">你判断该用哪一种？</legend>
          <legend class="lang-en" lang="en">Which form do you choose?</legend>
          <div class="choice-row">${methodChoices(probe.id)}</div>
        </fieldset>` : ""}
        <label class="field-label" for="draft-${probe.id}-p"><span class="lang-zh">先写出 P(n) 或判断骨架</span><span class="lang-en" lang="en">Write P(n), or your skeleton, first</span></label>
        <textarea id="draft-${probe.id}-p" data-draft="${probe.id}-p" placeholder="先写在这里，写完再对照要点。"></textarea>
        ${withMethod ? `
          <label class="field-label" for="draft-${probe.id}-start"><span class="lang-zh">起点 / 基础步要验的格子</span><span class="lang-en" lang="en">Starting value / bases</span></label>
          <input type="text" id="draft-${probe.id}-start" data-draft="${probe.id}-start">
        ` : ""}
        <p style="margin-top:1rem;">
          <button type="button" class="button secondary" data-reveal="${probe.id}" data-reveal-label="对照要点（先自己写完再看）">对照要点（先自己写完再看）</button>
        </p>
        <div class="reveal-panel" data-answer="${probe.id}" hidden>
          ${withMethod && probe.method ? `<p><strong class="lang-zh">建议判断：${METHODS.find((m) => m.value === probe.method).zh}</strong><strong class="lang-en" lang="en">Suggested form: ${METHODS.find((m) => m.value === probe.method).en}</strong></p>` : ""}
          <div class="bi-pair">
            <div class="lang-zh">${fmt(probe.answerZh)}</div>
            <div class="lang-en" lang="en">${fmt(probe.answerEn)}</div>
          </div>
        </div>
      </article>
    `;
  }

  function mountProbes() {
    const bank = window.INDUCTION_CONTENT && window.INDUCTION_CONTENT.probes;
    if (!bank) return;
    document.querySelectorAll("[data-probe-mount]").forEach((host) => {
      const key = host.getAttribute("data-probe-mount");
      const withMethod = host.getAttribute("data-probe-mode") !== "skeleton";
      const list = bank[key] || [];
      host.innerHTML = list.map((probe) => renderProbe(probe, withMethod)).join("");
    });
  }

  function diagnosticSummary(weekId) {
    const host = document.querySelector("[data-diagnostic-summary]");
    if (!host || !window.INDUCTION_SHELL) return;
    const diagnose = window.INDUCTION_SHELL.getWeek("diagnose");
    const items = (window.INDUCTION_CONTENT.probes.diagnose || []);
    if (!items.length) return;
    const rows = items.map((probe) => {
      const choice = (diagnose.choices || {})[probe.id];
      const ok = choice && choice === probe.method;
      const label = METHODS.find((m) => m.value === choice);
      const status = !choice ? "尚未作答" : (ok ? "与要点一致" : "与要点不一致，可在下面重看对应题型");
      return `<li><strong>${probe.titleZh}：</strong>${label ? label.zh : "未选"}。${status}。</li>`;
    }).join("");
    host.innerHTML = `
      <div class="callout">
        <div class="callout-icon">i</div>
        <div>
          <p><strong>根据第 1 站的选择给出的复习建议</strong>（只按你当时的选择对照要点，不是评分）。</p>
          <ul>${rows}</ul>
          <p>建议优先完成下面的 Q6、Q8、Q10。若诊断 3 选错或没做，再补 Q2。不要把官方 10 题全部对着答案重做。</p>
        </div>
      </div>
    `;
  }

  window.INDUCTION_CONTENT.probes = probes;
  window.INDUCTION_CONTENT.METHODS = METHODS;
  window.INDUCTION_MOUNT_PROBES = mountProbes;
  window.INDUCTION_AFTER_MOUNT = diagnosticSummary;

})();
