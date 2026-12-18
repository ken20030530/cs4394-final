// CS4394 Exam Cram Playbook: Key Points + Exclusions + Simple Full-Mark English Answers + Personal Weak Spots

window.PERSONAL_TRAPS = [
  "1. 🧮 加減法一定要按計算機！（120k − 30k − 25k 別心算，閉卷考試規定帶計算機！）",
  "2. 🔄 看清題目問 violate（違反嗎）還是 allowed（允許嗎），別把 Yes/No 寫反；互不包含寫 No, incomparable（拼 in-）。",
  "3. 🔗 BLP Lattice 別漏線！每對 dominates 關係都要有向上路徑（如 A→D 與同層多徽章 B→C）。",
  "4. ✍️ 拼字地雷：covert（沒 n！）、matrix、sparse、incomparable、strict、Beneficence、portability。",
  "5. 🔐 公鑰加密 vs 數位簽章方向：Alice→Bob 保密加密用 Bob 的 PK_B（Bob 用 SK_B 解）；Asymmetric 優點＝solves key distribution；OTP＝zero reduction of search space；Certificate 用 PK_CA 驗！",
  "6. ☁️ Google Cloud 4 層正名：Chunk ← DEK (re-encrypt data) ← KEK (re-wrap DEKs) ← KMS Master Key ← Root KMS Master Key。KEK 外洩：① Disable KEK & new KEK ② Re-wrap DEKs ③ 若 DEK 也暴露→換 DEK＋re-encrypt data。",
  "7. 🛡️ Week 8/9 易混點：Biometrics 弱點是 Physical spoofing & Adversarial ML；Needham-Schroeder 車票裡寫 A 的名字＋S 分開加密給 K_AS/K_BS＋Kerberos；DB Log 記 Who/When/What；失敗多次後成功＝Brute-force（不是 DoS！）。",
  "8. ⚖️ Week 11/12 精準詞：Anonymized = OUTSIDE GDPR；Pseudonymized = WITHIN GDPR；FIPS L2 = tamper-evident + role-based；L3 = tamper-resistant + identity-based；L4 = protective envelope + immediate zeroing of keys。"
];

