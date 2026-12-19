// CS4394 Final Sprint Playbook — 3 Steps per Week:
// 1) mustRemember: What you MUST recall (think in your head first!)
// 2) compares: Ultra-simple comparisons (with full forms & ==highlights==)
// 3) examLines + qas: Ready-to-write simple exam English sentences + Tutorial/Exam examples

window.PERSONAL_TRAPS = [
  "1. 🧮 計算題一定要按計算機！寫出 SLE =、ARO =、ALE_before =、Safeguard Value = 與 $ 單位，別只寫一串裸數字。",
  "2. 🔄 BLP Dominates 必查兩關：等級 L1 ≥ L2 AND 集合 S1 ⊇ S2！只要缺一個 category（像 {Finance} 缺 {HR}）就是 No, incomparable（拼 in- 不是 im-）！",
  "3. 🧱 Clark-Wilson E4 是 certifier（不是 requester）cannot execute TP！Chinese Wall Write 要同時滿足「能讀這家 ＋ 沒讀過別家未去敏資料」。",
  "4. 🔐 密碼學地雷：Perfect Cipher = zero reduction of the search SPACE（不是 time！）；驗簽章用 PK_A、驗證書用 PK_CA；KEK 外洩先 Disable 舊 KEK → Re-wrap DEKs（不是 re-encrypt DEK）→ DEK 也洩才 Re-encrypt chunks！",
  "5. 🌐 Week 8/9 專用字：SYN Flood 必寫 SYN → SYN/ACK (half-open) → forged IPs (no ACK)（別寫 'saying hi'！）；Speak-Up = 擠掉 already maxed-out bots；Biometrics 弱點 = Physical spoofing & Adversarial ML；DB Log 記 User ID / Timestamp / Activity；多次失敗後成功 = Brute-force（不是 DoS！）。",
  "6. ⚖️ Week 11/12 必背 4 對比：GDPR vs PDPO = Accountability (強制 vs 建議)、Consent (事前 vs 新目的)、Breach Notice (強制 vs 非強制)、Rights (Erasure+Portability vs Access/Correction/Opt-out)；Anonymization = OUTSIDE GDPR；Pseudonymization = WITHIN GDPR；PP = product category、ST = specific product (TOE)。",
  "7. ✍️ 拼字地雷：covert（沒 n！）、matrix、sparse、incomparable、strict、Beneficence、portability、certifier。"
];

