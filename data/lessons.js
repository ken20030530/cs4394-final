// CS4394 Information Security and Management — Kid-Friendly Teacher Data + Official Study Guide Cards
// 100% aligned with Dr. Bruno Silva's study_guide_exam.pdf, Revision Slides + Speaker Notes, Tutorials 1-6, Exercises 1-7

window.EXAM_META = {
  date: "Saturday, 19 December 2026, 18:30 – 20:30 (2 hours)",
  format: "100 marks (70% of grade) · 4 structured multi-part questions (Exercises 1–7 & Tutorials 1–6 style; NO 1-word fill-in-the-blank questions)",
  rules: "Closed book, no notes allowed · BRING A CALCULATOR (for ALE, Safeguard Value, and n(n-1)/2 keys!)",
  exclusions: [
    "Week 5: Cryptanalysis attack taxonomy (Slide 16), Protection Ring layer details (Slide 13), memorizing all 6 DRM elements (just know the general idea).",
    "Week 6: The 11 components of an X.509 certificate (Slide 47).",
    "Week 9: Base-Rate Fallacy math calculations (explain conceptually only!); memorizing all 5 Windows Event Log details (just know different log types exist).",
    "Week 11: California CCPA (focus on EU GDPR vs HK PDPO, especially the 4 priority dimensions!).",
    "Week 12: Internal section checklists inside Protection Profile (PP) and Security Target (ST) (just know what PP and ST are and how they differ)."
  ]
};