window.CRAM_PLAYBOOK = [
  {
    id: "w1",
    week: "Week 1",
    title: "Risk Management & Security Principles",
    icon: "🏰",
    hasWeak: true,
    must: "5 個名詞定義、Risk Lifecycle 3 步、SLE/ARO/ALE/Safeguard Value 算數、4 種風險策略、5 原則＋產業例子。",
    skip: "Ford Pinto 細節數字（$200k/人命、37/40次等）、新聞統計數字（每天 2,200 次攻擊等）。",
    qas: [
      {
        weak: true,
        q: "Explain the difference between Vulnerability, Threat, and Attack.",
        ans: "A vulnerability is a known weakness/flaw in a system. A threat is any potential danger to an asset (not just people—e.g., fire, malware, or hackers). An attack happens when a threat exploits a vulnerability.",
        note: "🚨 弱項提醒：Threat 不只是「人」，火災或軟體也算；Attack 一定要寫出 exploits a vulnerability！"
      },
      {
        weak: false,
        q: "How to calculate SLE, ARO, ALE, and Safeguard Value (Cost-Benefit Analysis)?",
        ans: "SLE = Asset Value × Exposure Factor (EF). ALE = SLE × ARO (expected times per year). Safeguard Value = ALE_before − ALE_after − Annual Cost of Control. If Safeguard Value > 0, it is a good financial decision.",
        note: "🚨 弱項提醒：就算加減法也一定要按計算機！答案寫上 $ 單位！"
      },
      {
        weak: false,
        q: "Identify the 4 Risk Treatment Strategies with short examples.",
        ans: "1) Risk Transfer: shift risk to a third party (e.g., buying cyber insurance). 2) Risk Mitigation: reduce losses with controls (e.g., deploying a firewall/WAF). 3) Risk Avoidance: stop the risky activity (e.g., disallow remote login). 4) Risk Acceptance: tolerate the risk when protection costs more than the loss.",
        note: ""
      },
      {
        weak: true,
        q: "Define Confidentiality, Integrity, Availability, and Non-repudiation + 1 industry/application example each.",
        ans: "Confidentiality: only authorized entities can read data (e.g., Military / Department of Defense war plans). Integrity: data cannot be altered by unauthorized entities (e.g., Banks / Public stock exchanges). Availability: authorized users have reliable, timely access when needed (e.g., Online retailers against DoS). Non-repudiation: prevents users from denying past actions/transactions (e.g., Digitally signed contracts).",
        note: "🚨 弱項提醒：別忘了寫出具體產業例子！不要寫 no permission people，改寫 unauthorized entities。"
      }
    ]
  },
  {
    id: "w2",
    week: "Week 2",
    title: "Security Policies, Dominates & BLP Model",
    icon: "🕵️",
    hasWeak: true,
    must: "Metapolicy vs Policy、BLP 兩規則＋16 格 ACM、Dominates / Incomparable、Strong vs Weak Tranquility。",
    skip: "Anne & Bill 抄作業故事、Eisenhower 1943 辦公室故事細節、年份 1973-75。",
    qas: [
      {
        weak: true,
        q: "Are (H, {A, B}) and (H, {C, D}) comparable? Why?",
        ans: "No, they are not comparable (incomparable), because neither label contains all the categories of the other label.",
        note: "🚨 弱項提醒：問 'are they comparable?' 開頭答 No！拼字是 incomparable（in- 開頭不是 im-）！"
      },
      {
        weak: true,
        q: "Would raising an object's label violate BLP? And what about wiping a Top Secret disk then downgrading to Unclassified?",
        ans: "1) Raising a label: YES, it violates Strong Tranquility (labels never change). For Simple Security / *-Property, NO violation if no subject is currently reading/writing it (if a lower subject is reading it, a 'read up' violation occurs). 2) Wiping then downgrading: NOT allowed under Strong Tranquility; ALLOWED under Weak Tranquility because all data is erased so no information leaks (policy is not violated).",
        note: "🚨 弱項提醒：看清題目問的是 violate（違反嗎）還是 allowed（允許嗎），別寫反 Yes/No！"
      },
      {
        weak: true,
        q: "What is the Metapolicy and Policy of BLP? And when does a subject get BOTH read and write (RW)?",
        ans: "Metapolicy of BLP: constrain information flow so it only moves upward (confidentiality). Policy of BLP: Simple Security Property ('no read up') and *-Property ('no write down'). For RW, the subject's clearance and object's label must be exactly the same.",
        note: "🚨 弱項提醒：問 'of BLP' 時要寫出 upward flow + no read up / no write down，不能只背通用定義！"
      }
    ]
  },
  {
    id: "w3",
    week: "Week 3",
    title: "BLP Lattice, Covert Channels & Non-Interference",
    icon: "🤫",
    hasWeak: true,
    must: "BLP Lattice 畫法、Covert Storage vs Timing、Kemmerer SRM (R & M 同列)、3 應對法、Non-Interference。",
    skip: "偽代碼 READ/CREATE、磁碟柱面 140/160、Meltdown/Foreshadow 細節、6 種子分類。",
    qas: [
      {
        weak: true,
        q: "What is the difference between a Covert Storage Channel and a Covert Timing Channel? (Give 1 example each.)",
        ans: "Covert storage channel: communicates by modifying an attribute of a shared resource (e.g., S_H toggles file existence/size or error messages for S_L to read). Covert timing channel: communicates by modulating the response time or CPU duration of a shared resource using a clock/timer without altering stored values (e.g., p varies CPU time used and q measures delay).",
        note: "🚨 弱項提醒：拼字是 covert（沒有 n！別寫成 convert）！"
      },
      {
        weak: false,
        q: "Name two ways to eliminate/mitigate a timing channel, and why are covert channels hard to eliminate in large systems?",
        ans: "Mitigations: 1) Introduce random timing noise/delays (reduces bandwidth); 2) Apply deterministic / fixed-timeslot scheduling (eliminates timing variations); 3) Monitor usage. Hard to eliminate completely because they exploit resources inherent to system architecture (e.g., CPU scheduling), making the cost prohibitive.",
        note: ""
      },
      {
        weak: true,
        q: "Why is Non-Interference (NI) considered more comprehensive than BLP regarding information leakage?",
        ans: "BLP does not account for covert channels, whereas Non-Interference (NI) accounts for covert channels by forbidding any actions of high-level S_H from having outputs observable by low-level S_L.",
        note: "🚨 弱項提醒：記得同時寫出 'BLP does not account for covert channels' 與 'observable by S_L'，而且畫 Lattice 要檢查每條 dominates 關係別漏邊（如 A→D, B→C）！"
      }
    ]
  },
  {
    id: "w4",
    week: "Week 4",
    title: "Biba, Lipner, Clark-Wilson, Chinese Wall & ACM",
    icon: "🎂",
    hasWeak: true,
    must: "Biba 3 政策、BLP+Biba 合併 ACM、Clark-Wilson (4 concerns, UDI/TP/CDI, C4, E4)、Chinese Wall (3 levels, Write 條件, Sanitization)、3 種 ACM 存法。",
    skip: "Lipner 原論文 5×7 表格、C1–E4 全部逐條背、RBAC (Role mining) 與 CISS 醫療系統。",
    qas: [
      {
        weak: false,
        q: "How do Biba's 3 integrity policies differ when reading down, and what write rule do they share?",
        ans: "Trust ranking: Ring (highest trust, can read any object) > Low-Water-Mark / LWM (can read down, but subject's integrity drops to min(i(s), i(o))) > Strict Integrity (lowest trust, no read down). All three share the same write rule: no write up (i(o) <= i(s)).",
        note: ""
      },
      {
        weak: true,
        q: "Clark-Wilson: List the 4 fundamental concerns, how an untrusted external CSV is handled, and explain C4 and E4.",
        ans: "4 Concerns: Authentication, Auditing, Well-formed transactions, Separation of duty. Untrusted CSV is classified as an Unconstrained Data Item (UDI) and must be validated/transformed by a certified Transformation Procedure (TP) before becoming a Constrained Data Item (CDI). Certification rules govern transactions/data rules (e.g., C4: TPs must append info to an append-only log CDI). Enforcement rules are system-level controls (e.g., E4: only the certifier of a TP can modify its user list and cannot execute it — enforces separation of duty and prevents fraud).",
        note: "🚨 弱項提醒：別把 C4（寫 append-only log）跟 C5（轉 UDI→CDI）搞混；E4 是 certifier 不能 execute！"
      },
      {
        weak: true,
        q: "Chinese Wall: What concern does it address, what are the 3 abstraction levels, when can a subject WRITE, and what is sanitization?",
        ans: "Addresses commercial conflicts of interest (COI). 3 levels: Objects (files of 1 company) -> Company Dataset CD(o) -> Conflict of Interest Class (COI, competing companies). Write rule: a subject can write to o only if (1) it can read that company dataset, AND (2) it has NOT read unsanitized info from any other company dataset. Sanitization removes sensitive identifying info before public release so anyone can read it without COI.",
        note: "🚨 弱項提醒：一定要記住寫入 2 條件（讀過別家公司就算在不同 COI 也不能寫，防木馬洩漏！）！"
      },
      {
        weak: false,
        q: "Why not store a full ACM, and what are the 3 alternatives?",
        ans: "A full ACM is usually sparse and too expensive to store. Alternatives: Access Control Lists / ACLs (object-centric), Capabilities (subject-centric), and On-the-fly rules (compute dynamically from attributes).",
        note: ""
      }
    ]
  },
  {
    id: "w5",
    week: "Week 5",
    title: "ORCON, TCB & Cryptography Foundations",
    icon: "🔐",
    hasWeak: true,
    must: "Perfect Cipher / OTP、Symmetric vs Asymmetric (n(n-1)/2 vs 2n)、Hash vs MAC vs AE（要鑰匙？保什麼？）、ORCON / TCB。",
    skip: "Cryptanalysis 攻擊分類、Protection Ring 0–3 細節、DRM 6 要素細名、AES 歷史與 KDF 公式。",
    qas: [
      {
        weak: true,
        q: "Why is the One-Time Pad (OTP) a perfect cipher?",
        ans: "A perfect cipher gives zero reduction of the search space even when the attacker sees the ciphertext and knows the algorithm. OTP XORs plaintext with a truly random key of equal length used only once, so every possible plaintext could produce that ciphertext under a plausible key.",
        note: "🚨 弱項提醒：千萬別寫 'takes much time'（那是 Strong encryption）！必寫 'zero reduction of the search space'！"
      },
      {
        weak: true,
        q: "Advantage of Symmetric vs Asymmetric, and how Alice & Bob exchange confidential messages using PK/SK?",
        ans: "Symmetric (KE=KD) is much faster, but needs prior secret key exchange and n(n-1)/2 P2P keys. Asymmetric (PK/SK, 2n keys) is slower, yet solves the key distribution problem (no prior secret key exchange needed). To send confidentially: Alice encrypts with Bob's public key (PK_B), and Bob decrypts with Bob's private key (SK_B). For Bob->Alice: encrypt with PK_A, decrypt with SK_A.",
        note: "🚨 弱項提醒：寄秘密信要用「收件人」的公鑰 PK_B 鎖，千萬別寫成 SK_A！Asymmetric 優點是解決 key distribution，不是更快！"
      },
      {
        weak: true,
        q: "Compare Hash, MAC, and Authenticated Encryption (AE): keys required, security principles, and 3 hash qualities.",
        ans: "Hash: NO key; protects Integrity; 3 qualities = Preimage resistance, Weak collision resistance, Strong collision resistance (e.g., SHA-256). MAC: requires shared secret key; provides Authentication + Integrity (e.g., HMAC). AE: requires shared secret key; provides Confidentiality + Integrity (e.g., AES-GCM).",
        note: "🚨 弱項提醒：Hash 的 3 個性質（Preimage, Weak collision, Strong collision）一定要會拼！"
      }
    ]
  },
  {
    id: "w6",
    week: "Week 6",
    title: "Digital Signatures, PKI & Google Cloud Key Hierarchy",
    icon: "🪆",
    hasWeak: true,
    must: "Digital Signatures、PKI/CA/Chain of Trust、Google Cloud 4 層密鑰＋DEK/KEK 外洩急救。",
    skip: "X.509 證書 11 個欄位清單、90 天/20 版本/<20 位員工/gossiping 細節。",
    qas: [
      {
        weak: true,
        q: "How does Bob verify Alice's Digital Signature vs. Alice's Certificate? What if the message is modified, or if Intermediate CA C in A→B→C→X is compromised?",
        ans: "Digital signature: Bob verifies using Alice's public key (PK_A); if modified, verification fails because its cryptographic hash changes and no longer matches the decrypted signature. Certificate: binds an identity to a public key; Bob verifies Alice's certificate using the CA's public key (PK_CA). In chain A->B->C->X, if C is compromised, certificates from C and X can no longer be trusted.",
        note: "🚨 弱項提醒：驗 Alice 的「簽章」用 PK_A，驗 Alice 的「證書」用 PK_CA！C 外洩會影響 C 和 X！"
      },
      {
        weak: true,
        q: "Describe Google Cloud's 4-tier encryption key hierarchy and why separate DEKs per chunk are used.",
        ans: "Data chunks <- encrypted by unique DEK (AES-256-GCM) <- wrapped by KEK (in Google KMS) <- wrapped by KMS Master Key (in Root KMS) <- wrapped by Root KMS Master Key (RAM P2P distributor). Benefits: data isolation / limits the blast radius of a compromise, simplifies key rotation (re-wrap DEKs instead of re-encrypting chunks), and improves scalability.",
        note: "🚨 弱項提醒：第 3、4 層名字是 KMS Master Key 和 Root KMS Master Key；好處必寫 minimize blast radius！"
      },
      {
        weak: true,
        q: "What actions must be taken if (a) DEKs are compromised, or (b) a KEK is compromised?",
        ans: "(a) DEK compromised: generate new DEKs, re-encrypt affected existing data chunks with the new DEKs, and retire old DEKs. (b) KEK compromised: 1) Disable the compromised KEK and generate a new KEK; 2) Re-wrap all DEKs using the new KEK; 3) If any DEKs were exposed, replace those DEKs and re-encrypt the affected data.",
        note: "🚨 弱項提醒：KEK 被偷要先 Disable KEK（不是 disable DEK），KEK 對 DEK 用 re-wrap，DEK 對資料才是 re-encrypt！"
      }
    ]
  },
  {
    id: "w8",
    week: "Week 8",
    title: "Authentication, Needham-Schroeder & DoS / SYN Flood",
    icon: "🛂",
    hasWeak: true,
    must: "ID vs Auth + 5 要素、Biometrics 弱點、Needham-Schroeder 4 步＋Kerberos、Gresty、SYN Flood＋防禦、Speak-Up。",
    skip: "RockYou/PIN 統計數字、Kerberos 語法 user@REALM、queue 預設 8 條等數字。",
    qas: [
      {
        weak: true,
        q: "Distinguish Identification vs Authentication. Name two biometric vulnerabilities and one property of weak passwords.",
        ans: "Identification only claims an identity (e.g., entering a username); authentication verifies the claim is true (e.g., password). Biometric vulnerabilities: 1) Physical spoofing (e.g., wearing special glasses to fool face recognition); 2) Adversarial machine learning (subtle perturbations causing misclassification). Solved by MFA. Weak passwords have low entropy.",
        note: "🚨 弱項提醒：問 biometric vulnerabilities 時不要寫成 voice/fingerprint！必寫 Physical spoofing + Adversarial ML；弱密碼必寫 low entropy！"
      },
      {
        weak: true,
        q: "Needham-Schroeder: Write the 4 messages, explain why S encrypts separately, role of T_S & L, and relation to MIT Kerberos.",
        ans: "1) A->S: A, B; 2) S->A: {T_S, L, K_AB, B, {T_S, L, K_AB, A}_K_BS}_K_AS; 3) A->B: {T_S, L, K_AB, A}_K_BS, {A, T_A}_K_AB; 4) B->A: {T_A+1}_K_AB. S encrypts separately because A and B share different secret keys (K_AS, K_BS) with S and must not learn each other's key. T_S & L limit ticket lifetime to prevent replay attacks. MIT Kerberos extends Needham-Schroeder and is widely deployed in corporate networks (e.g., Microsoft Active Directory).",
        note: "🚨 弱項提醒：第 3 步給 B 的車票裡面是 A 的名字；要會解釋「分開加密」與「Kerberos 延伸自它、用於企業 Active Directory」！"
      },
      {
        weak: true,
        q: "Explain Gresty's framework, TCP SYN Flooding (+ why larger queue fails), and Speak-Up (why counter-intuitive + limitation).",
        ans: "Gresty: Consumer problem = MITM disrupting traffic; Producer problem = flooding requests to overwhelm the server. SYN flood: attacker sends spoofed SYNs; server sends SYN/ACKs and holds half-open connections without ACKs until queue fills. Larger queue fails long-term because attackers fill it too while wasting RAM. Speak-Up asks legitimate clients to send MORE traffic to crowd out maxed-out bots (counter-intuitive because normal defense reduces traffic). Limitation: increases congestion / fails if attackers have spare bandwidth.",
        note: "🚨 弱項提醒：Speak-Up 一定要明確回答「為什麼反直覺」，寫出 normal defense reduces traffic！"
      }
    ]
  },
  {
    id: "w9",
    week: "Week 9",
    title: "Firewalls, IDS/IPS & Auditing/Logging",
    icon: "🦉",
    hasWeak: true,
    must: "5 種 Firewall＋限制、Facebook Outage (BGP/SPOF)、IDS vs IPS、False Neg/Pos、Base-Rate 概念、Logging/Auditing/Policy。",
    skip: "Base-Rate Fallacy 數學計算、Windows 5 種 Event Log 細節、Audit Browser 工具細名。",
    qas: [
      {
        weak: false,
        q: "Give 2 firewall limitations, and distinguish packet filter vs stateful filter vs application-level gateway (+ port scan).",
        ans: "Limitations: 1) Cannot filter threats inside allowed traffic (e.g., HTTPS malware); 2) Limited protection against insider attacks. Packet filter checks IP/port/protocol only; Stateful filter also tracks connection state; Application-level gateway inspects application-layer content (e.g., HTTP requests). Repeated attempts to different ports indicate a port scan mapping open services.",
        note: ""
      },
      {
        weak: true,
        q: "Compare IDS vs IPS (and why both struggle with DoS), False Positive vs False Negative (with examples), and Base-Rate Fallacy.",
        ans: "IDS is reactive (alerts after attack starts); IPS is proactive (blocks malicious traffic). Both struggle with DoS floods because packets look legitimate except volume. False positive: harmless action flagged as attack (e.g., forgetful user mistyping password). False negative (WORSE): genuine attack undetected (e.g., zero-day ransomware). Base-rate fallacy: since real attacks are very rare, most raised IDS alarms are false positives.",
        note: "🚨 弱項提醒：題目如果叫你舉例，False Positive / False Negative 一定要各寫 1 個具體例子！"
      },
      {
        weak: true,
        q: "Explain Logging vs Auditing, Security Policy role, Logger/Analyzer/Notifier, Log Integrity, 3 DB log fields, and repeated failed logins followed by success.",
        ans: "Logging records events; Auditing analyzes logs. Security policy defines what is permitted and prohibited (telling us what to log and what counts as a violation). Logger records, Analyzer detects patterns, Notifier alerts admins (and may reconfigure rules). Editable logs let attackers hide traces. DB logs need: User ID (Who), Timestamp (When), Activity performed (What). Repeated failed logins then success = Brute-force / password-guessing attack.",
        note: "🚨 弱項提醒：DB 調查記 Who / When / What；連續登入失敗後成功＝Brute-force（千萬別再寫成 DoS！）！"
      }
    ]
  },
  {
    id: "w11",
    week: "Week 11",
    title: "Ethics, Responsible Disclosure, Cybercrime & GDPR vs PDPO",
    icon: "⚖️",
    hasWeak: true,
    must: "Belmont 3 原則、Honeypot 兩難、Responsible Disclosure 7 步、Cybercrime 3 類、Anon vs Pseud、HK ETO、GDPR vs PDPO 4 維度。",
    skip: "California CCPA、IEEE/ACM 原文、GDPR/PDPO 生效年月日、Certification/Cross-border 細項。",
    qas: [
      {
        weak: false,
        q: "Name the 3 Belmont Report principles, Honeypot ethical dilemma, 7 steps of Responsible Disclosure, and 3 Cybercrime categories.",
        ans: "Belmont: Respect for Persons (autonomy & consent), Beneficence (do no harm; maximize benefits, minimize risks), Distributive Justice (fair selection). Honeypot: blocking all traffic is safe but makes it useless. 7 steps: Latent flaw -> Discovery -> Notification -> Validation -> Resolution -> Release -> Follow-up. Cybercrime: Computer-specific (target: DDoS), Computer-assisted (tool: online Ponzi), Computer-incidental (records: dealer's PC).",
        note: ""
      },
      {
        weak: true,
        q: "Difference between Anonymization and Pseudonymization (stronger privacy + GDPR scope), and why an expired certificate cannot be trusted under HK ETO?",
        ans: "Anonymization permanently removes all identifiers (stronger privacy; falls OUTSIDE GDPR scope). Pseudonymization replaces names with IDs that can still be re-identified with extra info (STILL WITHIN GDPR scope). Under HK ETO, an expired certificate must NOT be trusted even with a valid signature: a valid digital signature must be (1) within validity period, (2) issued by a Recognized CA, and (3) not revoked/suspended.",
        note: "🚨 弱項提醒：一定要寫 Anonymization = OUTSIDE GDPR scope，Pseudonymization = WITHIN GDPR scope！"
      },
      {
        weak: true,
        q: "Compare EU GDPR vs. HK PDPO on Accountability, Consent, Breach Notification, and Data Subject Rights.",
        ans: "Accountability: GDPR mandatory (DPO, DPIA) vs PDPO recommended only. Consent: GDPR mandatory upfront vs PDPO not required initially, only express consent for a new purpose. Breach: GDPR mandatory (regulator + high-risk users) vs PDPO no mandatory requirement (recommended). Rights: GDPR gives erasure ('right to be forgotten'), portability, and objection vs PDPO has NO erasure/portability (only data access, correction, and direct-marketing opt-out).",
        note: "🚨 弱項提醒：PDPO 權利別只寫 'no'，要寫出有 access/correction + opt-out of direct marketing！拼字：portability, purpose。"
      }
    ]
  },
  {
    id: "w12",
    week: "Week 12",
    title: "Certification: FIPS 140-2 & Common Criteria",
    icon: "🏆",
    hasWeak: true,
    must: "FIPS 140-2 4 等級、Producer vs Consumer、PP vs ST、EAL5–7 要求與互認止步於 EAL4、CC 證書意義。",
    skip: "PP/ST 內部細項清單、EAL1–7 每級個別名稱、認證費用($100K-$750K)與時間數字。",
    qas: [
      {
        weak: false,
        q: "Does a CC certificate guarantee security? What is the difference between PP vs ST, Producer vs Consumer, and EAL5–7 vs EAL1–4?",
        ans: "No—a CC certificate only confirms proper evaluation in a good-faith effort to verify vendor claims (not absolute security or suitability). PP = generic checklist for a product category (e.g., firewalls); ST = specific vendor doc for one product/TOE (e.g., Cisco Firepower 2100). Producer = country that evaluates & issues certificates; Consumer = country that accepts them. EAL5–EAL7 require semiformal or formal (mathematical) methods; mutual recognition across 26 countries stops at EAL4 (US only accepts NSA for EAL5+).",
        note: ""
      },
      {
        weak: true,
        q: "FIPS 140-2: What are the main differences between Level 2 and Level 3, and how does Level 4 protect keys against tampering?",
        ans: "Level 2 requires tamper-evident physical protection (seals/locks) and role-based authentication (EAL2+ OS). Level 3 adds stronger tamper-resistance and identity-based authentication (EAL3 OS). Level 4 requires a complete protective envelope that detects unauthorized physical access and performs immediate zeroing (erasing) of cryptographic keys, plus environmental attack protection (EAL4+ OS).",
        note: "🚨 弱項提醒：務必背準這幾組英文詞：tamper-evident + role-based (L2)、tamper-resistant + identity-based (L3)、protective envelope + immediate zeroing of keys (L4)！"
      }
    ]
  }
];
