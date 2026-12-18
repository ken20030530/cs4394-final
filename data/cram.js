// CS4394 Mobile Study Playbook:
// Part A per week: Teacher-highlighted key points in SIMPLE English (<mark> = highlighted keywords)
// Part B per week: What NOT to memorize
// Part C per week: Tutorial/Exam-style example Q&As with SHORT, EASY-TO-MEMORIZE English answers (not wordy Tutorial paragraphs!)

window.PERSONAL_TRAPS = [
  "1. 🧮 加減法一定要按計算機！（120k − 30k − 25k 別心算，閉卷考試規定帶計算機！）",
  "2. 🔄 看清題目問 violate（違反嗎）還是 allowed（允許嗎），別把 Yes/No 寫反；互不包含寫 No, incomparable（拼 in-）。",
  "3. 🔗 BLP Lattice 別漏線！每對 dominates 關係都要有向上路徑（如 A→D 與同層多徽章 B→C）。",
  "4. ✍️ 拼字地雷：covert（沒 n！）、matrix、sparse、incomparable、strict、Beneficence、portability。",
  "5. 🔐 公鑰加密 vs 簽章：Alice→Bob 保密用 Bob 的 PK_B 鎖（Bob 用 SK_B 解）；Asymmetric 優點＝solves key distribution；OTP＝zero reduction of search space；Certificate 用 PK_CA 驗！",
  "6. ☁️ Google Cloud 4 層正名：Chunk ← DEK (re-encrypt data) ← KEK (re-wrap DEKs) ← KMS Master Key ← Root KMS Master Key。",
  "7. 🛡️ Week 8/9 易混點：Biometrics 弱點是 Physical spoofing & Adversarial ML；Needham-Schroeder 車票寫 A 的名字＋Kerberos；DB Log 記 Who/When/What；多次失敗後成功＝Brute-force（不是 DoS！）。",
  "8. ⚖️ Week 11/12 精準詞：Anonymized = OUTSIDE GDPR；Pseudonymized = WITHIN GDPR；FIPS L2 = tamper-evident + role-based；L3 = tamper-resistant + identity-based；L4 = protective envelope + immediate zeroing of keys。"
];