window.LESSONS = [
  {
    id: "w1",
    weekNum: "Week 1",
    shortTitle: "城堡與風險算數",
    enTitle: "Security Principles & Risk Management",
    icon: "🏰",
    kidHook: "同學好！今天老師用「城堡守寶箱」教你：世上沒有 100% 不會壞的城堡，所以資安其實是在『算算哪隻噴火龍最虧錢，該花多少錢修牆或買保險』！",
    story: "想像你有一座城堡，裡面放著超值錢的<strong>黃金寶箱 (Asset)</strong>。城牆上有條<strong>小裂縫 (Vulnerability)</strong>，外面有隻<strong>噴火龍 (Threat)</strong>；等龍真的從裂縫噴火進來就叫<strong>攻擊 (Attack)</strong>！騎士拿盾牌順手補牆就是<strong>防禦 (Countermeasure)</strong>。我們沒辦法把所有怪獸變不見，所以用<strong>算數 (ALE)</strong> 看每年平均會虧多少錢，再決定要「修牆、繞路、買保險，還是乾脆算了」！",
    image: "img/w1_risk_castle.jpg",
    imageCaption: "看圖秒記：黃金寶箱 = <b>Asset</b> ｜ 城牆裂縫 = <b>Vulnerability</b> ｜ 壞噴火龍 = <b>Threat</b> ｜ 龍真的噴火偷襲 = <b>Attack</b> ｜ 小騎士拿盾補牆 = <b>Countermeasure</b>",
    examFocus: ["Asset / Vulnerability / Threat / Attack / Countermeasure", "Risk Lifecycle & ALE Calculator (Tutorial 1 Q1–Q2)", "4 Risk Treatment Strategies", "CIA + Authentication + Non-repudiation"],
    skipNote: null,
    labType: "w1_ale",
    concepts: [
      {
        name: "Asset vs. Vulnerability vs. Threat vs. Attack vs. Countermeasure",
        hot: true,
        kid: "寶箱 (Asset) 是要保護的東西；牆上破洞 (Vulnerability) 是弱點；大野狼 (Threat) 是可能來的壞蛋；野狼真的衝進來咬人 (Attack) 才是攻擊；裝鐵門 (Countermeasure) 是防護辦法！",
        what: "Asset: valuable entity to protect. Vulnerability: known weakness/flaw that can be exploited. Threat: potential danger to assets. Attack: when a threat actually exploits a vulnerability. Countermeasure: safeguard deployed to prevent/reduce attacks.",
        example: "Customer database (Asset) has an unpatched SQL bug (Vulnerability); hackers (Threat) steal records (Attack); deploying a Web Application Firewall (Countermeasure) reduces the risk."
      },
      {
        name: "Risk Management Lifecycle (3 Steps)",
        hot: true,
        kid: "管風險就像看醫生三步驟：① 找哪裡生病 (Identification) → ② 算有多嚴重 (Assessment) → ③ 決定怎麼治 (Treatment)！",
        what: "A continuous 3-step process: (1) Risk Identification (find vulnerabilities & threats), (2) Risk Assessment (estimate likelihood & severity, e.g., using ALE), and (3) Risk Treatment (choose a strategy to address the risk).",
        example: "A bank identifies fraud/theft threats, calculates ALE for each (Teller theft = $648,000/yr > SWIFT fraud = $250,000/yr), and prioritizes controls for teller theft first."
      },
      {
        name: "SLE, ARO (Incidence), ALE & Safeguard Value",
        hot: true,
        kid: "考試要按計算機！單次損失 SLE = 價值 × 損壞比例；每年幾次 = ARO；每年平均虧多少 ALE = SLE × ARO。買防禦划算嗎？看「省下的 ALE − 防禦年費 > 0」就買！",
        what: "SLE = Asset Value × Exposure Factor (cost of one event). ARO/Incidence = expected times per year. ALE = SLE × ARO (expected annual loss). Safeguard Value = ALE_before − ALE_after − Annual Cost of Control.",
        example: "Tutorial 1 Q1: $800,000 office × 60% EF = $480,000 SLE; fire once per 10 yrs → ARO = 0.1 → ALE = $48,000. Tutorial 1 Q2: WAF drops ALE from $80,000 to $20,000 and costs $15,000/yr → Safeguard Value = $80,000 − $20,000 − $15,000 = +$45,000 (good financial decision!)."
      },
      {
        name: "4 Risk Treatment Strategies (Acceptance / Avoidance / Mitigation / Transfer)",
        hot: true,
        kid: "遇到風險有 4 招：Acceptance = 太小事乾脆忍了；Avoidance = 怕危險乾脆不做這件事；Mitigation = 裝盾牌/防火牆降低傷害；Transfer = 買保險丟給保險公司賠！",
        what: "Risk Acceptance: tolerate risk when protection costs more than loss. Risk Avoidance: stop/disallow the risky activity. Risk Mitigation: apply technical controls to reduce loss. Risk Transfer: shift financial risk to a third party.",
        example: "Tutorial 1 Q3: Buying cyber liability insurance = Risk Transfer; deploying a firewall = Risk Mitigation; disallowing remote login = Risk Avoidance; tolerating minor loss = Risk Acceptance."
      },
      {
        name: "Ford Pinto Case Study",
        hot: false,
        kid: "這故事提醒大家：不能只拿冷冰冰的計算機算「賠命比修車便宜」，忽略人命和道德最後會被告到破產！",
        what: "A classic warning against purely mechanical cost-benefit analysis that ignores ethics, human life, and legal/reputational harm.",
        example: "Ford skipped an $11/car fix ($137.5M total) because it valued projected burn deaths/injuries at $49.5M, resulting in >100 lawsuits, reckless homicide charges, and a 1.5M car recall."
      },
      {
        name: "Confidentiality (Secrecy)",
        hot: true,
        kid: "「秘密不給外人偷看！」—— 只有被允許的人才能讀資料。",
        what: "Ensuring information assets are accessed only by authorized entities; protects data from unauthorized disclosure ('who can read?').",
        example: "Department of Defense / Military protecting classified war plans; hospitals protecting private patient medical records."
      },
      {
        name: "Integrity",
        hot: true,
        kid: "「資料不能被壞人偷偷偷改！」—— 確保成績單、存款數字是真的沒被竄改。",
        what: "Ensuring an information asset is free from unauthorized alteration or modification ('who can write/modify?').",
        example: "Banks protecting customer account balances; public stock exchanges protecting trade records; university registrar preventing students from changing grades."
      },
      {
        name: "Availability",
        hot: true,
        kid: "「想用的時候要打得開！」—— 網站不能被塞爆當機，讓客人買不到東西。",
        what: "Ensuring reliable and timely access to data and system resources for authorized users whenever needed.",
        example: "Online retailers (e-commerce sites) staying online during peak sales against DoS/DDoS attacks; hospital emergency systems."
      },
      {
        name: "Authentication & Non-repudiation",
        hot: true,
        kid: "Authentication = 確認你真的是你（不是冒牌貨）；Non-repudiation = 做了事蓋手印，以後不能耍賴說「這不是我寫的」！",
        what: "Authentication verifies that data or a user truly comes from its claimed source. Non-repudiation prevents an entity from denying their past actions or transactions (ensures accountability).",
        example: "Authentication: bank verifying a user via password + OTP. Non-repudiation: digitally signing a legal contract or bank transfer so the signer cannot later deny authorizing it."
      }
    ],
    quizzes: [
      {
        q: "小考 1（Tutorial 1 Q1 同款）：一間價值 $800,000 的辦公室，火災每 10 年發生 1 次，每次會燒毀 60%。請問 ALE 是多少？",
        opts: ["$480,000", "$48,000", "$80,000", "$60,000"],
        ans: 1,
        explain: "太棒了！先算 SLE = $800,000 × 0.60 = $480,000；再算 ARO = 1 / 10 = 0.1；最後 ALE = $480,000 × 0.1 = $48,000！"
      },
      {
        q: "小考 2（Tutorial 1 Q3 同款）：公司同時「買資安責任險」又「裝防火牆」，分別屬於哪兩種 Risk Treatment？",
        opts: [
          "Insurance = Risk Avoidance, Firewall = Risk Acceptance",
          "Insurance = Risk Transfer, Firewall = Risk Mitigation",
          "Insurance = Risk Mitigation, Firewall = Risk Transfer",
          "Insurance = Risk Acceptance, Firewall = Risk Avoidance"
        ],
        ans: 1,
        explain: "完全正確！買保險把財務風險轉給保險公司 = Risk Transfer；裝防火牆降低攻擊損失 = Risk Mitigation！"
      }
    ]
  },
  {
    id: "w2",
    weekNum: "Week 2",
    shortTitle: "間諜大樓與秘密電梯",
    enTitle: "Security Policies, Dominates & Bell-LaPadula (BLP)",
    icon: "🕵️",
    kidHook: "今天老師帶你參觀「秘密間諜大樓」！每個房間都有機密貼紙，秘密只能搭電梯往樓上送，絕對不能掉到樓下讓小嘍囉看到！",
    story: "在間諜大樓裡，每個員工有<strong>通行證 (Clearance)</strong>，每份文件有<strong>機密貼紙 (Sensitivity Label)</strong>，長得像 <code>(Secret, {Nuclear, Crypto})</code>。<strong>Bell-LaPadula (BLP)</strong> 模型保護<strong>秘密不外洩 (Confidentiality)</strong>，只有兩條死規定：① <strong>不准偷看樓上 (No Read Up)</strong>；② <strong>不准把秘密寫去樓下 (No Write Down)</strong>！所以想同時「能讀又能寫 (RW)」，你的貼紙必須跟文件<strong>一模一樣</strong>！",
    image: "img/w2_w4_blp_biba.jpg",
    imageCaption: "看左邊的間諜大樓：秘密信封只能坐透明電梯<strong>往上走</strong>！高樓層看得到低樓層（Read Down），低樓層只能把報告往上交（Write Up），這就是 <b>Bell-LaPadula (BLP)</b>！",
    examFocus: ["Metapolicy vs Policy", "Structured Labels & Dominates (incl. Incomparable)", "BLP: Simple Security Property + *-Property + Filling ACM", "Strong vs Weak Tranquility"],
    skipNote: null,
    labType: "w2_blp",
    concepts: [
      {
        name: "Metapolicy vs. Security Policy",
        hot: true,
        kid: "Metapolicy 是大老闆喊的口號「要保護什麼、為什麼」(What & Why)；Security Policy 是具體規矩「怎麼做到」(How)！",
        what: "Metapolicy defines the overarching high-level security goals (what & why, usually CIA). Security Policy specifies concrete, enforceable rules/mechanisms (how) to achieve those goals.",
        example: "Tutorial 1 Q6 (BLP): Metapolicy = constrain information flow so it only moves upward. Policy = two concrete rules (no read up, no write down)."
      },
      {
        name: "Structured Security Labels & Principle of Least Privilege (PoLP)",
        hot: true,
        kid: "每個標籤有兩半：(樓層高低, {部門徽章集合})！PoLP 就是「你掃廁所就只給你廁所鑰匙，不給你校長室鑰匙」。",
        what: "Labels pair a hierarchical level (e.g., U < C < S < TS) with a set of need-to-know categories: (Level, {Categories}). Subjects get Clearances; Objects get Sensitivity labels. PoLP grants only the minimum authorization needed for the job.",
        example: "Clearance (Secret, {Nuclear, Crypto}) vs Sensitivity (Confidential, {Crypto}). A crypto clerk is only given {Crypto}, not {Nuclear}."
      },
      {
        name: "Dominates Relation (≥) & Incomparable Labels",
        hot: true,
        kid: "怎麼比誰比較大？要「樓層 ≥ 對方」而且「徽章全包對方」才算贏 (Dominates)！如果樓層高但少對方一個徽章，就是「沒辦法比 (Incomparable)」！",
        what: "(L1, S1) dominates (L2, S2) iff L1 ≥ L2 AND S1 ⊇ S2 (S1 is a superset of S2). If neither label dominates the other, they are incomparable.",
        example: "Exercises 1 Q4: (S, {R, M}) dominates (C, {M}) [Yes]. (TS, {R}) vs (S, {R, M}) → Incomparable (TS > S, but {R} does not contain M)."
      },
      {
        name: "Bell-LaPadula (BLP) — Simple Security Property ('No Read Up')",
        hot: true,
        kid: "不能偷看樓上！你的通行證必須 Dominates 文件標籤，才能「讀」(Read Down)。",
        what: "Subject S can read Object O only if Clearance(S) ≥ Classification(O) ('read down' / 'no read up'). Prevents unauthorized reading of higher-sensitivity data.",
        example: "Exercises 1 Q1: An analyst with Secret clearance is denied reading a Top Secret file because Secret does not dominate Top Secret."
      },
      {
        name: "Bell-LaPadula (BLP) — *-Property / Star Property ('No Write Down')",
        hot: true,
        kid: "不能把秘密丟去樓下！文件標籤必須 Dominates 你的通行證，才能「寫」(Write Up)，防止高層把機密抄到公開文件！",
        what: "Subject S can write to Object O only if Clearance(S) ≤ Classification(O) ('write up' / 'no write down'). Prevents leaking high-level data to lower levels.",
        example: "Exercises 1 Q3: A Top Secret admin is blocked from copying a log file down to an Unclassified server because it violates the *-Property."
      },
      {
        name: "Filling a BLP Access Control Matrix (ACM)",
        hot: true,
        kid: "考場填格子超快口訣：一模一樣填 RW；人 > 物填 R；物 > 人填 W；不能比填 N/A (或 -)！",
        what: "An explicit table of Subjects (rows) × Objects (columns) showing R, W, RW, or N/A. Under BLP, a subject gets BOTH Read and Write (RW) ONLY when Subject and Object labels are exactly equal.",
        example: "Tutorial 1 Q9: Bob (S, {R, M}) on Rec D (S, {R, M}) gets RW; Alice (C, {R}) on Rec C (S, {R}) gets W (write up only)."
      },
      {
        name: "Strong Tranquility vs. Weak Tranquility",
        hot: true,
        kid: "Strong = 貼紙一輩子黏死絕對不能換！Weak = 只要確保秘密沒漏出去（例如先徹底清空硬碟），就可以換貼紙！",
        what: "Strong Tranquility: labels of subjects and objects NEVER change during the system's lifetime. Weak Tranquility: labels may change as long as the change does NOT violate the spirit of the security policy (no information leakage).",
        example: "Tutorial 1 Q5b: Admin securely wipes all files on a Top Secret partition and downgrades it to Unclassified → Forbidden under Strong Tranquility, Allowed under Weak Tranquility."
      },
      {
        name: "MAC vs. DAC",
        hot: false,
        kid: "MAC = 鐵面無私的系統死規定（像 BLP，一般人改不了）；DAC = 東西是誰的就誰說了算（像你把 Google Doc 分享給同學）。",
        what: "Mandatory Access Control (MAC): system-wide rules enforced on every access; normal users cannot waive or alter rules (e.g., BLP, Biba). Discretionary Access Control (DAC): resource owners can change access permissions at their discretion (e.g., standard OS file permissions).",
        example: "BLP is MAC (a Secret user cannot share a Secret file with an Unclassified friend); Linux/Windows file owner permissions are DAC."
      }
    ],
    quizzes: [
      {
        q: "小考 1（Exercises 1 Q4 同款）：比較 (Top Secret, {Research}) 和 (Secret, {Research, Military})，誰 Dominates 誰？",
        opts: [
          "(Top Secret, {Research}) dominates 對方，因為 Top Secret 比較高",
          "(Secret, {Research, Military}) dominates 對方，因為徽章比較多",
          "Incomparable（無法比較），因為兩邊都沒有同時贏過樓層和徽章！",
          "兩者完全相等"
        ],
        ans: 2,
        explain: "火眼金睛！左邊樓層雖高 (TS > S)，但少了 Military 徽章；右邊徽章多但樓層低，所以是 Incomparable！"
      },
      {
        q: "小考 2（Tutorial 1 Q5b 同款）：管理員把 Top Secret 硬碟的資料「徹底清空銷毀」後，把標籤降級成 Unclassified，哪個規則會允許？",
        opts: [
          "Strong Tranquility 允許，Weak Tranquility 禁止",
          "Strong Tranquility 禁止，Weak Tranquility 允許",
          "兩個都允許",
          "兩個都禁止"
        ],
        ans: 1,
        explain: "滿分！Strong Tranquility 死板規定標籤永遠不能改；Weak Tranquility 看有沒有外洩，既然資料已徹底清空就安全允許降級！"
      }
    ]
  },
  {
    id: "w3",
    weekNum: "Week 3",
    shortTitle: "敲水管傳暗號與隱形牆",
    enTitle: "BLP Lattice, Covert Channels & Non-Interference",
    icon: "🤫",
    kidHook: "糟糕！BLP 明明鎖死了電梯不准丟紙條下樓，但壞間諜超狡猾——他用『開關檔案』或『故意拖慢電腦』偷偷打摩斯密碼！這週教你抓鬼！",
    story: "想像樓上的壞哥哥被鎖在房間不准傳紙條給樓下的弟弟（BLP 管得住正常通道）。但他想到偷吃步：<strong>暗號通道 (Covert Channel)</strong>！第一招叫 <strong>Storage Channel</strong>：他在共用布告欄「建檔案 = 1、刪檔案 = 0」讓弟弟看；第二招叫 <strong>Timing Channel</strong>：兩個人共用一台電腦 CPU，哥哥故意狂算題目讓弟弟卡頓（卡 = 1、順 = 0）！因為 BLP 抓不到這種暗號，所以我們發明更強的 <strong>Non-Interference (不干擾政策)</strong>：規定樓上做任何動作，樓下連一丁點變化都不能察覺！",
    image: null,
    imageCaption: "",
    examFocus: ["Covert Storage Channel vs Covert Timing Channel (categorize + examples)", "Kemmerer's SRM & 3 Mitigations", "Non-Interference (NI) & what it solves that BLP does not"],
    skipNote: null,
    labType: "w3_covert",
    concepts: [
      {
        name: "BLP Dominance Lattice",
        hot: false,
        kid: "把所有貼紙畫成往上爬的樹狀圖！箭頭只指向上面（代表資訊只准往上流），不能比的貼紙之間不畫線！",
        what: "A directed graph showing dominates relationships between labels: an upward arrow from L1 to L2 means L2 dominates L1 and information may flow from L1 to L2 (transitive shortcuts and incomparable pairs have no direct arrow).",
        example: "Tutorial 1 Q10: (Public, {}) → (Confidential, {Beta}) → (Secret, {Beta}) → (Top Secret, {Alpha, Beta}); no arrow between (Secret, {Alpha}) and (Secret, {Beta})."
      },
      {
        name: "Covert Storage Channel",
        hot: true,
        kid: "偷改『共用物品的狀態/屬性』（例如檔案存不存在、大小、錯誤訊息）來偷偷打暗號給低層看！",
        what: "A hidden channel where a high-level sender modifies an observable attribute of a shared resource (e.g., file existence, size, error message) and a low-level receiver reads/references that attribute to decode bits.",
        example: "Exercises 2 Q1: A high-level process rapidly creates and deletes a shared file; a low-level process checks whether opening it returns 'resource not found' (0) or 'access denied' (1)."
      },
      {
        name: "Covert Timing Channel",
        hot: true,
        kid: "不改檔案內容，改的是『快慢時間』！故意佔用 CPU 或硬碟讓對方變慢，對方看手錶（時間參考）就知道你在傳 1 還是 0！",
        what: "A hidden channel where a sender modulates the response time or usage duration of a shared resource (using a shared clock/timer) so the receiver decodes bits by observing timing delays without altered stored values.",
        example: "Exercises 2 Q2: Processes p and q share one CPU; p varies how much CPU time it uses, and q measures its own execution delay to decode bits."
      },
      {
        name: "Shared Resource Matrix (SRM) & 3 Covert Channel Mitigations",
        hot: true,
        kid: "抓鬼表格叫 SRM（Kemmerer 發明）：只要表格『同一橫列』同時出現 R (看) 和 M (改)，就可能有暗號通道！抓到後有三招：① 拆掉改設計（如固定 CPU 時間片）② 加干擾雜訊變慢 ③ 監控偷看誰在用。",
        what: "Kemmerer's SRM lists system commands vs. shared attributes marked Reference (R) and Modify (M); R and M in the same row signals a potential covert channel. 3 mitigations: (1) Eliminate by modifying system design (e.g., deterministic fixed timeslots), (2) Reduce bandwidth by adding noise/delays, (3) Monitor for exploitation.",
        example: "Exercises 2 Q2b & Q4: Add random timing delays (noise) or deterministic fixed CPU scheduling. Complete elimination in complex systems is prohibitively expensive because covert channels exploit inherent architecture."
      },
      {
        name: "Non-Interference (NI) Policy",
        hot: true,
        kid: "比 BLP 更狠的『完全隱形規定』！L → H 表示高層 H 做什麼事，低層 L 看到的畫面都必須 100% 絲毫不受影響——連暗號通道 (Covert Channels) 都一起封殺！",
        what: "An information flow policy specifying directly which subjects may have observable effects on others (L → H forbids any action by high-level H from producing outputs visible to low-level L). Solves covert channels, which BLP ignores.",
        example: "Exercises 2 Q5 & Slides: Firewall policy INTERNET → Firewall and Firewall → LAN is non-transitive (no direct INTERNET → LAN interference allowed)."
      }
    ],
    quizzes: [
      {
        q: "小考 1（Exercises 2 Q1 同款）：高權限程式狂「建立/刪除同一個檔案」來傳訊號給低權限程式，這是哪種 Covert Channel？",
        opts: ["Covert Timing Channel", "Covert Storage Channel", "Non-Interference Channel", "BLP Lattice"],
        ans: 1,
        explain: "答對了！因為它在修改共用資源的『屬性（檔案存不存在）』，所以是 Covert Storage Channel！"
      },
      {
        q: "小考 2（Exercises 2 Q5 同款）：為什麼 Non-Interference (NI) 比 BLP 更全面？",
        opts: [
          "因為 NI 執行速度比較快",
          "因為 BLP 不管暗號通道 (Covert Channels)，而 NI 禁止高層動作產生任何低層可觀察的輸出，能涵蓋 Covert Channels",
          "因為 NI 不需要任何規則",
          "因為 NI 只管加密不管存取控制"
        ],
        ans: 1,
        explain: "滿分答案！考卷看到這題直接寫：BLP does not account for covert channels, whereas NI forbids any actions of S_H from having outputs observable by S_L！"
      }
    ]
  },
  {
    id: "w4",
    weekNum: "Week 4",
    shortTitle: "乾淨廚房、銀行雙人鎖與隔離牆",
    enTitle: "Biba, Lipner, Clark-Wilson, Chinese Wall & ACM Storage",
    icon: "🎂",
    kidHook: "前面都在管「秘密不外洩」，這週要管「東西不被弄髒 (Integrity)」和「顧問不能同時幫兩家死對頭銀行做事 (Chinese Wall)」！",
    story: "看右邊的乾淨烘焙廚房：頂級白蛋糕在樓上，髒泥巴在樓下。<strong>Biba 嚴格完整性</strong>剛好跟 BLP <strong>完全相反</strong>——不准髒泥巴往上抹（<strong>No Write Up</strong>），也不准樓上廚師去碰樓下泥巴（<strong>No Read Down</strong>）！商業銀行還發明了 <strong>Clark-Wilson</strong>（不能自己亂改資料庫，要透過合格收銀機 <code>TP</code> 並留日誌 <code>C4</code>、審核員不能自己執行 <code>E4</code>）和 <strong>Chinese Wall</strong>（你只要偷看過 A 銀行資料，一道高牆就會自動升起，不准你再看競爭對手 B 銀行！）。",
    image: "img/w2_w4_blp_biba.jpg",
    imageCaption: "看右邊的乾淨廚房：樓上白蛋糕（高 Integrity）跟樓下泥巴（低 Integrity）中間有紅磚牆，泥巴絕對不能污染蛋糕——這就是 <b>Biba Strict Integrity</b>（BLP 的反面雙胞胎）！",
    examFocus: ["Biba Strict Integrity + Combined BLP & Biba (Lipner) ACM", "Clark-Wilson 4 Concerns + C4 & E4", "Chinese Wall 3 Levels + Read/Write + Sanitization", "3 Ways to Store an ACM"],
    skipNote: "提醒：Week 4 投影片裡的 RBAC 與 Clinical Information Systems 沒有被列在 study_guide_exam.pdf 必考清單中，把主力放在 Biba/Lipner、Clark-Wilson、Chinese Wall 與 3 種 ACM 儲存法！",
    labType: "w4_lipner",
    concepts: [
      {
        name: "Biba's Strict Integrity Policy (Dual of BLP)",
        hot: true,
        kid: "把 BLP 整個倒過來背！怕「爛資料污染好資料」：① 不能讀低品質 (No Read Down: i(s) ≤ i(o))；② 不能寫去高品質 (No Write Up: i(o) ≤ i(s))！",
        what: "Mandatory integrity model and the exact dual (reverse) of BLP. Simple Integrity Property (no read down): S reads O only if i(s) ≤ i(o). Integrity *-Property (no write up): S writes O only if i(o) ≤ i(s).",
        example: "Tutorial 2 Q1 & Exercises 3 Q4c: A high-integrity analyst is denied reading a low-integrity untrusted wire feed so their integrity is not tainted."
      },
      {
        name: "Biba's 3 Policies (Strict vs. Low-Water-Mark vs. Ring)",
        hot: true,
        kid: "三兄弟寫規則都一樣（全部 No Write Up！），只差在「能不能讀低品質」：Ring 最信任人（隨便讀）> LWM（可以讀，但讀了你的等級會跟著掉下去！）> Strict 最不信任（禁止讀低）！",
        what: "All three share the same write rule (no write up: i(o) ≤ i(s)). They differ in reading & trust on subjects: Ring (highest trust, read anything) > Low-Water-Mark (read down allowed, but subject integrity drops to min(i(s), i(o))) > Strict (lowest trust, no read down).",
        example: "Exercises 3 Q3: Under LWM, when a high-integrity analyst reads a low-integrity wire feed, the analyst's integrity drops to low so they cannot write contaminated conclusions back up."
      },
      {
        name: "Combined BLP + Biba (Lipner's Model)",
        hot: true,
        kid: "考試超愛考的填表格大魔王！每個人和檔案都有「機密貼紙」和「乾淨貼紙」，必須 BLP 和 Biba『兩個都點頭』才算過關（取交集）！",
        what: "Commercial hybrid model combining BLP (confidentiality) and Biba Strict Integrity. Every subject and object has both a security label and an integrity label; an operation is allowed ONLY if permitted by BOTH models.",
        example: "Tutorial 3 Q6: Production User has equal security label with Production Code (BLP allows RW) but lower integrity (Biba allows R only) → Intersection = R only."
      },
      {
        name: "Clark-Wilson Model — 4 Fundamental Concerns & CDI/UDI/TP/IVP",
        hot: true,
        kid: "商業銀行防內賊模型！管 4 件事：驗明身分 (Auth)、留帳本 (Audit)、只能用合格程式改帳 (Well-formed Transactions)、分工合作不准一人全包 (Separation of Duty)。原料叫 UDI，要經過合格加工機 TP 才能變成受保護成品 CDI，再由檢驗員 IVP 檢查！",
        what: "Addresses 4 commercial integrity concerns: Authentication, Auditing, Well-formed Transactions, Separation of Duty. Uses CDIs (protected data), UDIs (untrusted external data), TPs (only approved procedures that modify CDIs / convert UDI→CDI), and IVPs (verify CDI integrity).",
        example: "Exercises 3 Q1 & Q9: A raw external courier CSV file (UDI) must be processed by a certified validation TP before entering the core logistics database (CDI)."
      },
      {
        name: "Clark-Wilson Certification vs. Enforcement Rules (Specifically C4 & E4)",
        hot: true,
        kid: "Certification Rules (C) = 檢查「交易程式本身」有沒有守規矩；Enforcement Rules (E) = 作業系統強制鎖死！必背兩條：C4 = 每次 TP 動資料都要寫進只能新增不能改的日誌；E4 = 核准 TP 的人絕不能自己執行它（防作弊）！",
        what: "Certification rules (C) specify integrity requirements applications/transactions must meet. Enforcement rules (E) specify OS/system-level controls (e.g., E3 enforces (user, TP, {CDI}) triples). C4: Every TP must append enough info to reconstruct the operation into an append-only log CDI. E4: Only the certifier of a TP may edit its authorized list, and a certifier may NEVER execute that TP (enforces Separation of Duty, preventing fraud).",
        example: "Tutorial 2 Q6 & Exercises 3 Q6/Q8: One employee creates a payment record and a different employee approves it (prevents fraud); every balance update appends to an append-only audit log CDI (C4)."
      },
      {
        name: "Chinese Wall Policy (Brewer-Nash) — 3 Levels, Read/Write & Sanitization",
        hot: true,
        kid: "防商業「利益衝突 (Conflict of Interest)」的動態高牆！三層結構：單一檔案 (Object) ∈ 某公司資料夾 (CD) ∈ 互相競爭的公司群組 (COI)。你一旦讀了百事可樂，牆立刻升起來不准再讀可口可樂！除非資料把敏感名字全抹掉公開了（Sanitization）才能隨便看！",
        what: "Commercial confidentiality policy preventing Conflicts of Interest dynamically from access history. 3 levels: Objects (files of 1 company), Company Dataset CD(o), Conflict of Interest Class (COI, competing companies). CW-Simple Security (Read): read o only if in same CD already read ('within the Wall'), a different COI class, or sanitized. CW-*-Property (Write): write o iff can read o AND all unsanitized objects s can read are in the same CD(o). Sanitization strips sensitive details so anyone can read data publicly without COI.",
        example: "Exercises 3 Q5 & Tutorial 3 Q4: After reading Bank A files, a consultant is blocked from reading competing Bank B (same Banking COI), and if they also read Oil Co X, they cannot write to Bank A (prevents leaking Oil Co X data into Bank A)."
      },
      {
        name: "3 Ways to Build / Store an Access Control Matrix (ACM)",
        hot: true,
        kid: "整個矩陣太大太浪費空間（大多是空的），所以有 3 種省空間存法：① 當場現算 (On-the-fly) ② 名單貼在「門上」(ACL) ③ 鑰匙圈發給「每個人」(Capabilities)！",
        what: "Explicit ACMs are sparse and expensive to store. 3 alternatives: (1) On-the-fly rules (compute dynamically from attributes/labels, e.g., ABAC), (2) Access Control Lists / ACLs (object-centric: store <Subject, Permissions> with each object), (3) Capabilities (subject-centric: store <Object, Rights> tickets with each subject).",
        example: "Exercises 3 Q10: File payroll.xlsx stores <Alice, RW> (ACL); Alice carries a capability token <payroll.xlsx, RW> (Capability); BLP computes R/W on the fly from labels."
      }
    ],
    quizzes: [
      {
        q: "小考 1（Tutorial 2 Q4 同款）：Biba 的三種政策（Strict、Low-Water-Mark、Ring）共同點是什麼？",
        opts: [
          "全部都禁止向下讀 (No Read Down)",
          "全部都禁止向上寫 (No Write Up: i(o) ≤ i(s))",
          "全部都會降低人的等級",
          "全部都是用來保護機密性 (Confidentiality)"
        ],
        ans: 1,
        explain: "太強了！三兄弟的 Read 規則不同，但 Write 規則 100% 相同：絕對不准低品質寫去高品質（No Write Up）！"
      },
      {
        q: "小考 2（Exercises 3 Q6 同款）：Clark-Wilson 的 Enforcement Rule E4 說「認證 TP 的人永遠不能執行那個 TP」，這是在落實什麼概念？",
        opts: ["Sanitization", "Tranquility", "Separation of Duty（職責分離，防止舞弊）", "Covert Channel"],
        ans: 2,
        explain: "滿分！E4 落實 Separation of Duty，防止同一個人既能核准規則又能自己動手轉帳作弊（Fraud）！"
      }
    ]
  },
  {
    id: "w5",
    weekNum: "Week 5",
    shortTitle: "魔術密碼本與超級鎖頭",
    enTitle: "Perfect Cipher, Symmetric vs. Asymmetric & Crypto Primitives",
    icon: "🔐",
    kidHook: "今天來玩間諜傳紙條！如果兩個人共用一把鎖 (Symmetric)，怎麼把鑰匙偷偷交給對方又不被攔截？聰明人發明了「公開鎖頭＋私密鑰匙」(Asymmetric)！",
    story: "把資料變亂碼讓偷看的人看不懂，就叫<strong>加密 (Encryption)</strong>。世上唯一理論上完全破解不了的是<strong>一次性密碼本 (One-Time Pad)</strong>（鑰匙跟文章一樣長、真隨機、只用一次）。平常電腦用 <strong>Symmetric (對稱式, 如 AES)</strong> 鎖大檔案超快，但 100 個人兩兩聊天要配 4,950 把鑰匙超麻煩！所以發明了 <strong>Asymmetric (非對稱式, 如 RSA)</strong>：把<strong>公開鎖頭 (Public Key)</strong> 貼公告欄隨便大家拿去鎖，但只有你有<strong>私密鑰匙 (Private Key)</strong> 能開，100 個人只要 200 把鑰匙！另外還有三件法寶：<strong>Hash</strong>（防偷改指紋，不用鑰匙）、<strong>MAC</strong>（共用鑰匙防偷改＋驗身分）、<strong>AE</strong>（同時保密又防偷改）！",
    image: "img/w5_w6_crypto_boxes.jpg",
    imageCaption: "看看這些寶箱與鑰匙：不同鎖頭配不同鑰匙，保護我們的資料寶石不被偷看（Confidentiality）也不被偷換（Integrity）！",
    examFocus: ["Perfect Cipher & Why OTP is Perfect", "Symmetric vs Asymmetric Keys & Key Exchange (n(n-1)/2 vs 2n)", "Hash vs MAC vs AE (Security Principles + Key Required?)"],
    skipNote: "🚫 老師明講不用背：Week 5 Slide 16 的 Cryptanalysis 攻擊分類清單、Slide 13 的 Protection Ring 0–3 層細節、DRM 6 個細項名詞（懂大概意思就好）！",
    labType: "w5_crypto",
    concepts: [
      {
        name: "Perfect Cipher & One-Time Pad (OTP)",
        hot: true,
        kid: "什麼叫「完美密碼」？就算壞人攔到密文，他完全縮小不了猜測範圍（每個明文都一樣有可能）！OTP 用「跟訊息一樣長的真隨機鑰匙＋XOR＋只用一次」就能做到！",
        what: "A Perfect Cipher gives an eavesdropper zero information about the plaintext (no reduction of search space). A One-Time Pad (OTP) XORs plaintext with a truly random key of equal length (|K| ≥ |M|) used strictly once. Every possible plaintext could produce the intercepted ciphertext under some plausible key.",
        example: "Week 5 Slide 18: For 3-bit messages, intercepting ciphertext '101' under OTP leaves all 8 possible 3-bit plaintexts equally plausible—zero search-space reduction."
      },
      {
        name: "Symmetric Encryption (Secret-Key Encryption)",
        hot: true,
        kid: "「同一把鑰匙鎖、同一把鑰匙開」(KE = KD)！速度飛快，但缺點是事前必須偷偷約好鑰匙（Key Exchange），n 個人互聊要 n(n-1)/2 把鑰匙！",
        what: "Uses the SAME shared secret key (KE = KD) for both encryption and decryption. Very fast for bulk data, but REQUIRES prior secret key exchange and needs n(n-1)/2 = O(n²) keys for peer-to-peer communication.",
        example: "Exercises 4 Q4–Q5: AES-256 encrypting large files. For 100 peer-to-peer users, you need 100 × 99 / 2 = 4,950 shared keys!"
      },
      {
        name: "Asymmetric Encryption (Public-Key Encryption)",
        hot: true,
        kid: "「公開鎖頭 (PK) 給大家鎖，私密鑰匙 (SK) 只有自己能開」！完美解決「怎麼事前偷交鑰匙」的大難題（Key Distribution Problem），n 個人只需要 2n 把鑰匙！",
        what: "Uses a key pair: Public Key (PK) to encrypt and Private/Secret Key (SK) to decrypt. Solves the key distribution problem (no prior secret key exchange needed) and scales as 2n = O(n) keys, though slower than symmetric.",
        example: "Exercises 4 Q6: RSA (hard to factor N = p × q). Alice encrypts with Bob's public key PK_B; only Bob decrypts with his private key SK_B."
      },
      {
        name: "Cryptographic Hash Function",
        hot: true,
        kid: "把整本書壓成一串獨一無二的「數位指紋」——【不用鑰匙】！只要偷改一個字，指紋就會完全大變，所以用來保護【Integrity（防竄改）】，但不保密！",
        what: "Maps variable-length data to a fixed-length digest with NO KEY. Provides Integrity (not confidentiality). 3 properties: Preimage resistance (hard to reverse hash to message), Weak collision resistance (hard to modify message without changing hash), Strong collision resistance (no two distinct messages share a hash).",
        example: "Exercises 4 Q9: SHA-256 / SHA-512 verifying a downloaded file has not been altered (even 1 character change changes the hash)."
      },
      {
        name: "Message Authentication Code (MAC)",
        hot: true,
        kid: "加上『雙方共用秘密鑰匙』算出的防偽貼紙！【需要鑰匙】，保護【Authentication + Integrity】（確認是你寄的而且沒被偷改）！",
        what: "Uses a pre-shared symmetric secret KEY + message to generate an authentication tag MAC_K(M). Provides Authentication and Integrity (not confidentiality, and not non-repudiation since both share K).",
        example: "HMAC-SHA-256 or AES-CMAC verifying an API request truly came from an authorized partner unmodified."
      },
      {
        name: "Authenticated Encryption (AE)",
        hot: true,
        kid: "把「上鎖保密」跟「防偽貼紙」合二為一的超級寶箱！【需要秘密鑰匙】，同時保護【Confidentiality + Integrity】，只要密文被動過手腳就會直接拒收！",
        what: "A symmetric secret-KEY encryption scheme that provides BOTH Confidentiality AND Integrity. Decryption automatically rejects any ciphertext modified or not created with key K.",
        example: "Exercises 4 Q7: AES-GCM (used by Google Cloud DEKs) and AES-CCM."
      }
    ],
    quizzes: [
      {
        q: "小考 1（Exercises 4 Q5 同款）：100 個使用者要用 Symmetric Encryption 彼此兩兩私聊（Peer-to-Peer），總共需要配幾把鑰匙？",
        opts: ["100 把", "200 把", "4,950 把", "10,000 把"],
        ans: 2,
        explain: "計算機按起來！Peer-to-Peer 對稱密鑰數 = n(n-1)/2 = 100 × 99 / 2 = 4,950 把！（如果用非對稱式就只要 2n = 200 把喔！）"
      },
      {
        q: "小考 2（Exercises 4 Q9–Q10 同款）：下面哪一個密碼學工具「不需要鑰匙 (No key)」，而且保護的是「Integrity」？",
        opts: ["Authenticated Encryption (AE)", "Message Authentication Code (MAC)", "Cryptographic Hash Function", "Asymmetric Encryption"],
        ans: 2,
        explain: "100 分！Hash Function 不需要鑰匙，用來保護 Integrity；MAC 需要鑰匙保護 Auth+Integrity；AE 需要鑰匙保護 Confidentiality+Integrity！"
      }
    ]
  },
  {
    id: "w6",
    weekNum: "Week 6",
    shortTitle: "俄羅斯套娃雲端鎖與信任證書",
    enTitle: "Digital Signatures, PKI, CAs & Google Cloud Key Hierarchy",
    icon: "🪆",
    kidHook: "Google 雲端存了幾億人的檔案，怎麼鎖才不會一把鑰匙掉了全完蛋？答案就像「四層俄羅斯套娃寶箱」！另外還要學怎麼用『公證人蓋章』證明公鑰不是騙子偽造的！",
    story: "看這四個越套越大的彩色寶箱！Google 把你的檔案切成一塊塊 <strong>Data Chunks</strong>，每一塊都用獨立的紅鑰匙 <strong>DEK</strong> 鎖起來；紅鑰匙再用綠鑰匙 <strong>KEK</strong> 鎖進 KMS 保險庫；綠鑰匙再被銀鑰匙 <strong>KMS Master Key</strong> 鎖起來；最外面是只在記憶體運作的金鑰匙 <strong>Root KMS Master Key</strong>！這樣就算一塊的紅鑰匙掉了，其他資料完全沒事（縮小爆炸半徑 Blast Radius）！至於旁邊的紅蠟封信封，就是用自己私鑰蓋章的<strong>數位簽章 (Digital Signature)</strong>，再由大家信任的公證機構 <strong>CA</strong> 簽發<strong>數位證書 (Certificate)</strong> 形成一條<strong>信任鏈 (Chain of Trust)</strong>！",
    image: "img/w5_w6_crypto_boxes.jpg",
    imageCaption: "看圖秒記 Google Cloud 四層套娃：藍寶石 = <b>Data Chunk</b> ｜ 紅盒 = <b>DEK</b> ｜ 綠盒 = <b>KEK (KMS)</b> ｜ 銀盒 = <b>KMS Master Key (Root KMS)</b> ｜ 金盒 = <b>Root KMS Master Key (RAM P2P)</b> ｜ 蠟封信 = <b>Digital Signature</b>！",
    examFocus: ["Digital Signatures", "PKI, CAs & Chain of Trust", "Google Cloud 4-Tier Key Hierarchy (what encrypts what)", "Compromised DEK / KEK Incident Response (Exercises 5 Q10–Q11)"],
    skipNote: "🚫 老師明講不用背：Week 6 Slide 47 的 X.509 證書 11 個細項欄位不用死背！（但要知道驗票時會看簽章、重算 Hash、檢查有效期限 Validity Interval！）",
    labType: "w6_gcloud",
    concepts: [
      {
        name: "Digital Signatures",
        hot: true,
        kid: "跟加密相反：簽名的人用自己的【私鑰 SK】蓋章，大家用他的【公鑰 PK】驗章！只要內文被改掉半個字，驗章就會立刻亮紅燈失敗！",
        what: "Sender signs message M with their PRIVATE key (Sig = Sign_SK(h(M))); anyone verifies using sender's PUBLIC key (Verify_PK). Provides Authenticity, Integrity, and Non-repudiation.",
        example: "Exercises 5 Q1: Alice signs a contract with SK_A; Bob verifies with PK_A. If M is modified after signing, its hash changes and verification fails."
      },
      {
        name: "Public Key Infrastructure (PKI)",
        hot: true,
        kid: "網際網路的「戶政事務所系統」！專門核發和管理數位證書，幫你確定這把公開鑰匙真的是銀行本人的，不是詐騙集團假冒的！",
        what: "A trusted framework used to create, manage, distribute, and revoke digital certificates so users can reliably bind a public key to a verified entity identity.",
        example: "Week 6 iRAT: PKI enables browsers to authenticate HTTPS banking websites via CA-signed digital certificates."
      },
      {
        name: "Certification Authority (CA) & Digital Certificates",
        hot: true,
        kid: "CA 就是大家都信任的「超級公證人」，把『你的名字 + 你的公鑰』裝進證書並蓋上 CA 的數位簽章（就像數位介紹信）！",
        what: "A CA is a trusted third party that verifies identities and digitally signs certificates binding an identity to a public key: {Y, PK_Y, Sign_SK_CA(h(Y, PK_Y))}. Recipients verify it using the CA's public key and check validity period.",
        example: "Exercises 5 Q4 & Q7: Global root CAs (VeriSign, SecureNet); Hong Kong Recognized CAs (Hongkong Post CA, Digi-Sign, HKCA)."
      },
      {
        name: "Chain of Trust",
        hot: true,
        kid: "你不認識老師的朋友，但老師幫他寫了推薦信，校長又幫老師背書！從網站一路往上驗證到瀏覽器信任的『大老闆 Root CA』，就是信任鏈！",
        what: "A sequence of certificates linking an end-entity's certificate through one or more intermediate CAs up to a trusted Root CA pre-installed in the user's browser/OS.",
        example: "Exercises 5 Q8: Website cert signed by Intermediate CA A → CA A's cert signed by Trusted Root CA. If Intermediate CA A is compromised, certificates issued by CA A can no longer be trusted."
      },
      {
        name: "Google Cloud 4-Tier Encryption Key Hierarchy",
        hot: true,
        kid: "超級必考！一層鎖一層：① Chunk 被 DEK (AES-256-GCM) 鎖 → ② DEK 被 KEK (在 KMS 裡，不可匯出、有 ACL、定期輪換) 鎖 → ③ KEK 被 KMS Master Key (在 Root KMS) 鎖 → ④ 最外層是只存在 RAM 的 Root KMS Master Key！好處：縮小爆炸半徑、換鑰匙快、好擴充！",
        what: "Data is split into chunks, each encrypted by a unique DEK (AES-256-GCM) stored wrapped beside the chunk. DEKs are wrapped by KEKs inside Google KMS (non-exportable, ACL-protected, audited, auto-rotated). KEKs are wrapped by the KMS Master Key (AES-256 in Root KMS), wrapped by the Root KMS Master Key (AES-256 in a RAM-only P2P distributor). Benefits: limits blast radius (data isolation), simplifies key rotation, improves scalability.",
        example: "Exercises 5 Q3 & Q9: Rotating a KEK only re-wraps small DEKs instead of decrypting/re-encrypting gigabytes of stored chunks."
      },
      {
        name: "Compromised DEK vs. Compromised KEK Response",
        hot: true,
        kid: "鑰匙被偷千萬不能只「換一把新的」就收工——舊資料還是舊鎖鎖著啊！DEK 掉了：換新 DEK ＋ 重新加密受影響的 Chunk！KEK 掉了：立刻停用舊 KEK、生新 KEK、重包所有 DEK（如果 DEK 也外洩了，還要換 DEK＋重加密 Chunk）！",
        what: "If DEK compromised: generate new DEKs, RE-ENCRYPT affected existing data chunks with new DEKs (rotating alone does not protect old data!), and retire compromised DEKs. If KEK compromised: disable compromised KEK, generate replacement KEK, re-wrap all DEKs with new KEK, and if any DEKs were exposed, replace those DEKs and re-encrypt affected chunks.",
        example: "Exercises 5 Q10–Q11 & Week 6 iRAT: A stolen DEK exposes only its chunk; a stolen KEK lets the attacker unwrap DEKs and consequently decrypt customer data."
      }
    ],
    quizzes: [
      {
        q: "小考 1（Exercises 5 Q10 同款）：有一批 DEK 外洩了，管理員已經產生新的 DEK，還必須做哪件關鍵動作才能保護『原本已經存好的舊資料』？",
        opts: [
          "什麼都不用做，換了新鑰匙舊資料就自動安全了",
          "把受影響的舊資料用新 DEK 重新加密（Re-encrypt affected data）並作廢舊 DEK",
          "把 Root KMS 關機重開",
          "只換 KEK 就夠了"
        ],
        ans: 1,
        explain: "太棒了！老師特別強調：Simply replacing or rotating a key does NOT re-encrypt data already encrypted with the old key! 必須 Re-encrypt！"
      },
      {
        q: "小考 2（Week 6 iRAT 同款）：如果某個 Intermediate CA 被駭客攻破，最直接的後果是什麼？",
        opts: [
          "全世界的 Root CA 全部失效",
          "只有由該被攻破的 Intermediate CA 簽發的證書不能再被信任",
          "完全沒有影響",
          "AES 演算法失效"
        ],
        ans: 1,
        explain: "精準！Intermediate CA 被攻破只會讓它所簽發的證書失效，不會害整個 Root CA 或其他無關 CA 全部失效！"
      }
    ]
  },
  {
    id: "w8",
    weekNum: "Week 8",
    shortTitle: "校門警衛、VIP 票與惡作劇紙飛機",
    enTitle: "Authentication, Needham-Schroeder & DoS / SYN Flooding",
    icon: "🛂",
    kidHook: "今天看校門口的兩件大事：① 兩個陌生人怎麼靠「校長室發的 VIP 雙人票」(Needham-Schroeder) 互相確認身分？② 一堆搗蛋機器人狂丟假紙飛機把大門塞爆 (SYN Flood)，警衛要怎麼救場？",
    story: "進城堡前要先報名字（<strong>Identification</strong>），再亮出真憑實據證明沒冒充（<strong>Authentication</strong>）。如果 Alice 和 Bob 從沒見過面、沒有共用鑰匙，就找大家都認識的<strong>校長 S</strong> 發一張加密雙人密鑰 <code>K_AB</code>（加上時間戳 <code>T_S</code> 和期限 <code>L</code> 防壞人拿舊票重用）——這就是超有名的 <strong>Needham-Schroeder</strong>（後來變成企業超常用的 <strong>MIT Kerberos</strong>）！但是門外突然衝來一群機器人（<strong>Botnet / DDoS</strong>），狂遞假的握手紙飛機（<strong>TCP SYN Flood</strong>）害警衛留一堆空位等到天荒地老，真正的學生都進不去！",
    image: "img/w8_w9_network_gate.jpg",
    imageCaption: "看圖秒記：拿金票排隊的乖學生 = <b>Legitimate Clients</b> ｜ 狂丟紙飛機塞爆門口的機器人 = <b>Botnet DDoS / SYN Flood</b> ｜ 門口的警衛狗＋紅磚拱門 = <b>Firewall</b> ｜ 塔頂拿放大鏡的偵探貓頭鷹 = <b>IDS / Auditor</b>！",
    examFocus: ["Identification vs Authentication + 5 Human Factors", "Biometrics & Limitations (Exercises 6 Q7)", "Needham-Schroeder Exact 4 Messages + T_S & L + Kerberos", "Gresty's Consumer vs Producer, TCP SYN Flood, Speak-Up & Countermeasure Trade-offs"],
    skipNote: null,
    labType: "w8_ns",
    concepts: [
      {
        name: "Identification vs. Entity Authentication & 5 Factors",
        hot: true,
        kid: "報名字「我是小明」只是 Identification（誰都能亂報！）；拿出學生證或答對密碼才叫 Authentication！辨認人類有 5 招：知道的 (know)、天生的 (are)、習慣動作 (do)、身上的東西 (have)、在哪裡 (where)！",
        what: "Identification = claiming an identity (needed for access control & auditing). Entity Authentication = verifying the claimed identity is true. 5 human factors: something you know (password/PIN), are (biometrics), do (keystroke dynamics), have (smartcard/phone), where you are (IP/GPS).",
        example: "Exercises 7 Q4: Typing a username = Identification; entering the matching password = Authentication."
      },
      {
        name: "Biometrics — Approaches, Limitations & Solutions",
        hot: true,
        kid: "刷指紋、刷臉、聽聲音、看虹膜都很方便，但其實能被騙！例如戴上特製圖案眼鏡騙過人臉辨識，或用對抗式 AI 雜訊騙模型。解方：多道關卡一起驗（MFA 或 Multimodal Biometrics）！",
        what: "Automated measurement of biological/behavioral traits (fingerprints, voice verification/recognition, iris, facial recognition, keystroke dynamics). Limitations: physical spoofing (e.g., adversarial glasses) & adversarial machine learning perturbations. Solution: Multi-Factor Authentication (MFA) or multimodal biometrics.",
        example: "Exercises 6 Q7: Wearing specially printed glasses to fool face recognition, or adding subtle ML perturbations to cause misclassification."
      },
      {
        name: "Passwords (Low Entropy) & Password Managers",
        hot: false,
        kid: "『123456』太好猜叫做 Low Entropy（隨機度太低）。改進招數：答錯罰站延遲 (Reject delay)、規定長度複雜度、用密碼管家 (Password Manager)——優點是不用記一堆超難密碼，缺點是萬一忘記或外洩那把 Master Password 就糟了！",
        what: "Simple passwords have low entropy (low randomness, tiny search space). Mitigations: reject delay (rate-limiting), complexity rules, password managers (Advantage: no need to memorize many strong passwords; Limitation: must protect/remember a single master password).",
        example: "Exercises 6 Q11 & Exercises 7 Q3."
      },
      {
        name: "Needham-Schroeder Protocol (Exact 4 Messages) & MIT Kerberos",
        hot: true,
        kid: "必背 4 步傳紙條（純對稱加密、不用 PKI！）：① A 問 S「我要找 B」→ ② S 造臨時鑰匙 K_AB，分兩份鎖給 A 和 B（附上時間戳 T_S 和期限 L 防拿舊票重播！）→ ③ A 把 B 的票＋新時間 T_A 傳給 B → ④ B 把 T_A+1 鎖起來回傳證明「我真的是 B 而且這是新鮮對話」！延伸版就是公司常用的 MIT Kerberos！",
        what: "Shared-key (symmetric, NO PKI) trusted third-party protocol where server S generates session key K_AB for A and B: (1) A→S: A, B; (2) S→A: {T_S, L, K_AB, B, {T_S, L, K_AB, A}_K_BS}_K_AS; (3) A→B: ticket + {A, T_A}_K_AB; (4) B→A: {T_A+1}_K_AB. T_S & L limit ticket validity to stop replay attacks. Extended into MIT Kerberos (used in corporate networks / Microsoft Active Directory).",
        example: "Exercises 6 Q1, Q8, Q10 & Tutorial 4 Q10: S encrypts K_AB separately under K_AS and K_BS so neither learns the other's long-term key."
      },
      {
        name: "DoS, DDoS & Gresty's Framework (Consumer vs. Producer Problem)",
        hot: true,
        kid: "破壞「網站打不開 (Availability)」就叫 DoS；抓一堆殭屍電腦 (Botnet) 一起上叫 DDoS！Gresty 分成兩種壞人：Consumer Problem = 躲在路中間搶信擋路 (MITM)；Producer Problem = 狂丟幾百萬張訂單把店員累垮 (Overwhelm)！",
        what: "DoS/DDoS attacks target Availability (DDoS uses a botnet). Gresty's Framework: Consumer Problem = attacker sits logically between client & server (Man-in-the-Middle) disrupting communication. Producer Problem = attacker floods excessive requests to overwhelm server resources.",
        example: "Exercises 6 Q2: Intercepting/dropping traffic via MITM = Consumer problem; TCP SYN flooding or HTTP botnet flood = Producer problem."
      },
      {
        name: "TCP SYN Flooding & Countermeasures (Pros/Cons)",
        hot: true,
        kid: "正常的握手要三句：『你好 (SYN) → 你好請進 (SYN/ACK) → 謝謝 (ACK)』。壞人假裝報假地址狂喊一萬聲『你好 (SYN)』然後跑掉，櫃檯留了一萬個『半開位子 (Half-open)』被塞爆！防禦比較：加大隊伍沒用（照樣被塞爆還浪費記憶體）；縮短等待會害網速慢的好人斷線；Ingress Filtering 擋假 IP；改演算法（不先佔記憶體 / SYN Cookies）最治本！",
        what: "Exploits TCP 3-way handshake: attacker floods spoofed SYN packets; server allocates queue memory & sends SYN/ACKs, leaving half-open connections when ACKs never arrive until queue fills. Countermeasures: Increase queue (ineffective long-term, wastes RAM), Shorten timeout (drops slow legitimate clients), Ingress filtering (hard to spot valid-IP botnets, risks blocking real users), Modify algorithm / stateless SYN-ACK (doesn't allocate queue until ACK).",
        example: "Exercises 6 Q3–Q4 & Exercises 7 Q6: Increasing queue size only tolerates slightly more half-open connections without fixing the vulnerability."
      },
      {
        name: "Speak-Up (Mike Walfish) — Why Counter-Intuitive?",
        hot: true,
        kid: "超反直覺的腦洞防禦法！正常人遇到塞車會叫大家「少發請求」，但 Speak-Up 反而叫『好人一起拼命多發請求』！因為假設壞蛋機器人網速已經開到 100% 極限了，好人一起喊更大聲就能把壞人擠出去！缺點：害整個網路更塞車，而且如果壞人還有剩餘頻寬就無效！",
        what: "DDoS defense asking legitimate clients to send ADDITIONAL traffic to compete for server resources. Counter-intuitive because normal overload defense reduces traffic. Assumes attacker bots are already at max bandwidth so legitimate users crowd them out. Limitations: increases network congestion and fails if attackers have spare bandwidth.",
        example: "Tutorial 4 Q4 & Exercises 6 Q5."
      }
    ],
    quizzes: [
      {
        q: "小考 1（Exercises 6 Q8 同款）：在 Needham-Schroeder 協定中，為什麼車票裡要放 Timestamp (T_S) 和 Lifetime (L)？",
        opts: [
          "為了讓加密檔案變小",
          "為了限制 Session Key 的有效時間窗口，防止壞人拿舊車票發動重播攻擊 (Replay Attack)",
          "為了取代私鑰加密",
          "為了加快 TCP 三次握手"
        ],
        ans: 1,
        explain: "完全答對！T_S 和 L 鎖定了票券有效期限，壞人拿以前偷錄的舊票來重播就會過期被拒！"
      },
      {
        q: "小考 2（Tutorial 4 Q4 同款）：為什麼 Mike Walfish 的 Speak-Up 方法被稱為『反直覺 (Counter-intuitive)』？",
        opts: [
          "因為它把伺服器直接關機",
          "因為伺服器塞爆時正常做法是減少流量，但它卻反過來要求合法用戶『多發送額外流量』去擠掉已滿載的攻擊機器人",
          "因為它完全不加密",
          "因為它只防 Insider 攻擊"
        ],
        ans: 1,
        explain: "超讚！考場看到 Speak-Up 記得答出「反直覺原因＋假設 Bots 已滿載＋兩個缺點（更塞車、壞人有餘力就失效）」！"
      }
    ]
  },
  {
    id: "w9",
    weekNum: "Week 9",
    shortTitle: "五層城門安檢與貓頭鷹監視器",
    enTitle: "Network Firewalls, IDS/IPS & Auditing/Logging",
    icon: "🦉",
    kidHook: "城門警衛怎麼查包裹？有的只看門牌號碼，有的會拆箱檢查裡面的東西！塔頂還有警犬 (IDS/IPS) 和愛寫日記查案的貓頭鷹 (Logging & Auditing)！",
    story: "<strong>防火牆 (Firewall)</strong> 站在學校大門檢查進出包裹，有 5 種功力：從最基本只看寄件地址和門號（<strong>Port Blocks</strong>），到記得誰有先打招呼（<strong>Stateful</strong>）、檢查寄件地址合不合理（<strong>Ingress Filtering</strong>），再到最強的直接拆開信封看內容（<strong>Application-Level Gateway</strong>）＋記錄有人亂敲所有門牌（<strong>Port Scan</strong>）！但壞人還是可能偷溜進來，所以要有事後報警的 <strong>IDS</strong>、當場攔截的 <strong>IPS</strong>，還要配一組「先定規矩 (<strong>Security Policy</strong>) → 抄日記 (<strong>Logger</strong>) → 抓怪現象 (<strong>Analyzer</strong>) → 通知老師並調高警戒 (<strong>Notifier</strong>)」的稽核循環！",
    image: "img/w8_w9_network_gate.jpg",
    imageCaption: "看看城門與塔頂：紅磚拱門警衛 = <b>Firewall</b>（有 5 種過濾招式）｜ 塔頂拿放大鏡的貓頭鷹 = <b>IDS + Auditing System (Logger / Analyzer / Notifier)</b>！",
    examFocus: ["5 Firewall Filtering Mechanisms & Limitations", "IDS vs IPS, False Negative (worse!) vs False Positive, Accuracy vs Precision, Base-Rate Fallacy (concept)", "Logging vs Auditing, Logger/Analyzer/Notifier, Security Policy role"],
    skipNote: "🚫 老師明講不用背：Base-Rate Fallacy 不考數學計算（只要會口頭解釋為什麼誤報很多！）；Windows 5 種 Event Log 不用背細節，只要知道系統會分門別類記錄不同事件！",
    labType: "w9_audit",
    concepts: [
      {
        name: "5 Firewall Filtering Mechanisms & Limitations",
        hot: true,
        kid: "防火牆 5 招：① Port Blocks（只看 IP/門號）② Stateful（記得誰正在通話中）③ Ingress Filtering（抓造假來源 IP）④ Application Gateway（拆箱檢查 HTTP 等應用層內容，最安全！）⑤ Logging（抓亂試每個門鎖的 Port Scan）。缺點：防不了內鬼 (Insiders)，也看不到加密 HTTPS 裡面藏的病毒！",
        what: "(1) Port blocks / stateless packet filter (IP, port, protocol only); (2) Stateful TCP/UDP filter (tracks valid connection state); (3) Ingress filtering (source IP plausibility check); (4) Application-level gateway (inspects above transport layer, e.g., HTTP rules—stronger than packet filter); (5) Logging & auditing (detects port scans). Limitations: misses threats inside allowed protocols (e.g., malware over HTTPS) & weak against insider attacks.",
        example: "Exercises 7 Q2 & Tutorial 4 Q1–Q3: Packet filter allows all port 80 HTTP traffic, whereas an Application Gateway inspects HTTP requests and blocks rule-violating payloads."
      },
      {
        name: "Facebook Outage Case Study (Oct 4, 2021)",
        hot: false,
        kid: "一個誤按指令就把整條骨幹網路拔掉，DNS 自己取消了 BGP 導航路線，害全世界幾小時連不上 Facebook——教訓是絕不能有「單點故障 (Single Point of Failure)」！",
        what: "An accidental internal command disconnected Facebook's backbone, causing DNS servers to withdraw BGP routes so DNS became globally unreachable despite still running. Lesson: avoid single points of failure; ensure redundancy & rapid incident response.",
        example: "Week 9 Slides 22–23: Even 'Log in with Facebook' on third-party sites failed."
      },
      {
        name: "IDS vs. IPS (and Why Both Struggle with DoS Floods)",
        hot: true,
        kid: "IDS 是「監視器＋警報器」（事後發現才叫，Reactive）；IPS 是「保鑣」（當場把壞人擋在門外，Proactive，更有效）！但遇到 DDoS 洪水攻擊兩個都很頭痛，因為壞人寄的每封信長得都像正常人，只是數量太爆炸！",
        what: "IDS (Intrusion Detection System) is REACTIVE: analyzes traffic and alerts after an attack has started. IPS (Intrusion Prevention System) is PROACTIVE: actively blocks/drops malicious traffic inline (more effective). Both struggle against flooding DoS because attack packets look legitimate—only the traffic volume is abnormal.",
        example: "Exercises 6 Q9 & Exercises 7 Q7."
      },
      {
        name: "False Negative vs. False Positive, Accuracy vs. Precision & Base-Rate Fallacy",
        hot: true,
        kid: "False Negative = 真小偷溜進來警犬沒叫（【更嚴重！】）；False Positive = 郵差來了警犬亂叫（狼來了太多大家就把警犬關掉）。Accurate = 絕不漏抓小偷；Precise = 絕不誤吠好人。Base-Rate Fallacy = 因為真小偷超級稀少（例如 1%），就算警犬 90% 準，響起來的警報還是九成都是誤報！",
        what: "False Negative (WORSE!): genuine attack goes undetected (e.g., zero-day ransomware not in signature DB). False Positive: harmless activity flagged as attack (e.g., user mistypes password 5 times). Accurate = detects all real attacks (no FN). Precise = no false alarms (no FP). Base-Rate Fallacy (conceptual): because true attacks are statistically rare, even a high-accuracy IDS produces mostly false alarms.",
        example: "Tutorial 4 Q5 & Week 9 Slides 25–26: Zero-day ransomware missed = False Negative; forgetful user mistyping password = False Positive."
      },
      {
        name: "Logging vs. Auditing & Security Policy Role",
        hot: true,
        kid: "Logging = 每天乖乖「抄日記」（Who 誰、When 何時、What 做什麼）；Auditing = 打開日記「抓壞人查案」！只抄日記不檢查完全沒用！而且動手前必須先訂好【Security Policy】，不然你根本不知道什麼叫「違規」要記下來！",
        what: "Logging = recording system events (Who, When, What; must protect log integrity so ordinary users cannot tamper!). Auditing = analyzing logs to detect policy violations & investigate incidents. A clear Security Policy MUST come first because it defines what is permitted vs. prohibited—without it, you don't know what to log or flag.",
        example: "Exercises 7 Q1, Q8, Q9 & Tutorial 4 Q6–Q8: If ordinary users can edit logs, attackers erase their tracks and investigations become unreliable."
      },
      {
        name: "Audit System 3 Components: Logger, Analyzer, Notifier",
        hot: true,
        kid: "查案鐵三角（還是個會自動升級的迴圈！）：① Logger 抄錄事件 → ② Analyzer 翻日記找可疑模式（例如連續登入失敗又成功＝暴力破解！）→ ③ Notifier 報告管理員，還能回頭叫 Logger 記更詳細！",
        what: "3-part feedback loop: Logger records configured events (text or binary; OS separates types like System, Application, Security, Setup, Forwarded); Analyzer examines single/multi-system logs for suspicious patterns; Notifier alerts analysts and can dynamically reconfigure logger/analyzer rules.",
        example: "Tutorial 4 Q9 & Exercises 7 Q10: Repeated failed logins followed by a successful login indicates brute-force password guessing; Analyzer detects it and Notifier alerts admins."
      }
    ],
    quizzes: [
      {
        q: "小考 1（Tutorial 4 Q5 同款）：駭客用了全新的勒索病毒（特徵庫裡還沒有），結果 IDS 完全沒發現讓它進來了。這叫什麼？哪種錯誤比較嚴重？",
        opts: [
          "False Positive；False Positive 比較嚴重",
          "False Negative；False Negative 比較嚴重（真攻擊漏抓了！）",
          "False Positive；False Negative 比較嚴重",
          "True Negative；完全沒事"
        ],
        ans: 1,
        explain: "100 分！真攻擊沒偵測到叫 False Negative，從資安角度來看比 False Positive（誤報）嚴重得多！"
      },
      {
        q: "小考 2（Exercises 7 Q9 同款）：為什麼設計 Logging / Auditing 系統之前，一定要先有清楚的 Security Policy？",
        opts: [
          "因為沒有 Policy 電腦就開不了機",
          "因為 Security Policy 定義了什麼被允許、什麼被禁止，Auditing 才知道該記錄哪些事件以及什麼算違規！",
          "因為 Policy 可以自動修復 DDoS",
          "因為 Policy 讓檔案變小"
        ],
        ans: 1,
        explain: "太棒了！直接背這句考場金句：A security policy defines what is permitted and prohibited; without it, an audit system has no clear basis for what to log or consider a violation!"
      }
    ]
  },
  {
    id: "w11",
    weekNum: "Week 11",
    shortTitle: "貓頭鷹法官、蜜罐陷阱與隱私大戰",
    enTitle: "Ethics, Honeypots, Responsible Disclosure, Cybercrime & GDPR vs. PDPO",
    icon: "⚖️",
    kidHook: "資安不只要會寫程式，還要講「道德 (Ethics)」跟「法律 (Privacy Laws)」！今天看放蜂蜜抓蟲的道德兩難、發現漏洞的 7 步驟，還有超必考的『歐盟 GDPR vs 香港 PDPO』大對決！",
    story: "戴畢業帽的貓頭鷹法官手拿<strong>道德天平 (Belmont Report 三原則)</strong>：尊重人（要先問同意）、做好事不害人、公平對待。研究人員會放一罐玻璃罩著的<strong>蜜罐 (Honeypot)</strong> 故意引壞蟲來研究，但有個兩難：把洞全堵死最安全卻什麼都研究不到！如果你發現軟體大漏洞，要照<strong>負責任揭露 7 步驟</strong>先偷偷通知廠商修好再公開。最後一定要背熟<strong>歐盟 GDPR</strong>（超嚴格！）跟<strong>香港 PDPO</strong>（比較寬鬆！）在「問責、同意、通報外洩、用戶權利」四個地方的差別！",
    image: "img/w11_w12_ethics_vaults.jpg",
    imageCaption: "看左邊與中間：玻璃罩裡的發光蜂蜜罐＝<b>Honeypot</b>（抓蟲研究但要小心別放毒蟲出去害人！）｜ 畢業帽貓頭鷹手拿天平與鎖頭盾牌＝<b>Belmont Ethics + GDPR / PDPO 隱私保護</b>！",
    examFocus: ["Belmont Report 3 Principles", "Honeypots & Ethics", "Responsible Disclosure 7 Steps", "3 Cybercrime Categories", "Anonymization vs Pseudonymization (GDPR)", "HK ETO & Valid Digital Signature", "EU GDPR vs HK PDPO (4 Priority Dimensions!)"],
    skipNote: "🚫 老師明講不用背：California CCPA 不考！把全部精力放在 EU GDPR vs HK PDPO，特別是老師點名最關鍵的 4 個維度（Accountability、Consent、Breach Notification、Data Subject Rights）！",
    labType: "w11_privacy",
    concepts: [
      {
        name: "Belmont Report (1979) — 3 Ethical Principles",
        hot: true,
        kid: "做研究要守的 3 條良心鐵律：① Respect for Persons（尊重本人、要經過知情同意）② Beneficence（不害人、好處最大傷害最小）③ Distributive Justice（公平挑選研究對象，不能欺負弱勢）！",
        what: "Ethical framework enforced by IRBs for human-subject research: (1) Respect for Persons (treat individuals autonomously; obtain free informed consent), (2) Beneficence (do no harm; maximize benefits / minimize risks), (3) Distributive Justice (equitable selection of research subjects).",
        example: "TBL Week 11 Tasks 4 & 6: Collecting victim personal data without consent violates Respect for Persons; releasing an unpatched exploit or paying ransom (funding criminals) violates Beneficence."
      },
      {
        name: "Honeypots & Ethical Issues",
        hot: true,
        kid: "故意擺在網路上裝弱吸引駭客來咬的「發光蜜罐陷阱」（隔離監控以收集一手攻擊資料）。道德難題：唯一保證 100% 不會波及無辜的方法是把所有網路流量封死，但封死了蜜罐就廢了！",
        what: "An isolated, monitored Internet-connected research testbed deliberately allowed to be infected to gather first-hand attack data. Ethical dilemma: blocking all outbound network traffic is the only provably safe way to execute untrusted malware, yet doing so renders the honeypot ineffective.",
        example: "Week 11 Slide 9: Botlab (NSDI'09) disabled its crawling and network fingerprinting modules due to botnet abuse concerns."
      },
      {
        name: "Responsible Disclosure (7 Steps) & Schneier vs. Ranum",
        hot: true,
        kid: "發現漏洞要不要公開？Schneier 說公開能逼大家變安全；Ranum 說公開只會害大家被駭。折衷辦法就是『負責任揭露 7 步驟』：1 原本就有洞 → 2 發現 → 3 秘密通報廠商 → 4 廠商驗證 → 5 寫補丁測試 → 6 一起公開 → 7 後續追蹤！",
        what: "7 Steps: (1) Latent Flaw (introduced in dev/design), (2) Discovery, (3) Notification (private report + vendor receipt), (4) Validation (vendor reproduces flaw), (5) Resolution (diagnosis, patch development, patch testing), (6) Release (publish flaw + fix), (7) Follow-up (monitor fix quality). Debate: Bruce Schneier argues disclosure reveals true security; Marcus Ranum argues exposing flaws harms rather than helps.",
        example: "TBL Week 11 Task 2: Delaying public disclosure until Resolution prevents attackers from exploiting users before a patch exists."
      },
      {
        name: "3 Categories of Cybercrime",
        hot: true,
        kid: "電腦在犯罪裡演什麼角色？① Computer-Specific = 電腦本身是『受害目標』（如 DDoS、勒索病毒）② Computer-Assisted = 電腦是『作案工具』（如用網路訊息搞龐氏騙局）③ Computer-Incidental = 電腦只是『順便記帳的筆記本』（如毒販把帳本存電腦）！",
        what: "(1) Computer-Specific: computer/network is the TARGET of offense; (2) Computer-Assisted: computer is used as a TOOL to facilitate a crime; (3) Computer-Incidental: computer is neither target nor active tool, only stores incidental records.",
        example: "TBL Week 11 Task 1: DDoS & Ransomware = Computer-Specific; Ponzi scheme using online messaging = Computer-Assisted; illicit dealer storing records on a PC = Computer-Incidental."
      },
      {
        name: "Anonymization vs. Pseudonymization (GDPR Scope!)",
        hot: true,
        kid: "Anonymization = 把所有能認出你的線索徹底抹乾淨，永遠認不出來（隱私最強！【不受 GDPR 管】）；Pseudonymization = 只把真名換成代號 007，但旁邊還有對照表能查回是你（【仍然受 GDPR 管】）！",
        what: "Anonymization removes all direct & indirect personal identifiers permanently—stronger for privacy, and truly anonymized data falls OUTSIDE GDPR scope (though may reduce data utility). Pseudonymization replaces identifiers with codes requiring extra key info to re-identify—STILL falls within GDPR scope (case-by-case).",
        example: "Tutorial 5 Q1: Stripping all identifying columns/combinations from hospital stats = Anonymization; replacing names with Patient_ID_4821 linked via a separate table = Pseudonymization."
      },
      {
        name: "HK Electronic Transactions Ordinance (ETO, 2000) & Valid Digital Signature",
        hot: true,
        kid: "香港法律說『電子紀錄和數位簽章跟紙本簽名一樣有法律效力』！但數位簽章要合法有效必須同時符合 3 件事：① 在證書有效期限內簽的 ② 是香港認可的 CA 發的 ③ 沒被撤銷或暫停！",
        what: "HK ETO (2000) gives electronic records and digital signatures the same legal recognition as paper counterparts and promotes Recognized CAs. A digital signature is legally valid ONLY if: (1) generated within the certificate's validity period, (2) issued by a Recognized CA, and (3) not revoked or suspended.",
        example: "Tutorial 5 Q3: Signing a document with an expired certificate is NOT legally valid under HK ETO even if the key wasn't stolen."
      },
      {
        name: "EU GDPR vs. HK PDPO (★ 4 Priority Exam Dimensions!)",
        hot: true,
        kid: "一句話背死差別：歐盟 GDPR 像『超嚴格班主任』（什麼都強制規定，違規重罰 2000 萬歐元或 4% 營收！）；香港 PDPO 像『溫和輔導老師』（大多只是建議，沒強制通報外洩、沒被遺忘權，但改新用途還是要問同意）！",
        what: "(1) Accountability & Governance: GDPR mandatory (measures, privacy by design, DPIA, DPO); PDPO recommended only. (2) Consent: GDPR mandatory affirmative action upfront + parental consent (<16/13); PDPO NOT required for initial collection, only express voluntary consent for a NEW purpose. (3) Breach Notification: GDPR mandatory to authority + high-risk individuals; PDPO NOT mandatory (recommended only). (4) Data Subject Rights: GDPR grants erasure ('right to be forgotten'), portability, restriction, objection; PDPO only gives access, correction & direct-marketing opt-out.",
        example: "TBL Week 11 Task 6 & Week 11 Speaker Notes: Under GDPR a hospital must report a high-risk breach and delete data on request; under HK PDPO reporting is recommended and there is no right to erasure (only retention limit)."
      }
    ],
    quizzes: [
      {
        q: "小考 1（Tutorial 5 Q1 同款）：把顧客姓名全部換成代碼 User_9921，但公司另外存了一張「代碼↔真名對照表」，這叫什麼？還受 GDPR 管嗎？",
        opts: [
          "Anonymization；不受 GDPR 管",
          "Pseudonymization；仍然可能受 GDPR 管（因為加對照表就能認出本人！）",
          "Anonymization；受 GDPR 管",
          "Sanitization；完全公開"
        ],
        ans: 1,
        explain: "太聰明了！只要加上額外資訊就能還原身分就是 Pseudonymization，隱私保護比 Anonymization 弱，且仍落入 GDPR 規範範圍！"
      },
      {
        q: "小考 2（Week 11 必考對比）：公司發生嚴重資料外洩，在 EU GDPR 與 HK PDPO 下，通知監管機構的規定有何不同？",
        opts: [
          "兩者都強制必須通報",
          "EU GDPR 強制必須通報監管機構（高風險也要通知受害人）；HK PDPO 沒有強制通報規定（只是建議）",
          "HK PDPO 強制通報，EU GDPR 只是建議",
          "兩者都禁止通報"
        ],
        ans: 1,
        explain: "滿分！這正是 Dr. Bruno 點名的 4 大重點之一（Breach Notification）！"
      }
    ]
  },
  {
    id: "w12",
    weekNum: "Week 12",
    shortTitle: "四層升級保險箱與國際質檢章",
    enTitle: "Certification & Evaluation Systems (FIPS 140-2 & Common Criteria)",
    icon: "🏆",
    kidHook: "最後一堂課！一般買家看不懂防火牆和加密機到底安不安全，怎麼辦？請獨立專家來『考試發證書』！重點就兩個：美國加密機四星級認證 (FIPS 140-2) 和 26 國通用質檢章 (Common Criteria)！",
    story: "看右邊那 4 個一階比一階猛的保險箱——這就是 <strong>FIPS 140-2</strong>：<strong>Level 1</strong> 基本木箱（裝合格演算法）；<strong>Level 2</strong> 加「拆過會留痕跡的封條」＋看職位開門 (Role-based)＋EAL2；<strong>Level 3</strong> 加「硬拆不開」＋認人臉身分開門 (Identity-based)＋EAL3；<strong>Level 4</strong> 最猛水晶裝甲，有人敢撬或冰凍電擊就<strong>立刻瞬間自毀清空鑰匙 (Immediate Zeroing)</strong>＋EAL4！至於 <strong>Common Criteria (CC)</strong> 就像 26 國互相承認的質檢標準：<strong>PP</strong> 是「這類產品通用考卷」，<strong>ST</strong> 是「某牌型號的專屬考卷」，各國互相承認到 <strong>EAL4</strong>，超過 EAL4（<strong>EAL5–EAL7</strong>）要動用嚴格數學證明，美國只認 NSA 自己驗的！",
    image: "img/w11_w12_ethics_vaults.jpg",
    imageCaption: "看最右邊的四階升級保險箱：木箱 (<b>Level 1</b>) → 封條鐵箱 (<b>Level 2</b>) → 防拆密碼箱 (<b>Level 3</b>) → 帶金緞帶勾勾的水晶裝甲金庫 (<b>Level 4 + Common Criteria 質檢章</b>)！",
    examFocus: ["FIPS 140-2 4 Cumulative Levels (Tutorial 6 Q4)", "Certificate Producers vs Consumers (Tutorial 6 Q5)", "Protection Profile (PP) vs Security Target (ST)", "EAL1–EAL4 vs EAL5–EAL7 & Meaning of CC Certificate (Tutorial 6 Q1–Q3)"],
    skipNote: "🚫 老師明講不用背：PP 和 ST 裡面的完整章節清單不用死背，只要清楚定義 PP vs ST 的差異並舉出例子就好！",
    labType: "w12_cert",
    concepts: [
      {
        name: "FIPS 140-2 — Four Cumulative Certification Levels",
        hot: true,
        kid: "記住『每一級都包含前面全部要求』！L1 = 合格演算法＋正常硬體；L2 = 加『留痕封條 (Tamper-evident)』＋角色登入 (Role-based)＋EAL2；L3 = 加『主動防拆 (Tamper-resistant)』＋個人身分登入 (Identity-based)＋EAL3；L4 = 加『全罩裝甲＋一撬立刻歸零銷毀鑰匙 (Zeroing)＋防溫度電壓攻擊』＋EAL4！",
        what: "US standard for cryptographic modules protecting sensitive unclassified data (cumulative): Level 1 = ≥1 approved algorithm on production hardware. Level 2 = + tamper-evident seals/locks, role-based auth, EAL2+ OS. Level 3 = + active tamper-resistance, identity-based auth, EAL3 OS under specific PP. Level 4 = + complete protective envelope with immediate key zeroing on physical tamper, environmental attack protection (temp/voltage), EAL4+ OS.",
        example: "Tutorial 6 Q4: Notice the jump from Role-based auth (Level 2) to Identity-based auth (Level 3), and immediate key zeroing + environmental protection at Level 4."
      },
      {
        name: "Common Criteria (CC) — Certificate Producers vs. Consumers",
        hot: true,
        kid: "26 個國家一起玩認證！Producer（生產國）＝有認證實驗室、可以考試並【發證書】給大家認；Consumer（消費國）＝自己不發證書，但【承認並接受】Producer 發的證書！",
        what: "International evaluation standard adopted by 26 countries with mutual recognition up to EAL4. Certificate Producer = country that evaluates products and ISSUES CC certificates recognized by others. Certificate Consumer = country that ACCEPTS/recognizes certificates issued by Producers without issuing its own.",
        example: "Tutorial 6 Q5: A Producer country runs accredited CC evaluation labs; a Consumer country trusts and buys products certified by Producers."
      },
      {
        name: "Protection Profile (PP) vs. Security Target (ST)",
        hot: true,
        kid: "PP = 不分品牌的『產品類別通用清單』（例如：所有防火牆都要會擋壞流量）；ST = 廠商替『某一款特定型號 (TOE)』寫的專屬說明書（例如：Cisco Firepower 2100 專屬 Security Target）！",
        what: "Protection Profile (PP) = implementation-independent, brand-agnostic generic security checklist for a CATEGORY/family of products. Security Target (ST) = product-specific document (usually written by the vendor for one Target of Evaluation / TOE) stating its exact security requirements and how the TOE meets them (may claim PP compliance).",
        example: "Tutorial 6 Q2 & Week 12 Notes: Generic 'Firewall Protection Profile' (PP) vs. 'Cisco Firepower 2100 Security Target' (ST)."
      },
      {
        name: "TOE & TSF (Common Criteria Acronyms)",
        hot: false,
        kid: "TOE = 送去考試的那台產品本尊；TSF = 這台產品裡面真正負責守門的所有軟硬體和韌體！",
        what: "TOE (Target of Evaluation) = the specific system/product submitted for evaluation. TSF (TOE Security Functions) = all hardware, software, and firmware inside the TOE required to enforce its security policy.",
        example: "TOE = Cisco Firepower 2100 firewall; TSF = its filtering firmware, access-control kernel, and security hardware."
      },
      {
        name: "EAL1–EAL4 vs. EAL5–EAL7 & What a CC Certificate Means",
        hot: true,
        kid: "總共 7 個等級 (EAL1~7)！最重要的分界線在 EAL4：① EAL5–EAL7 必須用『嚴格數學形式化方法 (Formal/Semiformal methods)』從頭設計，超貴超嚴；② 26 國互相承認只到 EAL4 為止（在美國只有 NSA 驗 EAL5+，不認外國的）！③ 拿到 CC 證書只是證明『有誠意按流程認真檢驗過』，絕不是『保證永遠不會被駭』！",
        what: "EAL1–EAL4 progress from functionally tested to methodologically designed/tested/reviewed. Above EAL4 (EAL5–EAL7): MUST be designed using formal/semiformal mathematical methods (cannot reverse-engineer model from code, small independent components, extensive docs, costly), AND international mutual recognition stops at EAL4 (US only accepts NSA for EAL5+). A CC Certificate confirms a good-faith proper evaluation of vendor claims—NOT absolute security or zero bugs.",
        example: "Tutorial 6 Q1 & Q3: A commercial firewall gets EAL4 for 26-country recognition; a US agency rejects a foreign EAL6 certificate."
      }
    ],
    quizzes: [
      {
        q: "小考 1（Tutorial 6 Q4 同款）：哪一個 FIPS 140-2 等級開始加入「偵測到物理入侵就立刻把密鑰歸零銷毀 (Immediate Zeroing)」以及環境攻擊防護？",
        opts: ["Level 1", "Level 2", "Level 3", "Level 4"],
        ans: 3,
        explain: "滿分！Level 1 基本演算法 → Level 2 封條＋Role-based → Level 3 防拆＋Identity-based → Level 4 全罩保護＋立刻歸零銷毀鑰匙＋防環境攻擊！"
      },
      {
        q: "小考 2（Tutorial 6 Q1 & Q3 同款）：關於 Common Criteria 的 EAL5–EAL7，下列敘述哪一個正確？",
        opts: [
          "26 個國家全部互相承認到 EAL7",
          "必須使用 Formal/Semiformal 數學方法設計，且國際互認只到 EAL4（美國只接受 NSA 評估 EAL5+）",
          "拿到 CC 證書就保證產品 100% 絕對安全零漏洞",
          "EAL5–EAL7 可以從程式碼事後反推模型"
        ],
        ans: 1,
        explain: "太強了！這兩個關鍵點（Formal methods + 互認止於 EAL4）是 Week 12 必考中的必考！"
      }
    ]
  }
];