window.CRAM_PLAYBOOK = [
  {
    id: "w1",
    week: "Week 1",
    title: "Risk Management & Security Principles",
    icon: "🏰",
    mustRemember: [
      "5 個風險名詞差別：Asset / Vulnerability / Threat / Attack / Countermeasure",
      "Risk Management Lifecycle 的 3 個步驟名稱與順序",
      "Risk 計算公式：SLE、ARO、ALE 與 Safeguard Value（何時值得買？）",
      "4 種 Risk Treatment Strategies 與實際例子配對",
      "4 個 Security Principles 定義 ＋ 各舉 1 個產業例子"
    ],
    compares: [
      {
        title: "⚡ 簡單對比：5 個風險名詞 & 4 個防護策略",
        rows: [
          { k: "Vulnerability vs Threat vs Attack", v: "==Vulnerability== = 系統弱點（weakness）；==Threat== = 可能害資產的危險（不限人，火災/病毒也是）；==Attack== = 威脅真正 ==exploits a vulnerability==" },
          { k: "Asset vs Countermeasure", v: "==Asset== = 要保護的資產（資料/主機）；==Countermeasure== = 保護用的防禦控制（防火牆/加密）" },
          { k: "Risk Lifecycle (3 步)", v: "1) ==Risk Identification==（找威脅弱點）→ 2) ==Risk Assessment==（算損失 ALE）→ 3) ==Risk Treatment==（選策略）" },
          { k: "4 種 Risk Strategies", v: "==Transfer==（買保險）· ==Mitigation==（防火牆/技術修復）· ==Avoidance==（停用高風險服務）· ==Acceptance==（小虧直接認賠）" }
        ]
      },
      {
        title: "⚡ 簡單對比：4 大安全原則 ＋ 產業例子",
        rows: [
          { k: "Confidentiality vs Integrity", v: "==Confidentiality== = 只有授權者能看（==Military==）；==Integrity== = 防止未授權修改（==Banks / Stock Exchanges==）" },
          { k: "Availability vs Non-repudiation", v: "==Availability== = 需要時能正常使用（==Online Shops / Hospitals==）；==Non-repudiation== = 做過不能抵賴（==Digitally Signed Contracts==）" }
        ]
      }
    ],
    examLines: [
      { label: "5 名詞 (定義寫法)", en: "A ==vulnerability== is a system weakness; a ==threat== is a potential danger to an ==asset== (e.g., fire, malware, hacker); an ==attack== occurs when a threat ==exploits a vulnerability==; a ==countermeasure== reduces the risk." },
      { label: "計算公式 (要帶計算機!)", en: "==Single Loss Expectancy (SLE)== = Asset Value × Exposure Factor (EF). ==Annualized Loss Expectancy (ALE)== = SLE × Annualized Rate of Occurrence (ARO). ==Safeguard Value== = ALE_before − ALE_after − Cost (buy if ==> 0==)." },
      { label: "4 原則 (定義＋例子)", en: "==Confidentiality== stops unauthorized reading (Military); ==Integrity== stops unauthorized modification (Banks); ==Availability== ensures timely access (Online shops); ==Non-repudiation== prevents denying an action (Signed contracts)." }
    ],
    skip: "Ford Pinto 細節數字（$200k/人命、37/40次等）、新聞統計數字（每天 2,200 次攻擊等）。",
    qas: [
      {
        weak: true,
        q: "Example 1 (概念題): Explain the difference between Vulnerability, Threat, and Attack.",
        ans: "• Vulnerability: a weakness in the system.\n• Threat: a danger that may harm an asset (e.g., fire, malware, hacker).\n• Attack: when a threat exploits a vulnerability.",
        note: "🚨 弱項提醒：Threat 不只是「人」，火災/病毒也是；Attack 必寫 exploits a vulnerability！"
      },
      {
        weak: false,
        q: "Example 2 (Tut 1 Q1 & Q2 同款): Office = $500,000, fire destroys 50% once every 5 years. A $20,000/yr control drops ALE to $10,000. Should we buy it?",
        ans: "• SLE = $500,000 × 0.5 = $250,000; ARO = 1/5 = 0.2\n• ALE_before = $250,000 × 0.2 = $50,000\n• Safeguard Value = $50,000 − $10,000 − $20,000 = +$20,000 (> 0)\n• Yes, buy it because the Safeguard Value is positive.",
        note: "🚨 弱項提醒：加減法一定要按計算機！答案記得寫 SLE/ARO/ALE 標籤與 $ 單位！"
      },
      {
        weak: true,
        q: "Example 3 (Study Guide 必考): Define Integrity and Non-repudiation, and give 1 industry example each.",
        ans: "• Integrity: prevents unauthorized modification of data (e.g., Banks / Stock Exchanges).\n• Non-repudiation: prevents users from denying their actions (e.g., Digitally signed contracts).",
        note: "🚨 弱項提醒：不要寫 no permission people，改寫 unauthorized entities，而且一定要給 1 個產業例子！"
      }
    ]
  },
  {
    id: "w2",
    week: "Week 2",
    title: "Security Policies, Dominates & BLP Model",
    icon: "🕵️",
    mustRemember: [
      "Metapolicy vs. Policy 差別（套用在 BLP 上各指什麼）",
      "Subject 與 Object 安全標籤各自叫什麼名稱，裡面有哪 2 部分",
      "Dominates (≥) 成立的兩個必要條件，與何時叫 Incomparable",
      "Bell-LaPadula (BLP) 保護什麼、Simple Security & *-Property、怎麼填 ACM 表",
      "Strong Tranquility vs. Weak Tranquility 差別",
      "MAC vs. DAC 全稱、核心差別，與 BLP 屬於哪種"
    ],
    compares: [
      {
        title: "⚡ 簡單對比：標籤、Metapolicy、Tranquility & MAC/DAC",
        rows: [
          { k: "Clearance vs Sensitivity Label", v: "人/程式 Subject = ==Clearance==；檔案 Object = ==Sensitivity Label (Classification)==；各含 ==Security Level== ＋ ==Need-to-know Categories==" },
          { k: "Metapolicy vs Policy", v: "==Metapolicy== = ==what & why==（目標，例：BLP 只準資料往上流）；==Policy== = ==how==（具體規則，如 No Read Up / No Write Down）" },
          { k: "Dominates vs Incomparable", v: "(L1, S1) ≥ (L2, S2) iff ==L1 ≥ L2 AND S1 ⊇ S2==（缺一都不算贏 → ==incomparable== → N/A）" },
          { k: "BLP (保護 Confidentiality ⬆️)", v: "==Simple Security Property== = ==No Read Up== (S ≥ O)；==*-Property== = ==No Write Down== (O ≥ S)；同級 = ==RW==" },
          { k: "Strong vs Weak Tranquility", v: "==Strong== = 標籤永遠不能改；==Weak== = 可改但前提是 ==no information leaks==" },
          { k: "Mandatory Access Control (MAC) vs Discretionary Access Control (DAC)", v: "==Mandatory Access Control (MAC)==（如 BLP）= 系統硬規定，用戶不能改；==Discretionary Access Control (DAC)==（如 OS 檔案權限）= 檔案擁有者可自訂分享" }
        ]
      }
    ],
    examLines: [
      { label: "Labels & Dominates", en: "Subjects have ==clearances== and objects have ==sensitivity labels== (level + need-to-know categories). `(L1, S1)` ==dominates== `(L2, S2)` iff ==L1 ≥ L2 and S1 ⊇ S2==; otherwise they may be ==incomparable==." },
      { label: "Bell-LaPadula (BLP)", en: "==Bell-LaPadula (BLP)== enforces Confidentiality: ==Simple Security Property (no read up)== requires S ≥ O to read; ==*-Property (no write down)== requires O ≥ S to write. Incomparable = ==N/A==; equal = ==RW==." },
      { label: "Tranquility & MAC/DAC", en: "==Strong Tranquility== forbids label changes during execution; ==Weak Tranquility== allows changes only if ==no policy/secrecy is violated==. BLP uses ==Mandatory Access Control (MAC)== (enforced by system), unlike ==Discretionary Access Control (DAC)== (user-controlled)." }
    ],
    skip: "Anne & Bill 抄作業故事、Eisenhower 1943 辦公室故事細節、年份 1973–75。",
    qas: [
      {
        weak: true,
        q: "Example 1 (Tut 1 Q4 同款): Can Subject (Secret, {Finance}) read Object (Confidential, {Finance, HR}) under BLP?",
        ans: "• No (Denied).\n• Although Secret ≥ Confidential, {Finance} does NOT contain {HR}, so the labels are incomparable.\n• Simple Security Property (no read up) denies the read.",
        note: "🚨 弱項提醒：一定要同時檢查 Level AND Categories 集合！少一個類別就是 incomparable！"
      },
      {
        weak: true,
        q: "Example 2 (Tut 1 Q5 同款): Admin wipes all data on a Top Secret drive, then lowers its label to Unclassified. Allowed?",
        ans: "• Under Strong Tranquility: No (labels can never change during operation).\n• Under Weak Tranquility: Yes (all data is erased, so no information leaks).",
        note: "🚨 弱項提醒：看清題目問 allowed（允許嗎）還是 violate（違反嗎），別寫反 Yes/No！"
      },
      {
        weak: true,
        q: "Example 3 (Tut 1 Q6 & Q8 同款): What is BLP's metapolicy and policy? What if Secret writes to Confidential?",
        ans: "• BLP Metapolicy: information only flows upward (Confidentiality).\n• BLP Policy: no read up (Simple Security) and no write down (*-Property).\n• Action: Deny the write, because it violates the *-Property (no write down).",
        note: "🚨 弱項提醒：先寫 Deny the operation，再寫違反 *-Property！"
      }
    ]
  },
  {
    id: "w3",
    week: "Week 3",
    title: "BLP Lattice, Covert Channels & Non-Interference",
    icon: "🤫",
    mustRemember: [
      "BLP Lattice 箭頭方向代表什麼、哪兩種線不能畫",
      "Covert Storage Channel vs. Covert Timing Channel 差別與例子",
      "Kemmerer Shared Resource Matrix (SRM) 怎麼抓通道 ＋ 3 種緩解方法 ＋ 為什麼難全消",
      "Non-Interference (NI) 定義 ＋ 它補齊了 BLP 哪個不足"
    ],
    compares: [
      {
        title: "⚡ 簡單對比：Lattice、Covert Channels & NI",
        rows: [
          { k: "BLP Lattice", v: "箭頭 `L1 → L2` = ==L2 dominates L1==（資料可往上流）；==不畫== incomparable 的線，也==不畫==傳遞捷徑線 (transitive shortcuts)" },
          { k: "Covert Storage vs Timing Channel", v: "==Storage Channel== = 改共用物件狀態（如建/刪檔案、改檔案大小）；==Timing Channel== = 改回應/CPU 時間（靠時鐘量測，不改存檔值）" },
          { k: "SRM & 3 種對策", v: "同一列出現 ==R 和 M== = 可能有 covert channel。對策：1) ==Deterministic fixed-timeslot scheduling==（消除）；2) ==Add timing noise==（加延遲）；3) ==Monitor==（監控）" },
          { k: "BLP vs Non-Interference (NI)", v: "BLP ==不管 covert channels==；==Non-Interference (NI)== 要求 H 的任何操作對 L ==完全無可觀測影響==，連 covert channels 一起擋" }
        ]
      }
    ],
    examLines: [
      { label: "Covert Channels (拼字 covert 無 n!)", en: "A ==covert storage channel== signals via shared resource attributes (e.g., file existence), whereas a ==covert timing channel== modulates ==response time / CPU duration== using a clock without modifying stored values." },
      { label: "為啥無法全部消除？", en: "Mitigate by ==adding random timing delays== or ==deterministic fixed-timeslot scheduling==. Large systems cannot eliminate all covert channels because they rely on shared OS/hardware resources (too costly)." },
      { label: "Non-Interference (NI)", en: "==Non-Interference (NI)== guarantees that high-level actions have ==zero effects observable by low-level users==, addressing ==covert channels== that BLP ignores." }
    ],
    skip: "偽代碼 READ/CREATE、磁碟柱面 140/160、Meltdown/Foreshadow 細節、6 種子分類。",
    qas: [
      {
        weak: true,
        q: "Example 1 (Ex 2 Q1 & Q3 同款): Process H creates/deletes a shared file to signal bits to L. Which channel is this, and how is it different from a timing channel?",
        ans: "• Covert storage channel (H modifies a shared resource attribute: file existence).\n• Difference: Storage channels modify resource attributes; timing channels change response time without altering stored data.",
        note: "🚨 弱項提醒：covert 沒有 n！"
      },
      {
        weak: false,
        q: "Example 2 (Ex 2 Q2 & Q4 同款): Give 2 ways to counter a CPU timing channel, and why can't we eliminate all covert channels?",
        ans: "• Countermeasures: 1) Add random timing delays (noise); 2) Use deterministic fixed-timeslot scheduling.\n• Why hard: Covert channels exploit built-in shared system resources (like CPU scheduling), so fixing every one is too expensive.",
        note: ""
      },
      {
        weak: true,
        q: "Example 3 (Ex 2 Q5 同款): Why is Non-Interference (NI) stronger than BLP?",
        ans: "• BLP does not cover covert channels.\n• NI prevents covert channels by ensuring high-level actions produce zero effects observable by low-level users.",
        note: "🚨 弱項提醒：必寫 covert channels 和 zero effects observable by low-level users！"
      }
    ]
  },
  {
    id: "w4",
    week: "Week 4",
    title: "Biba, Lipner, Clark-Wilson, Chinese Wall & ACM",
    icon: "🎂",
    mustRemember: [
      "Biba 保護什麼、3 個政策（Ring / LWM / Strict）信任順序與 Strict 填表規則",
      "Lipner 怎麼合併 BLP 與 Biba Strict",
      "Clark-Wilson：4 Concerns、UDI/TP/CDI/IVP 全稱與流程、C vs E 規則目的、C4 & E4",
      "Chinese Wall：商業目的、3 個層級、Read 規則、Write 規則、Sanitization",
      "不直接存整張 ACM 的原因 ＋ 3 種替代儲存方式"
    ],
    compares: [
      {
        title: "⚡ 簡單對比：Biba 三兄弟 vs. Lipner vs. BLP",
        rows: [
          { k: "Biba (保護 Integrity ⬇️)", v: "信任順序：==Ring==（可亂讀）> ==Low-Water Mark (LWM)==（往下讀但自己降級到 min）> ==Strict==（==Simple Integrity Property: No Read Down==）。三者皆遵守 ==Integrity *-Property: No Write Up==" },
          { k: "Lipner = BLP ∩ Biba Strict", v: "把 BLP（保密 R/W）與 Biba Strict（完整 R/W）分開算，最後取==交集 (intersection)==（兩個都說可以才行）" }
        ]
      },
      {
        title: "⚡ 簡單對比：Clark-Wilson、Chinese Wall & ACM",
        rows: [
          { k: "Clark-Wilson 元件", v: "外部髒資料 ==Unconstrained Data Item (UDI)== → 經 ==Transformation Procedure (TP)== 驗證清洗 → 變成系統保護資料 ==Constrained Data Item (CDI)==（由 ==Integrity Verification Procedure, IVP== 定期檢查）" },
          { k: "Certification (C) vs Enforcement (E)", v: "==C1–C5== = 應用層/交易正確性檢查（人審）；==E1–E4== = 作業系統自動強制規則。==C4== = TP 寫入 append-only log CDI；==E4== = ==certifier 不能執行 TP==（防舞弊）" },
          { k: "Chinese Wall Read vs Write", v: "3 層：Objects → Company Dataset CD(o) → COI Class。==Read==：只能讀同公司或沒碰過的 COI；==Write==：要能讀該公司 **AND** ==沒讀過任何別家未去敏 (unsanitized) 資料==；==Sanitization== = 拔掉公司識別後公開" },
          { k: "3 種 ACM 存法", v: "全矩陣太 ==sparse== 浪費空間 → 1) ==Access Control List (ACL)==（放 Object 上）· 2) ==Capabilities==（放 Subject 手上）· 3) ==On-the-fly==（用規則動態算）" }
        ]
      }
    ],
    examLines: [
      { label: "Biba Strict & Lipner", en: "Biba protects Integrity: ==Simple Integrity Property (no read down)== and ==Integrity *-Property (no write up)==. ==Lipner== combines BLP (Confidentiality) and Biba Strict (Integrity) by taking their ==intersection==." },
      { label: "Clark-Wilson (記得寫 certifier!)", en: "4 concerns: ==Authentication, Auditing, Well-formed transactions, Separation of duty==. An ==Unconstrained Data Item (UDI)== is validated by a certified ==Transformation Procedure (TP)== into a ==Constrained Data Item (CDI)==. ==C4== logs to an append-only CDI; ==E4== ensures the ==certifier cannot execute== the TP (prevents fraud)." },
      { label: "Chinese Wall & ACM", en: "Chinese Wall stops ==conflicts of interest (COI)==. Write requires read access AND ==no prior read of unsanitized data== from any other company; ==sanitization== removes company IDs. A full ==Access Control Matrix (ACM)== is ==sparse==, so use ==Access Control Lists (ACLs)==, ==Capabilities==, or ==On-the-fly== evaluation." }
    ],
    skip: "Lipner 原論文 5×7 表格、C1–E4 全部逐條背、RBAC (Role mining) 與 CISS 醫療系統。",
    qas: [
      {
        weak: true,
        q: "Example 1 (Ex 3 Q1, Q6, Q8, Q9 同款): How does Clark-Wilson handle an external CSV, and what do C4 and E4 require?",
        ans: "• External CSV is an Unconstrained Data Item (UDI); a certified Transformation Procedure (TP) validates it into a Constrained Data Item (CDI).\n• C4: TPs must record every action in an append-only audit log (CDI).\n• E4: Only the certifier can edit a TP's authorized user list, and the certifier cannot execute that TP (Separation of Duty).",
        note: "🚨 弱項提醒：E4 必寫 certifier cannot execute（千萬別寫成 requester！）！"
      },
      {
        weak: true,
        q: "Example 2 (Tut 3 Q4 & Ex 3 Q5 同款): Consultant read Airline A and Hospital X. Can she read Airline B? Can she write to Airline A?",
        ans: "• Read Airline B? No, same COI class as Airline A (unless sanitized).\n• Write to Airline A? No! Writing requires being allowed to read it AND not having read unsanitized data from any other company (Hospital X).",
        note: "🚨 弱項提醒：Chinese Wall 寫入要同時滿足「能讀這家 ＋ 沒讀過別家未去敏資料」！"
      },
      {
        weak: false,
        q: "Example 3 (Ex 3 Q10 同款): Why not store an explicit Access Control Matrix (ACM), and name the 3 alternatives.",
        ans: "• Why not: The Access Control Matrix (ACM) is sparse and too expensive to store.\n• 3 alternatives: Access Control List / ACL (object-centric), Capabilities (subject-centric), and On-the-fly (dynamic rules).",
        note: ""
      }
    ]
  },
  {
    id: "w5",
    week: "Week 5",
    title: "ORCON, TCB & Cryptography Foundations",
    icon: "🔐",
    mustRemember: [
      "ORCON、TCB 全稱與意義（DRM 與 Reference Monitor 扮演什麼角色）",
      "Perfect Cipher 的精確定義，以及為什麼 One-Time Pad (OTP) 符合它",
      "Symmetric vs. Asymmetric 各自用幾把鑰匙、n 人鑰匙數量、優缺點與 Key Distribution 問題",
      "Hash、MAC、AE 全稱、各自要鑰匙嗎、各自保護哪些原則、Hash 的 3 個特性"
    ],
    compares: [
      {
        title: "⚡ 簡單對比：對稱 vs 非對稱、Hash vs MAC vs AE",
        rows: [
          { k: "ORCON & TCB", v: "==Originator Controlled (ORCON)== = 檔案放出後原創者還能控管轉傳（靠 Digital Rights Management / DRM）；==Trusted Computing Base (TCB)== = 執行規則的軟硬體（越==小==越好驗證）；==Reference Monitor== 攔截所有存取" },
          { k: "Symmetric vs Asymmetric", v: "==Symmetric== = 同一把 secret key，==非常快==，需事前交換密鑰（n 人點對點 ==n(n-1)/2== 把）；==Asymmetric== = 公私鑰（==2n== 把），較慢但 ==solves the key distribution problem==" },
          { k: "Hash (NO key!)", v: "唯一==不用鑰匙== → 保 ==Integrity==。3 特性：==Pre-image resistance==、==Weak collision resistance==、==Strong collision resistance==" },
          { k: "MAC vs AE (皆要鑰匙)", v: "==Message Authentication Code (MAC)== = 共用鑰匙標籤 → ==Authentication + Integrity==；==Authenticated Encryption (AE)==（如 AES-GCM）→ ==Confidentiality + Integrity==" }
        ]
      }
    ],
    examLines: [
      { label: "Perfect Cipher & OTP (寫 SPACE!)", en: "A ==perfect cipher== gives ==zero reduction of the search space== even knowing the ciphertext and algorithm. ==One-Time Pad (OTP)== XORs plaintext with a ==truly random, equal-length key used once==, leaving all plaintexts equally likely." },
      { label: "Symmetric vs Asymmetric", en: "==Symmetric encryption== is ==fast== (requires prior key exchange, n(n-1)/2 P2P keys). ==Asymmetric encryption== uses ==Public Key (PK)== to encrypt and ==Private Key (SK)== to decrypt (2n keys), ==solving the key distribution problem==." },
      { label: "Hash / MAC / AE", en: "==Hash== requires ==NO key== (provides ==Integrity==). Encryption, ==Message Authentication Code (MAC)== (Auth + Integrity), and ==Authenticated Encryption (AE)== (Confidentiality + Integrity) all require keys." }
    ],
    skip: "Cryptanalysis 攻擊分類、Protection Ring 0–3 細節、DRM 6 要素細名、AES 歷史與 KDF 公式。",
    qas: [
      {
        weak: true,
        q: "Example 1 (Study Guide): What is a perfect cipher, and why is OTP one?",
        ans: "• Perfect cipher: gives zero reduction of the search space even when knowing the ciphertext and algorithm.\n• OTP: XORs plaintext with a truly random, equal-length key used only once—every plaintext stays equally likely.",
        note: "🚨 弱項提醒：千萬別寫 search time！一定要寫 zero reduction of the search SPACE！"
      },
      {
        weak: true,
        q: "Example 2 (Ex 4 Q4 & Q6 同款): Main advantage of asymmetric encryption, and how do Alice and Bob send confidential messages?",
        ans: "• Advantage: solves the key distribution problem (no prior secret key exchange needed).\n• Alice → Bob: encrypt with Bob's public key (PK_B); Bob decrypts with SK_B.\n• Bob → Alice: encrypt with Alice's public key (PK_A); Alice decrypts with SK_A.",
        note: "🚨 弱項提醒：保密鎖是用「收件人」的 PK！"
      },
      {
        weak: true,
        q: "Example 3 (Ex 4 Q7, Q9, Q10 同款): Which functions require a key? Name the 3 hash properties, and contrast MAC vs AE.",
        ans: "• Key needed: Encryption, Message Authentication Code (MAC), Digital Signature require keys; Hash requires NO key.\n• Hash properties: Pre-image resistance, Weak collision resistance, Strong collision resistance (Integrity).\n• MAC = Authentication + Integrity; AE = Confidentiality + Integrity.",
        note: "🚨 弱項提醒：Hash 的三個特性名稱務必記熟！"
      }
    ]
  },
  {
    id: "w6",
    week: "Week 6",
    title: "Digital Signatures, PKI & Google Cloud Key Hierarchy",
    icon: "🪆",
    mustRemember: [
      "Digital Signatures：誰的鑰匙簽／誰的鑰匙驗、搭配 Hash 的原因、保哪 3 原則（缺哪 1 個）",
      "PKI 目的、Certificate 綁定什麼、CA 全稱與角色、驗證一張證書要用哪把公鑰",
      "Chain of Trust 意義，以及鏈中某 CA (如 A→B→C→X 的 C) 被攻破的後果",
      "Google Cloud 4 層金鑰階層（誰加密誰）＋ 為什麼要分層＆每個 Chunk 獨立 DEK",
      "DEK、KEK、KMS Master Key 被外洩時的正確應變步驟（動詞別反！）"
    ],
    compares: [
      {
        title: "⚡ 簡單對比：驗簽章 vs 驗證書 · DEK vs KEK 動作別寫反！",
        rows: [
          { k: "驗簽章 vs 驗證書", v: "驗 Alice 簽章用 ==Alice 的 PK_A==（看誰簽）；驗 Alice 證書用 ==CA 的 PK_CA==（看誰發）；==Digital Signature== 保 Auth + Integrity + Non-repudiation（==不保密==）" },
          { k: "PKI & Chain of Trust", v: "==Certificate== 綁定 ==Identity + Public Key==；==Chain of Trust== 層層向上連回 ==Root CA==；若 `C` 被駭 → ==C 和 X 全部失效不可信==" },
          { k: "Google Cloud 4 層", v: "Data Chunks ← ==Data Encryption Key (DEK)== (AES-256-GCM) ← ==Key Encryption Key (KEK)== ← ==KMS Master Key== ← ==Root KMS Master Key==" },
          { k: "DEK vs KEK 外洩怎麼救", v: "DEK 保護 Data（用 ==re-encrypt== chunks）；KEK 包住 DEK（用 ==re-wrap== DEKs）。分 chunk 用不同 DEK = ==data isolation (minimize blast radius)== ＋ ==easy rotation==" }
        ]
      }
    ],
    examLines: [
      { label: "簽章 & 證書 (必記兩把 PK!)", en: "Alice signs with ==SK_A==; Bob verifies Alice's signature using ==PK_A== (provides Authenticity, Integrity, Non-repudiation). A ==Certificate Authority (CA)== binds identity to PK; Bob verifies a certificate using ==PK_CA==." },
      { label: "Chain of Trust", en: "A ==Chain of Trust== links certificates up to a trusted ==Root CA==. If intermediate CA `C` in `A→B→C→X` is compromised, certificates for ==both C and X can no longer be trusted==." },
      { label: "KEK / DEK Recovery (動詞看準!)", en: "If a ==KEK== is compromised: 1) ==Disable== old KEK and make a new KEK; 2) ==Re-wrap all DEKs== with the new KEK; 3) If any DEKs were exposed, create new DEKs and ==re-encrypt affected data chunks==." }
    ],
    skip: "X.509 證書 11 個欄位清單、90 天/20 版本/<20 位員工/gossiping 細節。",
    qas: [
      {
        weak: true,
        q: "Example 1 (Ex 5 Q1 & Q4 & TBL 同款): How does Bob verify (a) Alice's signature (if M changes?), (b) Alice's certificate, and (c) if C in A→B→C→X is compromised?",
        ans: "• (a) Signature: Verify with Alice's PK_A. If M changes, its hash changes and verification fails.\n• (b) Certificate: Verify with the CA's public key (PK_CA).\n• (c) Chain A→B→C→X: Both C and X can no longer be trusted.",
        note: "🚨 弱項提醒：驗簽章 PK_A、驗證書 PK_CA，三個都要答完整！"
      },
      {
        weak: true,
        q: "Example 2 (Ex 5 Q10 & Q11 同款): Admin response if (a) DEKs are compromised, or (b) a KEK is compromised?",
        ans: "• (a) DEK compromised: generate new DEKs, re-encrypt affected chunks, and retire old DEKs.\n• (b) KEK compromised: 1) Disable old KEK and create a new KEK; 2) Re-wrap all DEKs with the new KEK; 3) If DEKs were also exposed, replace them and re-encrypt affected chunks.",
        note: "🚨 弱項提醒：KEK 包 DEK 是 re-wrap DEKs；DEK 鎖資料才是 re-encrypt chunks！"
      }
    ]
  },
  {
    id: "w8",
    week: "Week 8",
    title: "Authentication, Needham-Schroeder & DoS / SYN Flood",
    icon: "🛂",
    mustRemember: [
      "Identification vs. Entity Authentication 差別 ＋ 5 Human Factors",
      "Weak passwords 特性 ＋ Password Manager 優缺點 ＋ Biometrics 的 2 個弱點",
      "Needham-Schroeder 完整 4 條訊息、為何分開加密、T_S & L 用途、Reflection/Nonces 與 MIT Kerberos",
      "DoS/DDoS 與 Gresty 的 Consumer Problem vs. Producer Problem",
      "TCP 3-Way Handshake 與 SYN Flood 機制 ＋ 4 種對策的優缺點",
      "Speak-Up 運作原理、頻寬假設、為何 Counter-intuitive 及限制"
    ],
    compares: [
      {
        title: "⚡ 簡單對比：身分認證、Needham-Schroeder & Gresty",
        rows: [
          { k: "Identification vs Authentication", v: "==Identification== = 聲稱身分（username）；==Authentication== = 證明身分（password / Multi-Factor Authentication, MFA）。5 Factors: ==know, have, are, do, where==" },
          { k: "Passwords & Biometrics", v: "Weak passwords = ==low entropy==；Password Manager 優點 = 不用背多組強密碼 / 缺點 = 要顧好 ==1 master password==；Biometrics 弱點 = ==Physical spoofing== & ==Adversarial ML==" },
          { k: "Gresty: Consumer vs Producer", v: "==Consumer== = 攔在中間搞破壞（==MITM== 攔截掉包）；==Producer== = 狂灌大量請求壓垮伺服器（如 ==SYN Flood / HTTP botnet flood==）" }
        ]
      },
      {
        title: "⚡ 簡單對比：SYN Flood 4 招防禦優缺點 ＋ Speak-Up",
        rows: [
          { k: "1) Increase queue size", v: "❌ 長期無效：攻擊者只要送更多 SYN 照樣塞爆，還==浪費伺服器 RAM==" },
          { k: "2) Shorten timeout", v: "⚠️ 雙面刃：會不小心踢掉網路比較慢的合法用戶（==drops slow legitimate clients==）" },
          { k: "3) Ingress filtering", v: "⚠️ 有限制：能擋偽造假 IP，但對用==真實 IP 的 Botnet== 難區分，過嚴會誤擋正常用戶" },
          { k: "4) Stateless SYN-ACK", v: "✅ 較治本：不先佔 queue 空間，直接回 `SYN-ACK`，等收到 `ACK` 才重建連線（仍有實作限制）" },
          { k: "Speak-Up (Mike Walfish)", v: "假設 bots 頻寬已 ==maxed out== → 叫合法用戶發==更多流量去擠掉 (crowd out)== 攻擊者（反直覺因為平常塞爆要減流量）" }
        ]
      }
    ],
    examLines: [
      { label: "Needham-Schroeder (4 步背死!)", en: "1) ==A→S: A, B== · 2) ==S→A: {T_S, L, K_AB, B, {T_S, L, K_AB, A}_K_BS}_K_AS== · 3) ==A→B: {T_S, L, K_AB, A}_K_BS, {A, T_A}_K_AB== · 4) ==B→A: {T_A+1}_K_AB==. `T_S & L` stop ==replay attacks==; ==Nonces== stop ==reflection attacks==; extended into ==MIT Kerberos== (Active Directory)." },
      { label: "TCP SYN Flood (勿寫 saying hi!)", en: "In TCP 3-way handshake, client sends ==SYN== → server allocates queue space and replies ==SYN/ACK== (leaving it ==half-open== until ==ACK==). Attacker sends spoofed ==SYN==s without sending ==ACK==, exhausting the server's queue." },
      { label: "Biometrics & Speak-Up", en: "Biometrics vulnerabilities: ==Physical spoofing== (special glasses) and ==Adversarial machine learning==. ==Speak-Up== is counter-intuitive because during overload we normally reduce traffic, whereas Speak-Up tells legitimate clients to send ==more traffic== to crowd out ==maxed-out bots==." }
    ],
    skip: "RockYou/PIN 統計數字、Kerberos 語法 user@REALM、queue 預設 8 條等數字。",
    qas: [
      {
        weak: true,
        q: "Example 1 (Ex 6 Q7 & Q11 同款): Name 2 ways biometric systems can be compromised, and 1 property of weak passwords.",
        ans: "• Biometrics: 1) Physical spoofing (e.g., special glasses fooling face recognition); 2) Adversarial machine learning (tiny input perturbations causing misclassification).\n• Weak passwords: Low entropy (low randomness).",
        note: "🚨 弱項提醒：問弱點不要答 voice / fingerprint！必寫 Physical spoofing 和 Adversarial ML！"
      },
      {
        weak: true,
        q: "Example 2 (Ex 6 Q8, Q10 & Tut 4 Q10 同款): Write Needham-Schroeder's 4 messages, why S encrypts separately, role of T_S & L, and link to Kerberos.",
        ans: "• 1) A→S: A, B\n• 2) S→A: {T_S, L, K_AB, B, {T_S, L, K_AB, A}_K_BS}_K_AS\n• 3) A→B: {T_S, L, K_AB, A}_K_BS, {A, T_A}_K_AB\n• 4) B→A: {T_A + 1}_K_AB\n• Separate encryption: A and B only share K_AS and K_BS with S and must not see each other's long-term key.\n• T_S & L: limit ticket validity to stop replay attacks. MIT Kerberos extends this for corporate networks (Active Directory).",
        note: "🚨 弱項提醒：第 3 步車票裡寫 A 的名字；要寫得出「分開加密」跟 Kerberos！"
      },
      {
        weak: true,
        q: "Example 3 (Ex 6 Q3, Q4, Q5 & Tut 4 Q4 同款): Explain SYN Flooding, why increasing queue fails, and why Speak-Up is counter-intuitive.",
        ans: "• SYN Flood: Client sends SYN → server allocates queue space and replies SYN/ACK (half-open) → attacker uses forged source IPs so ACK never arrives, filling the queue.\n• Larger queue: Attackers just send more SYNs to fill it too, wasting server memory.\n• Speak-Up: Asks good clients to send more traffic to crowd out already maxed-out bots (counter-intuitive because normal overload defense reduces traffic).",
        note: "🚨 弱項提醒：千萬別寫 saying hi！必寫 SYN、SYN/ACK、half-open、forged IPs！"
      }
    ]
  },
  {
    id: "w9",
    week: "Week 9",
    title: "Firewalls, IDS/IPS & Auditing/Logging",
    icon: "🦉",
    mustRemember: [
      "Firewall 5 種過濾／監控方式（比較 Packet vs. Stateful vs. App Gateway）、Port Scan 與 2 個限制",
      "Intrusion Detection System (IDS) vs. Intrusion Prevention System (IPS) 差別，為何兩者都難擋 DoS",
      "False Positive vs. False Negative（定義、例子、誰較嚴重）、Accurate vs. Precise、Base-Rate Fallacy 概念",
      "Logging vs. Auditing、Auditing 目的、Security Policy 角色，以及 Logger / Analyzer / Notifier 職責",
      "不可讓用戶改 Log 的原因、資料庫 Audit Log 要記哪 3 件事、多次失敗後成功代表什麼"
    ],
    compares: [
      {
        title: "⚡ 簡單對比：Firewall 三層差別 · IDS vs IPS · FP vs FN",
        rows: [
          { k: "Packet vs Stateful vs App Gateway", v: "==Packet filter== 只看 IP/port/protocol；==Stateful== 加查連線狀態 (connection state)；==Application-level gateway== 檢查應用層內容（如擋惡意 HTTP request，最安全）" },
          { k: "Firewall 2 限制 & Port Scan", v: "限制：1) 放行協定內的威脅（如 HTTPS 夾帶病毒）；2) 難防內部攻擊 (insiders)。大量連不同 Port = ==Port Scan==" },
          { k: "IDS vs IPS", v: "==Intrusion Detection System (IDS)== = ==reactive==（攻擊開始後才警報）；==Intrusion Prevention System (IPS)== = ==proactive==（主動攔截封鎖）。兩者皆難擋 DoS 因為洪流看起來像正常請求" },
          { k: "False Negative vs False Positive", v: "==False Positive== = 無害當攻擊（誤報）；==False Negative== = 真攻擊漏報（==WORSE!==）。==Accurate== = 不漏報；==Precise== = 不誤報；==Base-rate fallacy== = 攻擊極罕見導致多數警報都是誤報" },
          { k: "Logging vs Auditing & 3 元件", v: "==Logging== = 記錄事件；==Auditing== = 分析紀錄（檢查安全狀態＋驗證防護＋嚇阻）。==Logger== 記 → ==Analyzer== 找異常 → ==Notifier== 通報管理員" }
        ]
      }
    ],
    examLines: [
      { label: "IDS / IPS & Errors", en: "==IDS== is ==reactive== (alerts); ==IPS== is ==proactive== (blocks). ==False Negative== (real attack undetected, e.g., zero-day ransomware) is ==worse== than ==False Positive== (harmless traffic flagged, e.g., mistyped password). Both struggle with DoS because flood packets look legitimate except for high volume." },
      { label: "Policy & Audit Logs", en: "A ==Security Policy== defines allowed vs. prohibited actions so auditing knows what to log and flag. Ordinary users must ==not modify logs== (prevents tampering/hiding tracks). DB logs record ==User ID (Who), Timestamp (When), Activity (What)==; repeated failed logins then success = ==Brute-force attack==." }
    ],
    skip: "Base-Rate Fallacy 數學計算、Windows 5 種 Event Log 細節、Audit Browser 工具細名。",
    qas: [
      {
        weak: false,
        q: "Example 1 (Tut 4 Q1, Q2 & Ex 7 Q2 同款): Give 2 firewall limitations, and why is an application-level gateway better than a packet filter?",
        ans: "• Limitations: 1) Cannot filter malware inside allowed protocols (e.g., HTTPS); 2) Weak against insider attacks.\n• App gateway vs packet filter: Packet filter checks only IP/port/protocol; application gateway inspects application-layer data (e.g., blocking bad HTTP requests).",
        note: ""
      },
      {
        weak: true,
        q: "Example 2 (Tut 4 Q5 & Ex 7 Q7 同款): Contrast False Positive vs False Negative with 1 example each (which is worse?), and why IDS struggles with DoS floods.",
        ans: "• False Positive: harmless traffic flagged as attack (e.g., user mistypes password rapidly).\n• False Negative (WORSE): real attack missed (e.g., new zero-day ransomware not in signature DB).\n• DoS struggle: flood packets look legitimate; only the traffic volume is abnormal.",
        note: "🚨 弱項提醒：記得幫 False Positive 和 False Negative 各背 1 個簡短例子，並點明 False Negative is worse！"
      },
      {
        weak: true,
        q: "Example 3 (Ex 7 Q8, Q9, Q10 同款): Role of Security Policy in auditing? What 3 items should DB logs record? Repeated failed logins then success means?",
        ans: "• Policy role: Defines permitted vs. forbidden actions so auditing knows what to log and what counts as a violation.\n• 3 DB log items: User ID (Who), Timestamp (When), Activity performed (What).\n• Repeated failed logins then success: Brute-force / password-guessing attack.",
        note: "🚨 弱項提醒：DB 日誌記 Who / When / What；多次失敗後成功＝Brute-force（別寫 DoS！）！"
      }
    ]
  },
  {
    id: "w11",
    week: "Week 11",
    title: "Ethics, Responsible Disclosure, Cybercrime & GDPR vs PDPO",
    icon: "⚖️",
    mustRemember: [
      "Belmont Report 3 大倫理原則與意義",
      "Honeypot 運作與倫理兩難 ＋ Bruce Schneier vs. Marcus Ranum 立場差別",
      "Responsible Disclosure 依序的 7 個步驟",
      "Cybercrime 的 3 個分類與案例歸類",
      "Anonymization vs. Pseudonymization（GDPR 怎麼看）＋ HK ETO 目的與有效數位簽章條件",
      "EU GDPR vs. HK PDPO：適用範圍、3 原則、敏感資料，以及核心 4 大對比"
    ],
    compares: [
      {
        title: "⚡ 簡單對比：Cybercrime 3 類 · Anon vs Pseud · Schneier vs Ranum",
        rows: [
          { k: "Belmont 3 原則", v: "==Respect for Persons==（知情同意 consent）· ==Beneficence==（最大化益處／最小化風險）· ==Distributive Justice==（公平挑選受試者）" },
          { k: "Schneier vs Ranum", v: "==Bruce Schneier==：公開漏洞有風險，==但能揭露真實安全品質==；==Marcus Ranum==：最大錯誤是以為「把問題暴露出來就會變好」" },
          { k: "Cybercrime 3 類", v: "==Computer-specific==（目標 target：DDoS/hacking）· ==Computer-assisted==（工具 tool：網路 Ponzi 詐騙）· ==Computer-incidental==（純存證據：嫌犯電腦記帳）" },
          { k: "Anonymization vs Pseudonymization", v: "==Anonymization== = 永久刪除識別（較強，==OUTSIDE GDPR==）；==Pseudonymization== = 換成代號仍可回推本人（==WITHIN GDPR==）" },
          { k: "HK ETO 目的 & 簽章有效", v: "==HK Electronic Transactions Ordinance (HK ETO)== 讓電子簽章跟紙本具備==同等法律效力==，前提：==效期內 + Recognized CA 簽發 + 未被撤銷或暫停==" }
        ]
      },
      {
        title: "⚡ 簡單對比：EU GDPR vs. HK PDPO（核心 4 大必背！）",
        rows: [
          { k: "Scope & 3 原則", v: "GDPR 管歐盟＋境外服務/監控歐盟居民者（區分敏感個資）；3 原則 = ==Purpose limitation, Data minimization, Limit retention==。PDPO 管香港境內/源自香港（==不區分==敏感個資）" },
          { k: "1) Accountability", v: "GDPR = ==Mandatory==（DPO / DPIA）；PDPO = ==Recommended only==（僅建議）" },
          { k: "2) Consent", v: "GDPR = ==Mandatory upfront==；PDPO = 收集時免先同意，僅用於 ==new purpose== 時要同意" },
          { k: "3) Breach Notification", v: "GDPR = ==Mandatory==（通知監管與高風險當事人）；PDPO = ==Not mandatory==（僅建議）" },
          { k: "4) Data Subject Rights", v: "GDPR = ==Erasure ('right to be forgotten') + Data portability==；PDPO = ==Neither==（僅有 ==access, correction, direct-marketing opt-out==）" }
        ]
      }
    ],
    examLines: [
      { label: "Disclosure 7 Steps & Honeypot", en: "7 steps: ==Latent flaw → Discovery → Notification → Validation → Resolution → Release → Follow-up==. A ==honeypot== is a decoy trap to monitor attackers; blocking all traffic prevents harm to others but makes it useless." },
      { label: "EU GDPR vs HK PDPO (4 句)", en: "1) ==Accountability==: GDPR mandatory (DPO/DPIA); PDPO recommended only. 2) ==Consent==: GDPR mandatory upfront; PDPO only for a ==new purpose==. 3) ==Breach==: GDPR mandatory; PDPO recommended only. 4) ==Rights==: GDPR grants ==erasure & portability==; PDPO grants only ==access, correction & marketing opt-out==." }
    ],
    skip: "California CCPA、IEEE/ACM 原文、GDPR/PDPO 生效年月日、Certification/Cross-border 細項。",
    qas: [
      {
        weak: true,
        q: "Example 1 (Tut 5 Q1 & Q3 同款): Compare Anonymization vs Pseudonymization under GDPR, and can we trust an expired certificate with a valid signature?",
        ans: "• Anonymization removes all identifiers permanently (stronger privacy, OUTSIDE GDPR scope).\n• Pseudonymization replaces IDs so re-identification is still possible (WITHIN GDPR scope).\n• Expired certificate: No! Even if the signature math is valid, it is outside its validity period and must not be trusted.",
        note: "🚨 弱項提醒：一定要寫出 OUTSIDE GDPR scope 與 WITHIN GDPR scope！"
      },
      {
        weak: true,
        q: "Example 2 (Week 11 必考對比 — 4 大面向): Compare EU GDPR vs HK PDPO on Accountability & Governance, Consent, Breach Notification, and Data Subject Rights.",
        ans: "• Accountability & Governance: GDPR makes accountability, DPO (Data Protection Officer), and DPIA (Data Protection Impact Assessment) mandatory; PDPO does not explicitly require them (recommended good practice only).\n• Consent: GDPR requires clear consent upfront; PDPO only requires consent when using data for a new purpose.\n• Breach Notification: GDPR makes reporting mandatory; PDPO has no mandatory rule (recommended only).\n• Rights: GDPR grants erasure ('right to be forgotten') and data portability; PDPO has neither—only data access, correction, and direct-marketing opt-out.",
        note: "🚨 弱項提醒：考試有這 4 大面向（Accountability、Consent、Breach、Rights）別漏第一個！PDPO Rights 別只寫 no！"
      },
      {
        weak: false,
        q: "Example 3 (Tut 5 Q2 & TBL Task 1 同款): Name 2 Belmont principles, and classify DDoS, online Ponzi scheme, and a dealer keeping records on a PC.",
        ans: "• Belmont: Respect for Persons (informed consent) and Beneficence (maximize benefits, minimize harm).\n• Cybercrime: DDoS = Computer-specific; Online Ponzi = Computer-assisted; Dealer's PC records = Computer-incidental.",
        note: ""
      }
    ]
  },
  {
    id: "w12",
    week: "Week 12",
    title: "Certification: FIPS 140-2 & Common Criteria",
    icon: "🏆",
    mustRemember: [
      "FIPS 140-2 Levels 1–4 逐級累加的所有關鍵要求",
      "Common Criteria (CC) 證書的真正意義（它保證 100% 安全嗎？）",
      "Certificate Producer vs. Certificate Consumer 差別",
      "Protection Profile (PP) vs. Security Target (ST) 差別與例子",
      "Evaluation Assurance Levels (EAL1–EAL4 vs. EAL5–EAL7) 的技術與國際互認分水嶺"
    ],
    compares: [
      {
        title: "⚡ 簡單對比：FIPS 140-2 L1–L4 · CC Producer/Consumer · PP/ST · EAL",
        rows: [
          { k: "FIPS 140-2 L1 → L4", v: "L1 = ==approved algo== · L2 = ==tamper-evident== + ==role-based auth== (EAL2+) · L3 = ==tamper-resistant== + ==identity-based auth== (EAL3) · L4 = ==protective envelope== + ==immediate zeroing of keys== + ==environmental protection== (EAL4+)" },
          { k: "CC Certificate 意義", v: "只代表經核可實驗室進行 ==good-faith evaluation== 驗證廠商宣稱，==不保證 100% 無漏洞或完全安全==" },
          { k: "Producer vs Consumer", v: "==Certificate Producer== = 能評估產品並==發證==的國家；==Certificate Consumer== = 只承認／使用證書但==不發證==的國家" },
          { k: "Protection Profile (PP) vs Security Target (ST)", v: "==Protection Profile (PP)== = 針對「==整個產品類別 (product category)==」的通用清單（如 firewalls）；==Security Target (ST)== = 針對「==特定單一產品 (specific product / TOE)==」（如 Cisco Firepower 2100）" },
          { k: "EAL1–4 vs EAL5–7", v: "==EAL5–7== 必須使用 ==semiformal / formal mathematical methods==（成本極高）；26 國國際互認 (CCRA) ==只到 EAL4==" }
        ]
      }
    ],
    examLines: [
      { label: "FIPS 140-2 必背關鍵詞", en: "==Level 1==: approved algorithm. ==Level 2==: ==tamper-evident== seals + ==role-based auth==. ==Level 3==: ==tamper-resistant== + ==identity-based auth==. ==Level 4==: complete ==protective envelope== with ==immediate zeroing of keys== + environmental protection." },
      { label: "Common Criteria (PP / ST / EAL)", en: "A CC cert confirms a ==good-faith evaluation== (NOT guaranteed secure). ==Producer== issues certs; ==Consumer== only accepts them. ==Protection Profile (PP)== is for a ==product category==; ==Security Target (ST)== is for a ==specific product (TOE)==. ==EAL5–7== require ==semiformal/formal methods==, and mutual recognition ==stops at EAL4==." }
    ],
    skip: "PP/ST 內部細項清單、EAL1–7 每級個別名稱、認證費用($100K-$750K)與時間數字。",
    qas: [
      {
        weak: false,
        q: "Example 1 (Tut 6 Q1, Q2, Q3, Q5 同款): Does a CC cert guarantee security? Distinguish PP vs ST, Producer vs Consumer, and EAL5+ cutoff.",
        ans: "• Guarantee? No—just a good-faith proper evaluation of vendor claims.\n• PP vs ST: PP is for a product category (e.g., firewalls); ST is for one specific product / TOE (e.g., Cisco Firepower 2100).\n• Producer evaluates and issues certs; Consumer only accepts them.\n• EAL5+: requires semiformal/formal mathematical methods, and international mutual recognition stops at EAL4.",
        note: ""
      },
      {
        weak: true,
        q: "Example 2 (Tut 6 Q4 同款): Main differences between FIPS 140-2 Level 2 and Level 3, and how does Level 4 protect keys?",
        ans: "• Level 2 vs 3: Level 2 uses tamper-evident seals and role-based auth; Level 3 adds tamper-resistance and identity-based auth.\n• Level 4: Uses a complete protective envelope that detects tampering and immediately zeros (erases) all cryptographic keys (plus environmental protection).",
        note: "🚨 弱項提醒：務必背這幾組英文詞：tamper-evident + role-based (L2)、tamper-resistant + identity-based (L3)、protective envelope + immediate zeroing of keys (L4)！"
      }
    ]
  }
];