window.CRAM_PLAYBOOK = [
  {
    id: "w1",
    week: "Week 1",
    title: "Risk Management & Security Principles",
    icon: "🏰",
    points: [
      {
        label: "5 個名詞差別 (Asset / Vulnerability / Threat / Attack / Countermeasure)",
        en: "==Asset== = thing to protect. ==Vulnerability== = system weakness. ==Threat== = danger to an asset (not just people, e.g., fire/hackers). ==Attack== = threat ==exploits a vulnerability==. ==Countermeasure== = defense/control."
      },
      {
        label: "Risk Lifecycle (3 步驟)",
        en: "1) ==Risk Identification== (find threats/weaknesses) → 2) ==Risk Assessment== (calculate loss, e.g., ALE) → 3) ==Risk Treatment== (pick a strategy)."
      },
      {
        label: "ALE & Safeguard Value (帶計算機！)",
        en: "==Single Loss Expectancy (SLE)== = Asset Value × Exposure Factor (EF). ==Annualized Loss Expectancy (ALE)== = SLE × Annualized Rate of Occurrence (ARO, times/yr). ==Safeguard Value== = ALE_before − ALE_after − Cost (if ==> 0==, worth buying)."
      },
      {
        label: "4 種 Risk Strategies",
        en: "==Risk Transfer== (buy insurance) · ==Risk Mitigation== (use firewall/tech control) · ==Risk Avoidance== (stop risky activity) · ==Risk Acceptance== (tolerate small loss)."
      },
      {
        label: "Security Principles + 產業例子",
        en: "==Confidentiality== (only authorized read: ==Military==) · ==Integrity== (no unauthorized edit: ==Banks / Stock Exchange==) · ==Availability== (ready when needed: ==Online Shops==) · ==Non-repudiation== (cannot deny action: ==Signed Contract==)."
      }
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
        ans: "• SLE = $500,000 × 0.5 = $250,000; ARO = 1/5 = 0.2\n• ALE_before = $250,000 × 0.2 = $50,000\n• Safeguard Value = $50,000 − $10,000 − $20,000 = +$20,000 (> 0)\n• Yes, it is a good financial decision.",
        note: "🚨 弱項提醒：加減法一定要按計算機！答案記得寫 $ 單位！"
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
    points: [
      {
        label: "Metapolicy vs. Policy",
        en: "==Metapolicy== = ==what & why== (high-level goal, e.g., Confidentiality, Integrity, Availability / CIA). ==Policy== = ==how== (rules/tools like ==Bell-LaPadula (BLP)== or firewalls)."
      },
      {
        label: "Dominates (≥) & Incomparable",
        en: "(L1, S1) ==dominates== (L2, S2) iff ==L1 ≥ L2== AND ==S1 ⊇ S2==. If neither wins both, they are ==incomparable==."
      },
      {
        label: "Bell-LaPadula (BLP) (保護 Confidentiality，資料只往上流 ⬆️)",
        en: "Subjects have ==Clearances==; Objects have ==Sensitivity Labels==. ==Simple Security Property==: ==No Read Up== (Subject ≥ Object). ==*-Property==: ==No Write Down== (Object ≥ Subject). Equal = ==RW==; Incomparable = ==N/A==."
      },
      {
        label: "Strong vs. Weak Tranquility",
        en: "==Strong Tranquility==: labels ==never change==. ==Weak Tranquility==: labels can change ==only if no information leaks== (policy not violated)."
      },
      {
        label: "MAC vs. DAC (控制權誰決定？)",
        en: "==Mandatory Access Control (MAC)== (like BLP): system-enforced rules that normal users ==cannot change==. ==Discretionary Access Control (DAC)== (like OS files): file owners can change permissions."
      }
    ],
    skip: "Anne & Bill 抄作業故事、Eisenhower 1943 辦公室故事細節、年份 1973–75。",
    qas: [
      {
        weak: true,
        q: "Example 1 (Tut 1 Q4 同款): Compare (S, {A, B}) and (S, {C, D}). Are they comparable?",
        ans: "• No, they are not comparable (incomparable).\n• Neither label contains all the categories of the other.",
        note: "🚨 弱項提醒：問 comparable 時先答 No！拼字是 incomparable（in- 不是 im-）！"
      },
      {
        weak: true,
        q: "Example 2 (Tut 1 Q5 同款): Admin wipes all data on a Top Secret drive, then lowers its label to Unclassified. Allowed?",
        ans: "• Under Strong Tranquility: No (labels can never change).\n• Under Weak Tranquility: Yes (all data is erased, so no secret leaks).",
        note: "🚨 弱項提醒：看清題目問 allowed（允許嗎）還是 violate（違反嗎），別寫反 Yes/No！"
      },
      {
        weak: true,
        q: "Example 3 (Tut 1 Q6 & Q8 同款): What is BLP's metapolicy and policy? And what if a Secret process tries to write to a Confidential file?",
        ans: "• BLP Metapolicy: information only flows upward.\n• BLP Policy: no read up (Simple Security) and no write down (*-Property).\n• Action: Deny the write, because it violates the *-Property (no write down).",
        note: "🚨 弱項提醒：記得先寫出 Deny the operation 再寫違反 *-Property！"
      }
    ]
  },
  {
    id: "w3",
    week: "Week 3",
    title: "BLP Lattice, Covert Channels & Non-Interference",
    icon: "🤫",
    points: [
      {
        label: "BLP Lattice (向上箭頭圖)",
        en: "Upward arrow L1 → L2 means ==L2 dominates L1== (info can flow up). ==No arrows== between incomparable pairs or transitive shortcuts."
      },
      {
        label: "Covert Storage vs. Timing Channel (拼字：covert 無 n！)",
        en: "==Storage Channel==: modifies a ==shared object attribute== (e.g., file existence/size). ==Timing Channel==: changes ==response time / CPU duration== using a clock (no stored data changed)."
      },
      {
        label: "Kemmerer Shared Resource Matrix (SRM) & 3 應對方法",
        en: "In an SRM table, ==R (Read) and M (Modify) in the same row== shows a potential covert channel. Fix by: 1) ==Eliminate== (deterministic fixed-timeslot scheduling), 2) ==Add noise== (delays), 3) ==Monitor== usage."
      },
      {
        label: "Non-Interference (NI) Policy",
        en: "Information flow policy (L → H) where high-level actions have ==zero effects visible to L==. Fixes ==covert channels== that BLP misses."
      }
    ],
    skip: "偽代碼 READ/CREATE、磁碟柱面 140/160、Meltdown/Foreshadow 細節、6 種子分類。",
    qas: [
      {
        weak: true,
        q: "Example 1 (Ex 2 Q1 & Q3 同款): Process H rapidly creates/deletes a shared file to signal bits to L. Which channel is this, and how is it different from a timing channel?",
        ans: "• Covert storage channel (H modifies a shared resource attribute: file existence).\n• Difference: Storage channels change resource attributes; timing channels change response time without altering stored values.",
        note: "🚨 弱項提醒：covert 沒有 n！"
      },
      {
        weak: false,
        q: "Example 2 (Ex 2 Q2 & Q4 同款): Two ways to reduce/eliminate a CPU timing channel, and why can't we eliminate all covert channels in big systems?",
        ans: "• Ways: 1) Add random timing delays (noise); 2) Use deterministic fixed-timeslot CPU scheduling.\n• Why hard: Covert channels use built-in system resources (like CPU scheduling), so fixing all of them is too expensive.",
        note: ""
      },
      {
        weak: true,
        q: "Example 3 (Ex 2 Q5 同款): Why is Non-Interference (NI) stronger than BLP?",
        ans: "• BLP does not cover covert channels.\n• NI prevents covert channels by blocking any high-level action from having effects observable by low-level users.",
        note: "🚨 弱項提醒：一定要寫出 covert channels 和 observable by low-level users！"
      }
    ]
  },
  {
    id: "w4",
    week: "Week 4",
    title: "Biba, Lipner, Clark-Wilson, Chinese Wall & ACM",
    icon: "🎂",
    points: [
      {
        label: "Biba 完整性三兄弟 (資料只能往下流 ⬇️)",
        en: "Trust: ==Ring== (read any) > ==Low-Water Mark (LWM)== (read down, level drops to min) > ==Strict== (==Simple Integrity Property==: no read down). All 3 follow ==Integrity *-Property: No Write Up== (i(o) ≤ i(s))."
      },
      {
        label: "Lipner = BLP ∩ Biba Strict (合併填表)",
        en: "Check Confidentiality (Bell-LaPadula / BLP) and Integrity (Biba Strict) ==separately==, then take the ==intersection== (both must allow)."
      },
      {
        label: "Clark-Wilson (4 Concerns + Rules + UDI/TP/CDI/IVP + C4/E4)",
        en: "4 Concerns: ==Authentication, Auditing, Well-formed transactions, Separation of duty==. ==Certification (C1–C5)== = app checks; ==Enforcement (E1–E4)== = OS controls. Untrusted ==Unconstrained Data Item (UDI)== → checked by ==Transformation Procedure (TP)== → ==Constrained Data Item (CDI)== (verified by ==Integrity Verification Procedure, IVP==). ==C4== = append-only log; ==E4== = ==certifier cannot execute TP==."
      },
      {
        label: "Chinese Wall (COI + Read/Write 規則 + Sanitization)",
        en: "Prevents ==conflicts of interest (COI)== across ==Objects → Company Dataset CD(o) → COI Class==. ==Read (Simple Security)==: only same company or untouched COI class. ==Write (*-Property)==: must be allowed to read AND have ==not read unsanitized data== from any other company. ==Sanitization== removes company IDs so anyone can read."
      },
      {
        label: "3 Ways to Store an Access Control Matrix (ACM) (矩陣太稀疏)",
        en: "A full ==Access Control Matrix (ACM)== is ==sparse== and expensive. Use: ==Access Control List (ACL)== (with object) · ==Capabilities== (with subject) · ==On-the-fly== (dynamic rules)."
      }
    ],
    skip: "Lipner 原論文 5×7 表格、C1–E4 全部逐條背、RBAC (Role mining) 與 CISS 醫療系統。",
    qas: [
      {
        weak: true,
        q: "Example 1 (Ex 3 Q1, Q6, Q8, Q9 同款): An external raw CSV arrives at a bank. Under Clark-Wilson, how is it handled, and what do C4 and E4 do?",
        ans: "• Raw CSV is an Untrusted/Unconstrained Data Item (UDI); a certified Transformation Procedure (TP) validates it into a Constrained Data Item (CDI).\n• C4: TPs must record every action in an append-only audit log (CDI).\n• E4: Only the certifier can edit a TP's user list and cannot execute it (Separation of Duty, prevents fraud).",
        note: "🚨 弱項提醒：別把 C4（寫日誌）跟驗證 UDI 搞混；E4 必寫 certifier cannot execute → prevents fraud！"
      },
      {
        weak: true,
        q: "Example 2 (Tut 3 Q4 & Ex 3 Q5 同款): Consultant read Bank A and Oil Co X. Can they read Bank B? Can they write to Bank A? Why?",
        ans: "• Read Bank B? No, same Banking COI class (unless sanitized).\n• Write to Bank A? No! To write to o, you must be able to read o AND not have read unsanitized data from any other company dataset (prevents leaking Oil Co X into Bank A).",
        note: "🚨 弱項提醒：Chinese Wall 寫入要同時滿足「能讀這家＋沒讀過任何別家未去敏資料」！"
      },
      {
        weak: false,
        q: "Example 3 (Ex 3 Q10 同款): Why not store an explicit Access Control Matrix (ACM), and name the 3 alternatives.",
        ans: "• Why not: The Access Control Matrix (ACM) is sparse and too expensive to store.\n• 3 alternatives: Access Control List / ACL (object-centric), Capabilities (subject-centric), and On-the-fly (rules).",
        note: ""
      }
    ]
  },
  {
    id: "w5",
    week: "Week 5",
    title: "ORCON, TCB & Cryptography Foundations",
    icon: "🔐",
    points: [
      {
        label: "Perfect Cipher & OTP",
        en: "Perfect cipher = ==zero reduction of the search space==. ==One-Time Pad (OTP)== XORs plaintext with an equal-length random key ==used once==, so every plaintext stays equally possible."
      },
      {
        label: "Symmetric vs. Asymmetric",
        en: "==Symmetric== (same key, n(n-1)/2 keys): ==very fast==, needs secret key exchange. ==Asymmetric== (Public Key PK / Private Key SK, 2n keys): slower, ==solves the key distribution problem==."
      },
      {
        label: "Hash vs. MAC vs. AE (要鑰匙？保什麼？)",
        en: "==Hash== (==NO key==): ==Integrity== (==Preimage, Weak collision, Strong collision resistance==). ==Message Authentication Code (MAC)== (secret key): ==Authentication + Integrity==. ==Authenticated Encryption (AE)== (secret key, e.g., AES-GCM): ==Confidentiality + Integrity==."
      },
      {
        label: "ORCON & TCB (Ex 4 Q1–Q3)",
        en: "==Originator Controlled (ORCON)== controls sharing after data is released (enforced by Digital Rights Management / DRM). ==Trusted Computing Base (TCB)== = hardware/firmware/software enforcing policy (keep small). ==Reference Monitor== mediates all access and cannot be bypassed."
      }
    ],
    skip: "Cryptanalysis 攻擊分類、Protection Ring 0–3 細節、DRM 6 要素細名、AES 歷史與 KDF 公式。",
    qas: [
      {
        weak: true,
        q: "Example 1 (Study Guide): What is a perfect cipher, and why is OTP one?",
        ans: "• A perfect cipher gives zero reduction of the search space from knowing the ciphertext and algorithm.\n• OTP uses a random key as long as the message, XORed once—every plaintext is still equally likely.",
        note: "🚨 弱項提醒：千萬別寫 'takes a lot of time'！必寫 zero reduction of the search space！"
      },
      {
        weak: true,
        q: "Example 2 (Ex 4 Q4 & Q6 同款): Main advantage of asymmetric encryption, and how do Alice and Bob send secret messages?",
        ans: "• Advantage: solves the key distribution problem (no prior secret key needed).\n• Alice → Bob: encrypt with Bob's public key (PK_B); Bob decrypts with Bob's private key (SK_B).\n• Bob → Alice: encrypt with Alice's public key (PK_A); Alice decrypts with SK_A.",
        note: "🚨 弱項提醒：寄秘密信要用「收件人」的 PK 鎖，千萬別寫成 SK_A！"
      },
      {
        weak: true,
        q: "Example 3 (Ex 4 Q7, Q9, Q10 同款): Which functions require a key? What are the 3 hash qualities, and what do MAC vs AE provide?",
        ans: "• Key required: Encryption, Message Authentication Code (MAC), Digital Signature require keys; Hash requires NO key.\n• Hash qualities: Preimage resistance, Weak collision resistance, Strong collision resistance (Integrity).\n• MAC (Message Authentication Code) = Authentication + Integrity; AE (Authenticated Encryption) = Confidentiality + Integrity.",
        note: "🚨 弱項提醒：Hash 的三個性質名稱要背熟！"
      }
    ]
  },
  {
    id: "w6",
    week: "Week 6",
    title: "Digital Signatures, PKI & Google Cloud Key Hierarchy",
    icon: "🪆",
    points: [
      {
        label: "Digital Signatures (簽名不加密原文！)",
        en: "Sign with sender's ==SK==, verify with sender's ==PK==. Gives ==Authenticity, Integrity, Non-repudiation== (NOT confidentiality)."
      },
      {
        label: "Public Key Infrastructure (PKI), Certificates & Chain of Trust",
        en: "==Certificate== binds ==identity to public key==, signed by a ==Certificate Authority (CA)== (verify using ==CA's PK==). ==Chain of Trust== links certs up to a trusted ==Root CA==."
      },
      {
        label: "Google Cloud 4-Tier Key Hierarchy",
        en: "Data Chunks ← ==Data Encryption Key (DEK)== (AES-256-GCM) ← ==Key Encryption Key (KEK)== (Key Management Service / KMS) ← ==KMS Master Key== (Root KMS) ← ==Root KMS Master Key== (RAM P2P)."
      },
      {
        label: "Why Hierarchical + Per-Chunk DEKs?",
        en: "1) ==Data isolation (minimize blast radius)==; 2) ==Easy key rotation== (re-wrap DEKs, not big data); 3) ==Scalability==."
      }
    ],
    skip: "X.509 證書 11 個欄位清單、90 天/20 版本/<20 位員工/gossiping 細節。",
    qas: [
      {
        weak: true,
        q: "Example 1 (Ex 5 Q1 & Q4 & TBL 同款): How does Bob verify (a) Alice's signature (and what if M changes?), (b) Alice's certificate, and (c) what happens if C in A→B→C→X is compromised?",
        ans: "• (a) Signature: Verify with Alice's PK_A. If M changes, its hash changes and no longer matches the signature, so verification fails.\n• (b) Certificate: Verify with the CA's public key (PK_CA).\n• (c) Chain A→B→C→X: Certificates for both C and X can no longer be trusted.",
        note: "🚨 弱項提醒：驗 Alice 的簽章用 PK_A，驗 Alice 的證書用 PK_CA！"
      },
      {
        weak: true,
        q: "Example 2 (Ex 5 Q10 & Q11 同款): What should an admin do if (a) DEKs are compromised, or (b) a KEK is compromised?",
        ans: "• (a) DEK compromised: make new DEKs, re-encrypt affected data chunks, and retire old DEKs.\n• (b) KEK compromised: 1) Disable old KEK and make a new KEK; 2) Re-wrap all DEKs with the new KEK; 3) If any DEKs were exposed, replace them and re-encrypt affected data.",
        note: "🚨 弱項提醒：KEK 掉了要先 Disable 舊 KEK（不是 DEK）；KEK 包 DEK 用 re-wrap，DEK 鎖資料才是 re-encrypt！"
      }
    ]
  },
  {
    id: "w8",
    week: "Week 8",
    title: "Authentication, Needham-Schroeder & DoS / SYN Flood",
    icon: "🛂",
    points: [
      {
        label: "Identification vs. Authentication + 5 Factors & Password Managers",
        en: "==Identification== = claiming an ID (username). ==Authentication== = proving it. 5 Human Factors: ==something you know, have, are, do, where you are==. Weak passwords = ==low entropy==. ==Password Manager==: pro = easy strong passwords; con = must protect 1 ==master password==."
      },
      {
        label: "Biometrics Weaknesses",
        en: "Fingerprints, iris, face, voice, keystroke dynamics can be fooled by ==Physical spoofing== (special glasses) and ==Adversarial machine learning==. Fix using ==Multi-Factor Authentication (MFA) / multimodal biometrics==."
      },
      {
        label: "Needham-Schroeder (4 Messages) + Nonces + MIT Kerberos",
        en: "Symmetric protocol (no PKI): 1) ==A→S: A, B== → 2) ==S→A: ticket + K_AB== → 3) ==A→B: ticket + {A, T_A}_K_AB== → 4) ==B→A: {T_A+1}_K_AB==. ==T_S, L & Nonces== stop ==replay & reflection attacks==. Extended into ==MIT Kerberos== (corporate networks / Active Directory)."
      },
      {
        label: "DoS / Gresty's 2 Types & TCP SYN Flooding (3-Way Handshake + 2 步驟)",
        en: "Gresty: ==Consumer== (Man-in-the-Middle / MITM) vs ==Producer== (flood). TCP 3-way handshake: 1) Client ==SYN== → 2) Server allocates internal queue & sends ==SYN/ACK== (==half-open== until timeout) → 3) Client ==ACK==. ==SYN Flood== spoofs return IPs so ACKs never arrive, filling the server queue."
      },
      {
        label: "SYN Flood & DDoS Countermeasures (4 招比較 + Speak-Up)",
        en: "1) ==Increase queue size== (wasted RAM, still fills) · 2) ==Shorten timeout== (drops slow real users) · 3) ==Ingress filtering== (drops spoofed IPs, fails vs real-IP botnets) · 4) ==Modify algorithm / Stateless SYN-ACK== (no queue state until ACK). ==Speak-Up== asks good clients to send MORE traffic to crowd out maxed-out bots."
      }
    ],
    skip: "RockYou/PIN 統計數字、Kerberos 語法 user@REALM、queue 預設 8 條等數字。",
    qas: [
      {
        weak: true,
        q: "Example 1 (Ex 6 Q7 & Q11 同款): Name 2 ways biometric systems can be compromised, and 1 property of weak passwords.",
        ans: "• Biometrics: 1) Physical spoofing (e.g., glasses fooling face recognition); 2) Adversarial ML (tiny input changes tricking the model).\n• Weak passwords: Low entropy (easy to guess).",
        note: "🚨 弱項提醒：問弱點不要答 voice / fingerprint！必寫 Physical spoofing 和 Adversarial ML！"
      },
      {
        weak: true,
        q: "Example 2 (Ex 6 Q8, Q10 & Tut 4 Q10 同款): Write Needham-Schroeder's 4 messages, why S encrypts separately, role of T_S & L, and link to Kerberos.",
        ans: "• 1) A→S: A, B\n• 2) S→A: {T_S, L, K_AB, B, {T_S, L, K_AB, A}_K_BS}_K_AS\n• 3) A→B: {T_S, L, K_AB, A}_K_BS, {A, T_A}_K_AB\n• 4) B→A: {T_A + 1}_K_AB\n• Why separate: A and B have different keys (K_AS, K_BS) with S and must not learn each other's key.\n• T_S & L: limit key lifetime to block replay attacks. MIT Kerberos extends this for corporate networks (Active Directory).",
        note: "🚨 弱項提醒：第 3 步車票裡是 A 的名字；要會寫為什麼「分開加密」跟提到 Kerberos！"
      },
      {
        weak: true,
        q: "Example 3 (Ex 6 Q3, Q4, Q6 & Tut 4 Q4 同款): How does SYN Flooding exploit the TCP 3-way handshake, why does increasing the queue fail, and why is Speak-Up counter-intuitive?",
        ans: "• SYN Flood: Client sends SYN → server allocates queue space and replies SYN/ACK (half-open) → attacker never sends ACK (spoofed IP), filling the queue.\n• Larger queue: Attackers just send more SYNs to fill it too, wasting server memory.\n• Speak-Up: Asks good clients to send more traffic to crowd out maxed-out bots (counter-intuitive because normal overload defense reduces traffic).\n• Limitation: Adds network congestion, or fails if attackers have spare bandwidth.",
        note: "🚨 弱項提醒：記得明確回答為什麼反直覺（normally reduce traffic, Speak-Up increases it）！"
      }
    ]
  },
  {
    id: "w9",
    week: "Week 9",
    title: "Firewalls, IDS/IPS & Auditing/Logging",
    icon: "🦉",
    points: [
      {
        label: "Firewalls (分層過濾 5 機制 + 限制)",
        en: "Layer 3/4: 1) ==Port blocks== (IP/port) · 2) ==Stateful TCP/UDP== (tracks connection state) · 3) ==Ingress filtering== (checks source IP range). Layer 7: 4) ==Application-level gateway== (checks HTTP/app content). 5) ==Logging== (spots port scans). Fails on allowed ports (HTTPS) & insiders."
      },
      {
        label: "IDS vs. IPS, Errors & Accuracy vs. Precision",
        en: "==Intrusion Detection System (IDS)== = ==reactive== (alerts after start). ==Intrusion Prevention System (IPS)== = ==proactive== (blocks traffic). ==False Negative== (missed attack) is ==WORSE== than ==False Positive== (false alarm). ==Base-rate fallacy==: rare attacks mean low ==Precision== (many alerts are false alarms even at high ==Accuracy==)."
      },
      {
        label: "Logging, Auditing, Security Policy & Log Types",
        en: "==Logging== records events (==System, Network, Application, Database: Who, When, What==) — logs must ==NOT be editable by users==. ==Auditing== analyzes logs to ==check security state==, ==verify controls work==, and ==deter attacks==. ==Security Policy== defines allowed vs. forbidden actions. ==Logger== records → ==Analyzer== spots patterns → ==Notifier== alerts ==admins==."
      }
    ],
    skip: "Base-Rate Fallacy 數學計算、Windows 5 種 Event Log 細節、Audit Browser 工具細名。",
    qas: [
      {
        weak: false,
        q: "Example 1 (Tut 4 Q1, Q2 & Ex 7 Q2 同款): Give 2 firewall limitations, and why is an application-level gateway better than a packet filter?",
        ans: "• Limitations: 1) Cannot catch malware inside allowed protocols (like HTTPS); 2) Weak against insider attacks.\n• App gateway vs packet filter: Packet filter checks only IP/port/protocol; application gateway inspects application-layer data (e.g., blocking bad HTTP requests).",
        note: ""
      },
      {
        weak: true,
        q: "Example 2 (Tut 4 Q5 & Ex 7 Q7 同款): Explain False Positive vs False Negative with 1 example each (which is worse?), and why IDS struggles with DoS floods.",
        ans: "• False Positive: safe traffic flagged as an attack (e.g., user mistypes password rapidly).\n• False Negative (WORSE): real attack missed (e.g., new zero-day ransomware not in signature DB).\n• DoS struggle: flood packets look normal; only the traffic volume is abnormal.",
        note: "🚨 弱項提醒：記得幫 False Positive 和 False Negative 各背 1 個簡短例子！"
      },
      {
        weak: true,
        q: "Example 3 (Ex 7 Q8, Q9, Q10 同款): Role of Security Policy in auditing? What 3 items should DB logs record? And what do repeated failed logins followed by a success mean?",
        ans: "• Policy role: Defines what is allowed vs. forbidden, so auditing knows what to log and what counts as a violation.\n• 3 DB log items: User ID (Who), Timestamp (When), Activity performed (What).\n• Repeated failed logins then success: Brute-force / password-guessing attack.",
        note: "🚨 弱項提醒：DB 日誌記 Who / When / What；連續失敗後登入成功＝Brute-force（千萬別寫成 DoS！）！"
      }
    ]
  },
  {
    id: "w11",
    week: "Week 11",
    title: "Ethics, Responsible Disclosure, Cybercrime & GDPR vs PDPO",
    icon: "⚖️",
    points: [
      {
        label: "Belmont 3 原則, Honeypot & Schneier vs. Ranum",
        en: "==Respect for Persons== (consent) · ==Beneficence== (max benefit/min risk) · ==Distributive Justice== (fair selection). ==Honeypot== = decoy trap to monitor attackers (blocking all traffic avoids harm but makes it useless). Disclosure debate: ==Bruce Schneier== (exposing flaws creates risk ==but shows true security quality==) vs. ==Marcus Ranum== (biggest mistake is assuming ==exposing the problem helps==)."
      },
      {
        label: "Responsible Disclosure 7 步驟 & Cybercrime 3 類",
        en: "7 steps: ==Latent flaw → Discovery → Notification → Validation → Resolution → Release → Follow-up==. Crime: ==Specific== (target: DDoS), ==Assisted== (tool: online Ponzi), ==Incidental== (records: PC)."
      },
      {
        label: "Anonymization vs. Pseudonymization & HK ETO",
        en: "==Anonymization== = permanent removal (stronger, ==OUTSIDE GDPR==). ==Pseudonymization== = replaceable ID (==WITHIN GDPR==). ==HK Electronic Transactions Ordinance (HK ETO)== gives digital records/signatures the ==same legal status as paper== when ==within validity + Recognized CA + not revoked/suspended==."
      },
      {
        label: "GDPR Scope & 3 Principles vs. HK PDPO",
        en: "GDPR applies to ==EU orgs or outside orgs serving/monitoring EU residents== (and ==separates sensitive data==); 3 key principles = ==Purpose limitation, Data minimization, Limit retention==. PDPO applies ==in or from Hong Kong== with ==NO separate sensitive-data category==."
      },
      {
        label: "EU GDPR vs. HK PDPO (嚴格全強制 vs. 多為建議)",
        en: "==General Data Protection Regulation (GDPR)== = mandatory ==Accountability (DPO/DPIA)==, mandatory ==Consent== upfront, mandatory ==Breach notice==, rights = ==erasure & portability==. ==Personal Data (Privacy) Ordinance (PDPO)== = recommended accountability, consent only for ==new purpose==, no mandatory breach notice, ==access/correction + marketing opt-out only==."
      }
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
        note: "🚨 弱項提醒：考試有這 4 大面向（Accountability、Consent、Breach、Rights）別漏第一個！PDPO 的 Rights 要寫出有 access/correction 與 direct-marketing opt-out！"
      },
      {
        weak: false,
        q: "Example 3 (Tut 5 Q2 & TBL Task 1 同款): Name 2 Belmont principles, and classify DDoS, online-messaging Ponzi scheme, and a dealer keeping records on a PC.",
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
    points: [
      {
        label: "FIPS 140-2 (背這 4 組關鍵字!)",
        en: "L1 = approved algo. L2 = ==tamper-evident== + ==role-based auth== (EAL2+). L3 = ==tamper-resistant== + ==identity-based auth== (EAL3). L4 = ==protective envelope== + ==immediate zeroing of keys== + environmental protection (EAL4+)."
      },
      {
        label: "Common Criteria (CC) Certificate & Producer vs. Consumer",
        en: "==Common Criteria (CC)== cert = ==good-faith evaluation== of claims (NOT guaranteed 100% secure). ==Producer== = evaluates & issues certs; ==Consumer== = accepts certs (does not issue)."
      },
      {
        label: "PP vs. ST & EAL5–EAL7 Cutoff",
        en: "==Protection Profile (PP)== = generic checklist for a ==product category== (firewalls). ==Security Target (ST)== = vendor doc for a ==specific Target of Evaluation (TOE)== (Cisco Firepower 2100). ==Evaluation Assurance Level (EAL) 5–7== require ==semiformal/formal methods==; 26-country mutual recognition ==stops at EAL4==."
      }
    ],
    skip: "PP/ST 內部細項清單、EAL1–7 每級個別名稱、認證費用($100K-$750K)與時間數字。",
    qas: [
      {
        weak: false,
        q: "Example 1 (Tut 6 Q1, Q2, Q3, Q5 同款): Does a CC cert guarantee security? Distinguish PP vs ST, Producer vs Consumer, and what is extra for EAL5+.",
        ans: "• Guarantee? No—just a good-faith proper evaluation of vendor claims.\n• PP vs ST: PP is for a product category (e.g., firewalls); ST is for one specific product (e.g., Cisco Firepower 2100).\n• Producer issues certs; Consumer only accepts them.\n• EAL5+: requires semiformal/formal mathematical methods, and international mutual recognition stops at EAL4.",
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
