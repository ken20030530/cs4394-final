// CS4394 Kid-Friendly Interactive Classroom Engine
(function () {
  const STORAGE_KEY = "cs4394_kids_state_v1";
  let state = {
    view: "cram", // "cram" | "home" | "flashcards" | "w1".."w12"
    selfTest: false,
    dark: false,
    cramOnlyWeak: false,
    completedWeeks: {},
    fcFilter: "all",
    fcMode: "en2zh", // "en2zh" (see English name -> recall meaning) | "zh2en" (see kid hint -> recall exact English name!)
    fcIndex: 0,
    fcFlipped: false,
    fcKnown: {}
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    state = Object.assign(state, saved);
  } catch (e) {}

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        dark: state.dark,
        completedWeeks: state.completedWeeks,
        fcKnown: state.fcKnown
      }));
    } catch (e) {}
  }

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Build top week pills
  function renderNav() {
    const nav = document.getElementById("week-nav");
    nav.innerHTML = window.LESSONS.map(L => {
      const act = state.view === L.id ? "active" : "";
      const done = state.completedWeeks[L.id] ? "done-mark" : "";
      return `<button class="pill ${act} ${done}" onclick="goView('${L.id}')">${L.icon} ${L.weekNum}: ${L.shortTitle}</button>`;
    }).join("");

    document.getElementById("btn-cram").classList.toggle("active", state.view === "cram");
    document.getElementById("btn-home").classList.toggle("active", state.view === "home");
    document.getElementById("btn-flash").classList.toggle("active", state.view === "flashcards");
    document.getElementById("btn-quizmode").textContent = state.selfTest
      ? "👁️ 遮住英文：開（點卡片偷看）"
      : "🙈 遮住英文：關";
    document.getElementById("btn-theme").textContent = state.dark ? "☀️ 淺色" : "🌙 深色";
    document.body.classList.toggle("dark", state.dark);
  }

  // HOME VIEW
  function renderHome() {
    const doneCount = Object.keys(state.completedWeeks).filter(k => state.completedWeeks[k]).length;
    const totalWeeks = window.LESSONS.length;
    const pct = Math.round((doneCount / totalWeeks) * 100);
    const totalCards = window.LESSONS.reduce((a, b) => a + b.concepts.length, 0);

    return `
      <section class="teacher-hero">
        <div>
          <div class="teacher-tag">🦉 老師開講 · 小學生也能秒懂 CS4394</div>
          <h2>歡迎來到資安故事教室！<br/>10 堂故事課＋${totalCards} 張英文必背小卡</h2>
          <div class="story-bubble">
            <strong>老師對你說：</strong>不要被一大堆英文長名詞嚇到！每一堂課老師都會先用<strong>「城堡、電梯、套娃、警衛、蜂蜜罐」</strong>講一個小故事給你聽，讓你 10 秒懂原理；旁邊直接附上 <strong>Dr. Bruno 官方考點指定必背的英文原名、用途跟例子</strong>，加上可以點來玩的互動實驗室！
          </div>
          <div class="exam-badge-row">
            <span class="chip red">📅 ${esc(window.EXAM_META.date)}</span>
            <span class="chip">📝 4 大結構題 · 100 分 (70%)</span>
            <span class="chip amber">🧮 閉卷 · 務必帶計算機！</span>
          </div>
          <div style="margin-top:14px;">
            <div style="display:flex;justify-content:space-between;font-size:0.86rem;font-weight:700;">
              <span>你的上課進度：${doneCount} / ${totalWeeks} 堂課</span>
              <span>${pct}%</span>
            </div>
            <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
          </div>
          <div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap;">
            <button class="btn accent" onclick="goView('cram')">🎯 手機必看：10課重點＋簡單英文簡答（含 🚨 弱項）</button>
            <button class="btn primary" onclick="goView('w1')">🚀 從 Week 1 故事課開始</button>
            <button class="btn" onclick="goView('flashcards')">🃏 英文閃卡抽考</button>
          </div>
        </div>
        <div class="illus-box">
          <img src="img/w1_risk_castle.jpg" alt="CS4394 Castle Risk Story Illustration" />
          <div class="illus-caption">
            <b>怎麼用這間教室拿高分？</b><br/>
            1️⃣ 先看每週「故事大圖」＋玩一次「互動實驗室」→ 懂概念！<br/>
            2️⃣ 開啟右上角「🙈 遮住英文解析」→ 背熟 <b>Exact English Name + Purpose + Example</b>！<br/>
            3️⃣ 做完每週 2 題小考，再進「🃏 英文閃卡抽考」把名字背到滾瓜爛熟！
          </div>
        </div>
      </section>

      <section class="skip-box">
        <b>🚫 省力專區 — Dr. Bruno 投影片明確說「不用背」的內容（考前別浪費時間）：</b>
        <ul style="margin:6px 0 0;padding-left:20px;">
          ${window.EXAM_META.exclusions.map(x => `<li>${esc(x)}</li>`).join("")}
        </ul>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h3>🗺️ 10 堂必考故事地圖（點任一張卡片進教室！）</h3>
          <span class="chip green">100% 對應 study_guide_exam.pdf</span>
        </div>
        <div class="roadmap-grid">
          ${window.LESSONS.map(L => `
            <div class="roadmap-card" onclick="goView('${L.id}')">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="roadmap-wk">${L.icon} ${L.weekNum}</span>
                ${state.completedWeeks[L.id] ? '<span class="chip green">已學完 ✓</span>' : `<span class="chip">${L.concepts.length} 張卡</span>`}
              </div>
              <div class="roadmap-title">${esc(L.shortTitle)}</div>
              <div style="font-size:0.82rem;font-weight:700;color:var(--primary);">${esc(L.enTitle)}</div>
              <div class="roadmap-kid">${esc(L.kidHook.slice(0, 66))}…</div>
            </div>
          `).join("")}
        </div>
      </section>
    `;
  }

  // INTERACTIVE LAB HTML BUILDERS PER WEEK
  function renderLab(labType) {
    if (labType === "w1_ale") {
      return `
        <div class="lab-box">
          <div style="margin-bottom:10px;font-weight:700;">🧮 老師的 ALE 計算機實驗室（點下面按鈕一鍵帶入 Tutorial 1 真題，也可以自己改數字玩！）</div>
          <div class="step-pills">
            <button class="step-btn active" onclick="w1Preset('fire')">🔥 Tutorial 1 Q1：辦公室火災 ($800k)</button>
            <button class="step-btn" onclick="w1Preset('waf')">🛡️ Tutorial 1 Q2：買 WAF 划算嗎？</button>
            <button class="step-btn" onclick="w1Preset('bank')">🏦 銀行課堂例題：櫃員偷錢 ($648k)</button>
          </div>
          <div class="lab-grid-2">
            <div>
              <div class="lab-controls">
                <label class="field">Asset Value ($)<input type="number" id="w1-val" value="800000" oninput="calcW1()" /></label>
                <label class="field">Exposure Factor (%)<input type="number" id="w1-ef" value="60" oninput="calcW1()" /></label>
                <label class="field">ARO (次/年)<input type="number" step="0.001" id="w1-aro" value="0.1" oninput="calcW1()" /></label>
              </div>
              <div class="lab-result" id="w1-out"></div>
            </div>
            <div>
              <div class="lab-controls">
                <label class="field">ALE Before ($)<input type="number" id="w1-before" value="80000" oninput="calcW1Waf()" /></label>
                <label class="field">ALE After ($)<input type="number" id="w1-after" value="20000" oninput="calcW1Waf()" /></label>
                <label class="field">Control 年費 ($)<input type="number" id="w1-cost" value="15000" oninput="calcW1Waf()" /></label>
              </div>
              <div class="lab-result" id="w1-waf-out"></div>
            </div>
          </div>
        </div>`;
    }

    if (labType === "w2_blp") {
      return `
        <div class="lab-box">
          <div style="margin-bottom:10px;font-weight:700;">🕵️ BLP 秘密電梯判斷機（挑一個人的通行證＋一份文件，看他能不能 Read / Write！）</div>
          <div class="lab-controls">
            <label class="field">Subject 樓層
              <select id="w2-sl" onchange="calcW2()">
                <option value="0">U (Unclassified)</option>
                <option value="1">C (Confidential)</option>
                <option value="2" selected>S (Secret)</option>
                <option value="3">TS (Top Secret)</option>
              </select>
            </label>
            <label class="field">Subject 徽章
              <select id="w2-sc" onchange="calcW2()">
                <option value="">{ } 空集合</option>
                <option value="R">{Research}</option>
                <option value="M">{Military}</option>
                <option value="R,M" selected>{Research, Military}</option>
                <option value="R,M,F">{Research, Military, Finance}</option>
              </select>
            </label>
            <label class="field">Object 樓層
              <select id="w2-ol" onchange="calcW2()">
                <option value="0">U (Unclassified)</option>
                <option value="1">C (Confidential)</option>
                <option value="2" selected>S (Secret)</option>
                <option value="3">TS (Top Secret)</option>
              </select>
            </label>
            <label class="field">Object 徽章
              <select id="w2-oc" onchange="calcW2()">
                <option value="">{ } 空集合</option>
                <option value="R" selected>{Research}</option>
                <option value="M">{Military}</option>
                <option value="R,M">{Research, Military}</option>
                <option value="R,M,F">{Research, Military, Finance}</option>
              </select>
            </label>
          </div>
          <div class="lab-result" id="w2-out"></div>
        </div>`;
    }

    if (labType === "w3_covert") {
      return `
        <div class="lab-box">
          <div class="lab-grid-2">
            <div class="svg-wrap">
              <div style="font-weight:800;margin-bottom:6px;">🤫 兩種 Covert Channel 一眼分清</div>
              <svg viewBox="0 0 460 220" xmlns="http://www.w3.org/2000/svg">
                <rect x="8" y="10" width="212" height="200" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
                <text x="114" y="36" text-anchor="middle" font-size="14" font-weight="800" fill="#1d4ed8">Covert Storage Channel</text>
                <text x="114" y="56" text-anchor="middle" font-size="11" fill="#475569">改「共用物品屬性」傳暗號</text>
                <rect x="28" y="72" width="172" height="44" rx="8" fill="#ffffff" stroke="#93c5fd"/>
                <text x="114" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">S_H 建檔 = 1 / 刪檔 = 0</text>
                <text x="114" y="107" text-anchor="middle" font-size="10" fill="#64748b">(Modify shared file existence)</text>
                <text x="114" y="136" text-anchor="middle" font-size="16">⬇️</text>
                <rect x="28" y="146" width="172" height="48" rx="8" fill="#dbeafe" stroke="#2563eb"/>
                <text x="114" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">S_L 讀錯誤訊息解碼</text>
                <text x="114" y="183" text-anchor="middle" font-size="10" fill="#1e40af">"Access Denied" vs "Not Found"</text>

                <rect x="240" y="10" width="212" height="200" rx="14" fill="#fff7ed" stroke="#f97316" stroke-width="2"/>
                <text x="346" y="36" text-anchor="middle" font-size="14" font-weight="800" fill="#c2410c">Covert Timing Channel</text>
                <text x="346" y="56" text-anchor="middle" font-size="11" fill="#475569">改「反應快慢時間」傳暗號</text>
                <rect x="260" y="72" width="172" height="44" rx="8" fill="#ffffff" stroke="#fdba74"/>
                <text x="346" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">S_H 狂佔 CPU = 1 / 閒置 = 0</text>
                <text x="346" y="107" text-anchor="middle" font-size="10" fill="#64748b">(Modulate CPU response time)</text>
                <text x="346" y="136" text-anchor="middle" font-size="16">⏱️</text>
                <rect x="260" y="146" width="172" height="48" rx="8" fill="#ffedd5" stroke="#f97316"/>
                <text x="346" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">S_L 看時鐘測延遲解碼</text>
                <text x="346" y="183" text-anchor="middle" font-size="10" fill="#9a3412">變慢=1 · 很順=0（沒改檔案！）</text>
              </svg>
            </div>
            <div class="svg-wrap">
              <div style="font-weight:800;margin-bottom:6px;">🛡️ Kemmerer SRM 抓鬼表 ＋ Non-Interference</div>
              <table class="nice-table" style="font-size:0.82rem;margin-bottom:10px;">
                <tr><th>Shared Attribute</th><th>CreateFile (S_H)</th><th>OpenFile (S_L)</th><th>抓到暗號？</th></tr>
                <tr style="background:#fee2e2;"><td><b>File_Exists</b></td><td><b>M (Modify)</b></td><td><b>R (Reference)</b></td><td>🚨 <b>同列有 R+M！</b></td></tr>
                <tr><td>Private_Var</td><td>M</td><td>—</td><td>✅ 安全（沒人能 R）</td></tr>
              </table>
              <svg viewBox="0 0 420 88" xmlns="http://www.w3.org/2000/svg">
                <rect x="10" y="24" width="98" height="36" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
                <text x="59" y="47" text-anchor="middle" font-size="12" font-weight="800" fill="#991b1b">INTERNET</text>
                <line x1="108" y1="42" x2="152" y2="42" stroke="#059669" stroke-width="3"/>
                <polygon points="152,36 164,42 152,48" fill="#059669"/>
                <rect x="166" y="24" width="96" height="36" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
                <text x="214" y="47" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">Firewall</text>
                <line x1="262" y1="42" x2="306" y2="42" stroke="#059669" stroke-width="3"/>
                <polygon points="306,36 318,42 306,48" fill="#059669"/>
                <rect x="320" y="24" width="88" height="36" rx="10" fill="#d1fae5" stroke="#059669" stroke-width="2"/>
                <text x="364" y="47" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">LAN</text>
                <path d="M 59 60 Q 214 88 364 60" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>
                <text x="214" y="83" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">❌ Direct INTERNET → LAN FORBIDDEN (Non-transitive NI)</text>
              </svg>
            </div>
          </div>
        </div>`;
    }

    if (labType === "w4_lipner") {
      return `
        <div class="lab-box">
          <div style="margin-bottom:10px;font-weight:700;">🎂 實戰演練 Tutorial 3 Q6 — BLP + Biba (Lipner) 雙重關卡填格模擬器！</div>
          <div class="lab-controls">
            <label class="field">選 Subject（誰來操作？）
              <select id="w4-subj" onchange="calcW4()">
                <option value="sm">System Manager — Sec:(AM,{Prod,Dev}) | Int:(SL,∅)</option>
                <option value="pu" selected>Production User — Sec:(SL,{Prod}) | Int:(SL,{Prod})</option>
              </select>
            </label>
            <label class="field">選 Object（要碰哪個檔案？）
              <select id="w4-obj" onchange="calcW4()">
                <option value="pdata">Production Data — Sec:(SL,{Prod}) | Int:(SL,{Prod})</option>
                <option value="pcode" selected>Production Code — Sec:(SL,{Prod}) | Int:(OP,{Prod})</option>
                <option value="sprog">System Programs — Sec:(SL,∅) | Int:(SP,{Prod,Dev})</option>
              </select>
            </label>
          </div>
          <div class="lab-result" id="w4-out"></div>
          <div style="margin-top:14px;" class="svg-wrap">
            <div style="font-weight:800;margin-bottom:6px;">🏦 Clark-Wilson 流程 vs. 🧱 Chinese Wall 銀行隔離牆</div>
            <svg viewBox="0 0 740 130" xmlns="http://www.w3.org/2000/svg">
              <rect x="6" y="10" width="356" height="110" rx="12" fill="#f0fdf4" stroke="#059669" stroke-width="2"/>
              <text x="184" y="30" text-anchor="middle" font-size="12.5" font-weight="800" fill="#065f46">Clark-Wilson: UDI → TP → CDI (+ C4 Log & E4 SoD)</text>
              <rect x="18" y="48" width="76" height="44" rx="8" fill="#fee2e2" stroke="#dc2626"/>
              <text x="56" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#991b1b">Raw UDI</text>
              <text x="56" y="83" text-anchor="middle" font-size="9.5" fill="#7f1d1d">外部髒CSV</text>
              <text x="108" y="75" text-anchor="middle" font-size="16">➡️</text>
              <rect x="124" y="44" width="114" height="52" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
              <text x="181" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Certified TP</text>
              <text x="181" y="79" text-anchor="middle" font-size="9.5" fill="#92400e">E4: 核准人≠執行人</text>
              <text x="181" y="92" text-anchor="middle" font-size="9" fill="#b45309">C4: 寫進只增日誌</text>
              <text x="252" y="75" text-anchor="middle" font-size="16">➡️</text>
              <rect x="268" y="48" width="82" height="44" rx="8" fill="#d1fae5" stroke="#059669"/>
              <text x="309" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Safe CDI</text>
              <text x="309" y="83" text-anchor="middle" font-size="9.5" fill="#047857">IVP 定期驗</text>

              <rect x="378" y="10" width="356" height="110" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
              <text x="556" y="30" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1d4ed8">Chinese Wall (COI Class: Banking)</text>
              <rect x="394" y="46" width="102" height="54" rx="8" fill="#dbeafe" stroke="#2563eb"/>
              <text x="445" y="67" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Bank A (CD)</text>
              <text x="445" y="84" text-anchor="middle" font-size="9.5" fill="#1d4ed8">✅ 讀過了！</text>
              <rect x="514" y="42" width="18" height="62" rx="4" fill="#dc2626"/>
              <text x="523" y="76" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">牆</text>
              <rect x="548" y="46" width="102" height="54" rx="8" fill="#fee2e2" stroke="#dc2626"/>
              <text x="599" y="67" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991b1b">Bank B (CD)</text>
              <text x="599" y="84" text-anchor="middle" font-size="9.5" fill="#991b1b">❌ 動態禁止讀！</text>
              <rect x="662" y="46" width="62" height="54" rx="8" fill="#d1fae5" stroke="#059669"/>
              <text x="693" y="66" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">Oil Co X</text>
              <text x="693" y="82" text-anchor="middle" font-size="9" fill="#047857">別COI可讀</text>
            </svg>
          </div>
        </div>`;
    }

    if (labType === "w5_crypto") {
      return `
        <div class="lab-box">
          <div style="margin-bottom:10px;font-weight:700;">🔐 加密百寶箱轉盤（點選工具秒看「要不要鑰匙」＋「保護哪幾項安全原則」！）</div>
          <div class="step-pills" id="w5-btns">
            <button class="step-btn active" onclick="showW5('hash', this)">#️⃣ Hash</button>
            <button class="step-btn" onclick="showW5('sym', this)">🔑 Symmetric</button>
            <button class="step-btn" onclick="showW5('asym', this)">🗝️ Asymmetric</button>
            <button class="step-btn" onclick="showW5('mac', this)">🏷️ MAC</button>
            <button class="step-btn" onclick="showW5('ae', this)">🛡️ Authenticated Enc (AE)</button>
            <button class="step-btn" onclick="showW5('sig', this)">✍️ Digital Signature</button>
          </div>
          <div class="lab-result" id="w5-out" style="margin-bottom:14px;"></div>
          <div class="lab-controls">
            <label class="field">👥 試算 Peer-to-Peer 使用者人數 n：
              <input type="number" id="w5-n" value="100" min="2" max="10000" oninput="calcW5Keys()" />
            </label>
            <div class="lab-result" id="w5-keys-out" style="flex:1;"></div>
          </div>
        </div>`;
    }

    if (labType === "w6_gcloud") {
      return `
        <div class="lab-box">
          <div style="margin-bottom:10px;font-weight:700;">🚨 Google Cloud 四層套娃「糟糕！鑰匙掉了！」互動急救模擬器</div>
          <div class="step-pills">
            <button class="step-btn active" onclick="showW6('normal', this)">✅ 正常運作 (4-Tier Architecture)</button>
            <button class="step-btn" onclick="showW6('dek', this)">🔴 糟糕！DEK 被偷了！</button>
            <button class="step-btn" onclick="showW6('kek', this)">🟠 警報！KEK 被偷了！</button>
            <button class="step-btn" onclick="showW6('master', this)">💀 核爆！KMS Master Key 被偷了！</button>
          </div>
          <div class="lab-result" id="w6-out"></div>
        </div>`;
    }

    if (labType === "w8_ns") {
      return `
        <div class="lab-box">
          <div style="margin-bottom:10px;font-weight:700;">📨 Needham-Schroeder 4 步傳紙條播放器（一步步點完就會默寫！）</div>
          <div class="step-pills">
            <button class="step-btn active" onclick="showW8(1, this)">Step 1: A → S</button>
            <button class="step-btn" onclick="showW8(2, this)">Step 2: S → A</button>
            <button class="step-btn" onclick="showW8(3, this)">Step 3: A → B</button>
            <button class="step-btn" onclick="showW8(4, this)">Step 4: B → A</button>
          </div>
          <div class="lab-result" id="w8-out" style="margin-bottom:14px;"></div>
          <div class="svg-wrap">
            <div style="font-weight:800;margin-bottom:6px;">✈️ TCP SYN Flooding（為什麼櫃檯會被半開連線塞爆？）</div>
            <svg viewBox="0 0 740 116" xmlns="http://www.w3.org/2000/svg">
              <rect x="10" y="14" width="150" height="88" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
              <text x="85" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="#991b1b">😈 Attacker</text>
              <text x="85" y="63" text-anchor="middle" font-size="11" fill="#7f1d1d">偽造假來源 IP</text>
              <text x="85" y="83" text-anchor="middle" font-size="10.5" fill="#7f1d1d">狂寄 10,000 個 SYN!</text>

              <line x1="164" y1="34" x2="366" y2="34" stroke="#dc2626" stroke-width="3"/>
              <polygon points="366,28 378,34 366,40" fill="#dc2626"/>
              <text x="270" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">1. Flood of SYN</text>

              <line x1="378" y1="62" x2="176" y2="62" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="5,3"/>
              <polygon points="176,56 164,62 176,68" fill="#2563eb"/>
              <text x="270" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">2. Server 回 SYN/ACK (寄假地址)</text>

              <text x="270" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">3. ❌ 最後的 ACK 永遠不會來！</text>

              <rect x="384" y="14" width="346" height="88" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
              <text x="557" y="40" text-anchor="middle" font-size="13" font-weight="800" fill="#92400e">🖥️ Victim Server (Queue 已滿 100%!)</text>
              <text x="557" y="63" text-anchor="middle" font-size="11" fill="#78350f">[Half-Open] [Half-Open] [Half-Open] [Half-Open]...</text>
              <text x="557" y="85" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">合法用戶連不進來 → Availability 癱瘓！</text>
            </svg>
          </div>
        </div>`;
    }

    if (labType === "w9_audit") {
      return `
        <div class="lab-box">
          <div class="lab-grid-2">
            <div class="svg-wrap">
              <div style="font-weight:800;margin-bottom:6px;">🔄 Auditing 鐵三角回饋迴路</div>
              <svg viewBox="0 0 430 160" xmlns="http://www.w3.org/2000/svg">
                <rect x="10" y="12" width="410" height="32" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
                <text x="215" y="33" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">📜 先有 Clear Security Policy（決定要記什麼、什麼算違規！）</text>
                <rect x="10" y="64" width="118" height="48" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
                <text x="69" y="84" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e3a8a">1. Logger</text>
                <text x="69" y="101" text-anchor="middle" font-size="10" fill="#1d4ed8">抄 Who/When/What</text>
                <text x="142" y="93" text-anchor="middle" font-size="16">➡️</text>
                <rect x="156" y="64" width="118" height="48" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
                <text x="215" y="84" text-anchor="middle" font-size="12.5" font-weight="800" fill="#5b21b6">2. Analyzer</text>
                <text x="215" y="101" text-anchor="middle" font-size="10" fill="#6d28d9">抓異常模式</text>
                <text x="288" y="93" text-anchor="middle" font-size="16">➡️</text>
                <rect x="302" y="64" width="118" height="48" rx="10" fill="#d1fae5" stroke="#059669" stroke-width="2"/>
                <text x="361" y="84" text-anchor="middle" font-size="12.5" font-weight="800" fill="#065f46">3. Notifier</text>
                <text x="361" y="101" text-anchor="middle" font-size="10" fill="#047857">通知＋動態調整</text>
                <path d="M 361 112 Q 215 154 69 112" fill="none" stroke="#059669" stroke-width="2.2" stroke-dasharray="5,3"/>
                <text x="215" y="149" text-anchor="middle" font-size="10.5" font-weight="800" fill="#059669">↺ Feedback Loop: 根據結果動態修改 Logger / Analyzer 規則</text>
              </svg>
            </div>
            <div>
              <div style="font-weight:800;margin-bottom:6px;">🐶 IDS 警犬錯誤速查表（必考哪個比較慘！）</div>
              <table class="nice-table" style="font-size:0.84rem;">
                <tr><th>類型</th><th>發生什麼事？</th><th>嚴重程度</th></tr>
                <tr style="background:#fee2e2;">
                  <td><b>False Negative</b></td>
                  <td>真攻擊進來，IDS <b>沒抓到</b>（如新勒索病毒）</td>
                  <td>🚨 <b>WORSE! 更嚴重！</b>（已被入侵還不知道）</td>
                </tr>
                <tr>
                  <td><b>False Positive</b></td>
                  <td>好人正常操作，IDS <b>亂報警</b>（如忘密碼打錯 5 次）</td>
                  <td>⚠️ 太多誤報會害管理員關掉 IDS（Base-Rate Fallacy）</td>
                </tr>
              </table>
            </div>
          </div>
        </div>`;
    }

    if (labType === "w11_privacy") {
      return `
        <div class="lab-box">
          <div style="margin-bottom:10px;font-weight:700;">⚖️ Dr. Bruno 點名必考：EU GDPR vs. HK PDPO 四大維度 PK 台（點按鈕切換！）</div>
          <div class="step-pills">
            <button class="step-btn active" onclick="showW11('acc', this)">★ 1. Accountability & Governance</button>
            <button class="step-btn" onclick="showW11('con', this)">★ 2. Consent</button>
            <button class="step-btn" onclick="showW11('bre', this)">★ 3. Breach Notification</button>
            <button class="step-btn" onclick="showW11('rig', this)">★ 4. Data Subject Rights</button>
            <button class="step-btn" onclick="showW11('extra', this)">➕ Scope / Sensitive / Fines</button>
          </div>
          <div class="lab-result" id="w11-out" style="margin-bottom:14px;"></div>
          <div style="font-weight:700;margin-bottom:6px;">🪜 Responsible Disclosure 7 步驟階梯（按順序背起來！）</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            ${[
              "1. Latent Flaw (設計就有洞)",
              "2. Discovery (發現漏洞)",
              "3. Notification (私下通報+廠商收據)",
              "4. Validation (廠商重現驗證)",
              "5. Resolution (診斷+補丁+測試)",
              "6. Release (公開漏洞+修補)",
              "7. Follow-up (後續追蹤成效)"
            ].map(s => `<span class="chip purple">${s}</span>`).join("<span>➡️</span>")}
          </div>
        </div>`;
    }

    if (labType === "w12_cert") {
      return `
        <div class="lab-box">
          <div style="margin-bottom:10px;font-weight:700;">🏆 FIPS 140-2 四層保險箱升級階梯（點按鈕看每一級「新加了什麼裝備」！）</div>
          <div class="step-pills">
            <button class="step-btn active" onclick="showW12(1, this)">📦 Level 1 (Basic)</button>
            <button class="step-btn" onclick="showW12(2, this)">🔒 Level 2 (Tamper-Evident)</button>
            <button class="step-btn" onclick="showW12(3, this)">🛡️ Level 3 (Tamper-Resistant)</button>
            <button class="step-btn" onclick="showW12(4, this)">💎 Level 4 (Zeroing Envelope)</button>
          </div>
          <div class="lab-result" id="w12-out" style="margin-bottom:14px;"></div>
          <table class="nice-table" style="font-size:0.86rem;">
            <tr><th>Common Criteria 對比組</th><th>左邊（考場英文關鍵字）</th><th>右邊（考場英文關鍵字）</th></tr>
            <tr><td><b>Producer vs. Consumer</b></td><td><b>Producer:</b> Evaluates products & <b>issues</b> CC certificates</td><td><b>Consumer:</b> <b>Accepts/recognizes</b> certificates (does not issue)</td></tr>
            <tr><td><b>PP vs. ST</b></td><td><b>Protection Profile (PP):</b> Brand-agnostic checklist for a <b>product category</b> (e.g., any Firewall)</td><td><b>Security Target (ST):</b> Vendor doc for a <b>specific product / TOE</b> (e.g., Cisco Firepower 2100)</td></tr>
            <tr><td><b>EAL1–4 vs. EAL5–7</b></td><td><b>EAL1–EAL4:</b> Mutually recognized by all <b>26 countries</b></td><td><b>EAL5–EAL7:</b> Requires <b>formal/semiformal math methods</b>; mutual recognition stops at EAL4 (US NSA only)</td></tr>
          </table>
        </div>`;
    }
    return "";
  }

  // LESSON VIEW
  function renderLesson(id) {
    const idx = window.LESSONS.findIndex(x => x.id === id);
    const L = window.LESSONS[idx];
    const prev = idx > 0 ? window.LESSONS[idx - 1] : null;
    const next = idx < window.LESSONS.length - 1 ? window.LESSONS[idx + 1] : null;
    const blurCls = state.selfTest ? "blurred" : "";

    return `
      <section class="teacher-hero" style="${L.image ? "" : "grid-template-columns:1fr;"}">
        <div>
          <div class="teacher-tag">${L.icon} ${L.weekNum} · ${esc(L.enTitle)}</div>
          <h2>${esc(L.shortTitle)}</h2>
          <div class="story-bubble">
            <strong>👩‍🏫 老師講故事給小學生聽：</strong><br/>${L.story}
          </div>
          <div class="exam-badge-row">
            ${L.examFocus.map(f => `<span class="chip">🎯 ${esc(f)}</span>`).join("")}
          </div>
        </div>
        ${L.image ? `
          <div class="illus-box">
            <img src="${L.image}" alt="${esc(L.enTitle)}" />
            <div class="illus-caption">${L.imageCaption}</div>
          </div>` : ""}
      </section>

      ${L.skipNote ? `<div class="skip-box">${L.skipNote}</div>` : ""}

      <section class="section-card">
        <div class="section-head">
          <h3>🧪 互動圖解＆動手玩（玩完就忘不掉！）</h3>
        </div>
        ${renderLab(L.labType)}
      </section>

      <section class="section-card">
        <div class="section-head">
          <h3>🎒 考場必背英文小卡（共 ${L.concepts.length} 張 · 記清楚英文名字＋用途＋例子！）</h3>
          <button class="btn" onclick="toggleSelfTest()">${state.selfTest ? "👁️ 顯示全部英文解析" : "🙈 遮住英文解析自測"}</button>
        </div>
        <div class="cards-grid">
          ${L.concepts.map((c, ci) => `
            <article class="concept-card ${c.hot ? "hot" : ""}">
              <div class="concept-top">
                <div class="en-name">${esc(c.name)}</div>
                ${c.hot ? '<span class="hot-tag">🔥 必考</span>' : ""}
              </div>
              <div class="kid-box">🧒 <b>白話秒懂：</b>${esc(c.kid)}</div>
              <div class="en-detail ${blurCls}" onclick="this.classList.remove('blurred')" title="點擊揭曉">
                <span class="lbl">What It Does (Exam English)</span>
                <p>${esc(c.what)}</p>
                <span class="lbl ex">Concrete Example (Exam English)</span>
                <p>${esc(c.example)}</p>
              </div>
            </article>
          `).join("")}
        </div>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h3>✅ 下課前 2 題隨堂小考（直取 Exercises / Tutorials 原味考題）</h3>
          <button class="btn ${state.completedWeeks[L.id] ? "primary" : ""}" onclick="toggleWeekDone('${L.id}')">
            ${state.completedWeeks[L.id] ? "✅ 已標記學會這週！" : "☐ 標記這週我學會了"}
          </button>
        </div>
        ${L.quizzes.map((q, qi) => `
          <div class="quiz-item" id="quiz-${L.id}-${qi}">
            <div class="quiz-q">${esc(q.q)}</div>
            <div class="quiz-opts">
              ${q.opts.map((o, oi) => `<button class="quiz-opt" onclick="answerQuiz('${L.id}', ${qi}, ${oi})">${String.fromCharCode(65 + oi)}. ${esc(o)}</button>`).join("")}
            </div>
            <div class="quiz-fb" id="qfb-${L.id}-${qi}"></div>
          </div>
        `).join("")}
      </section>

      <div class="footer-nav">
        ${prev ? `<button class="btn" onclick="goView('${prev.id}')">⬅️ 上一堂：${prev.weekNum} ${prev.shortTitle}</button>` : `<button class="btn" onclick="goView('home')">🏠 回 1 分鐘地圖</button>`}
        ${next ? `<button class="btn accent" onclick="goView('${next.id}')">下一堂：${next.weekNum} ${next.shortTitle} ➡️</button>` : `<button class="btn accent" onclick="goView('flashcards')">🃏 全部學完！去刷英文閃卡抽考 ➡️</button>`}
      </div>
    `;
  }

  // FLASHCARD ARENA VIEW
  function getAllFlashcards() {
    const list = [];
    window.LESSONS.forEach(L => {
      if (state.fcFilter !== "all" && state.fcFilter !== L.id) return;
      L.concepts.forEach((c, idx) => {
        list.push({ key: `${L.id}_${idx}`, week: L.weekNum, icon: L.icon, ...c });
      });
    });
    return list;
  }

  function renderFlashcards() {
    const cards = getAllFlashcards();
    if (state.fcIndex >= cards.length) state.fcIndex = 0;
    const cur = cards[state.fcIndex];
    const knownCount = cards.filter(c => state.fcKnown[c.key]).length;

    return `
      <section class="section-card">
        <div class="section-head">
          <h3>🃏 終極英文名詞閃卡抽考（記清楚英文名字＋用途＋例子！）</h3>
          <span class="chip green">本篩選已記住：${knownCount} / ${cards.length}</span>
        </div>
        <div class="step-pills">
          <button class="step-btn ${state.fcMode === "zh2en" ? "active" : ""}" onclick="setFcMode('zh2en')">🧠 進階背名字模式：看白話提示 → 拼出英文原名！</button>
          <button class="step-btn ${state.fcMode === "en2zh" ? "active" : ""}" onclick="setFcMode('en2zh')">📖 定義例子模式：看英文原名 → 說出用途＋例子！</button>
        </div>
        <div class="step-pills">
          <button class="step-btn ${state.fcFilter === "all" ? "active" : ""}" onclick="setFcFilter('all')">全部 10 週</button>
          ${window.LESSONS.map(L => `<button class="step-btn ${state.fcFilter === L.id ? "active" : ""}" onclick="setFcFilter('${L.id}')">${L.weekNum}</button>`).join("")}
        </div>

        <div class="flashcard-stage">
          <div style="font-size:0.88rem;color:var(--muted);margin-bottom:8px;">
            第 <b>${state.fcIndex + 1}</b> / ${cards.length} 張 · ${cur.icon} ${cur.week} ${cur.hot ? "· 🔥 必考" : ""} ${state.fcKnown[cur.key] ? "· ✅ 已記住" : ""}
          </div>
          <div class="flashcard-box" onclick="flipFc()">
            ${state.fcMode === "en2zh" ? `
              <div style="font-size:0.82rem;color:var(--muted);font-weight:700;">問自己：這個英文名詞有什麼用？舉一個英文例子！</div>
              <div class="fc-big">${esc(cur.name)}</div>
            ` : `
              <div style="font-size:0.82rem;color:var(--muted);font-weight:700;">問自己：這個概念的「準確英文名稱 (Exact English Name)」叫什麼？（已自動遮住英文防劇透！）</div>
              <div style="font-size:1.12rem;font-weight:800;color:var(--text);">🧒 ${esc(cur.kid.replace(/\([A-Za-z0-9\s\-_/*≥≤→,:']+\)/g, "(____)").replace(/[A-Za-z][A-Za-z0-9\-_/*]{2,}/g, "____"))}</div>
            `}

            ${state.fcFlipped ? `
              <div class="fc-back">
                <p><b>🏷️ Exact English Name:</b> <span style="color:var(--primary);font-weight:800;">${esc(cur.name)}</span></p>
                <p><b>🧒 小學生一句話：</b>${esc(cur.kid)}</p>
                <p><b>✍️ What It Does:</b> ${esc(cur.what)}</p>
                <p><b>💡 Concrete Example:</b> ${esc(cur.example)}</p>
              </div>
            ` : `<div class="chip amber">👆 點擊卡片翻面看英文標準答案</div>`}
          </div>
          <div style="display:flex;justify-content:center;gap:10px;margin-top:16px;flex-wrap:wrap;">
            <button class="btn" onclick="moveFc(-1)">⬅️ 上一張</button>
            <button class="btn primary" onclick="markFc(true)">✅ 我記住了！下一張</button>
            <button class="btn accent" onclick="markFc(false)">🔁 還不熟，下一張</button>
            <button class="btn" onclick="shuffleFc()">🎲 隨機抽一張</button>
          </div>
        </div>
      </section>
    `;
  }

  function fmtHighlight(s) {
    return esc(s).replace(/==([^=]+)==/g, "<mark>$1</mark>");
  }

  // CRAM PLAYBOOK VIEW (3-Step Final Sprint: Remember -> Simple Comparisons -> Exam English + Q&As)
  function renderCram() {
    const blurCls = state.selfTest ? "blurred" : "";
    const weakCount = window.CRAM_PLAYBOOK.reduce((acc, w) => acc + w.qas.filter(q => q.weak).length, 0);
    const totalQas = window.CRAM_PLAYBOOK.reduce((acc, w) => acc + w.qas.length, 0);

    return `
      <section class="section-card">
        <div class="section-head">
          <h3>🎯 最後衝刺三步驟：要記什麼 → 簡單對比 → 考場怎麼寫</h3>
          <span class="chip red">📅 ${esc(window.EXAM_META.date)} · 閉卷帶計算機！</span>
        </div>
        <div style="font-size:0.88rem;color:var(--muted);margin-bottom:10px;">
          💡 <b>最後溫書用法：</b>開啟「🙈 遮住考場英文」→ 先看每課 <b>① 你要記什麼</b> 自己想一輪 → 再打開 <b>② 簡單對比</b> 跟 <b>③ 考場怎麼寫</b> 對答案！
        </div>
        <div class="step-pills">
          <button class="step-btn ${!state.cramOnlyWeak ? "active" : ""}" onclick="setCramFilter(false)">📚 全部 10 課衝刺 (${totalQas} 題)</button>
          <button class="step-btn ${state.cramOnlyWeak ? "active" : ""}" onclick="setCramFilter(true)">🚨 只看我的弱項題 (${weakCount} 題)</button>
          <button class="step-btn" onclick="toggleSelfTest()">${state.selfTest ? "👁️ 顯示全部考場英文" : "🙈 遮住考場英文自測（點卡片偷看）"}</button>
        </div>
        <div class="step-pills">
          ${window.CRAM_PLAYBOOK.map(w => `<a class="pill" style="text-decoration:none;" href="#cram-${w.id}">${w.icon} ${w.week}</a>`).join("")}
        </div>
      </section>

      <section class="trap-banner">
        <h3>🚨 你的個人專屬 7 大考場避雷針（出門前必看！）</h3>
        <ul class="trap-list">
          ${window.PERSONAL_TRAPS.map(t => `<li>${esc(t)}</li>`).join("")}
        </ul>
      </section>

      ${window.CRAM_PLAYBOOK.map(w => {
        const qas = state.cramOnlyWeak ? w.qas.filter(q => q.weak) : w.qas;
        if (qas.length === 0) return "";
        return `
          <section class="cram-week" id="cram-${w.id}">
            <div class="cram-week-head">
              <h3>${w.icon} ${esc(w.week)} — ${esc(w.title)}</h3>
              <button class="btn" onclick="goView('${w.id}')">📖 看圖解故事課</button>
            </div>

            <div class="cram-step-box">
              <div class="cram-step-title">① 這課你要記什麼？（先自己在腦海想一次！）</div>
              <ol class="cram-recall-list">
                ${w.mustRemember.map(m => `<li>${esc(m)}</li>`).join("")}
              </ol>
            </div>

            <div class="cram-compares">
              ${w.compares.map(cmp => `
                <div class="cram-cmp-card">
                  <div class="cram-cmp-title">${esc(cmp.title)}</div>
                  <div class="cram-cmp-rows">
                    ${cmp.rows.map(r => `
                      <div class="cram-cmp-row">
                        <div class="cram-cmp-k">${esc(r.k)}</div>
                        <div class="cram-cmp-v">${fmtHighlight(r.v)}</div>
                      </div>
                    `).join("")}
                  </div>
                </div>
              `).join("")}
            </div>

            <div class="cram-exam-box">
              <div class="cram-step-title" style="color:var(--green);">✍️ ③ 考場怎麼寫（簡單英文必背句）</div>
              <div class="cram-points" style="margin-bottom:0;">
                ${w.examLines.map(x => `
                  <div class="cram-pt ${blurCls}" onclick="this.classList.remove('blurred')" title="點擊顯示">
                    <div class="cram-pt-lbl">${esc(x.label)}</div>
                    <div>${fmtHighlight(x.en)}</div>
                  </div>
                `).join("")}
              </div>
            </div>

            <div class="cram-skip"><b>❌ 不用背：</b>${esc(w.skip)}</div>

            <div class="cram-ex-title">📝 題目例子（簡化版，好背拿滿分！）</div>
            ${qas.map(item => `
              <div class="cram-qa ${item.weak ? "is-weak" : ""}">
                <div class="cram-q">
                  <span>❓ ${esc(item.q)}</span>
                  ${item.weak ? '<span class="weak-badge">🚨 你的弱項</span>' : ""}
                </div>
                <div class="cram-a ${blurCls}" onclick="this.classList.remove('blurred')" title="點擊揭曉">
                  <b style="color:var(--green);">✍️ 好背英文回答：</b>
                  ${esc(item.ans)}
                </div>
                ${item.note ? `<div class="cram-note">${esc(item.note)}</div>` : ""}
              </div>
            `).join("")}
          </section>
        `;
      }).join("")}
    `;
  }

  // MASTER RENDER
  function render() {
    renderNav();
    const app = document.getElementById("app");
    if (state.view === "cram") {
      app.innerHTML = renderCram();
    } else if (state.view === "home") {
      app.innerHTML = renderHome();
    } else if (state.view === "flashcards") {
      app.innerHTML = renderFlashcards();
    } else {
      app.innerHTML = renderLesson(state.view);
      // Init interactive lab defaults
      if (state.view === "w1") { window.calcW1(); window.calcW1Waf(); }
      if (state.view === "w2") { window.calcW2(); }
      if (state.view === "w4") { window.calcW4(); }
      if (state.view === "w5") { window.showW5("hash"); window.calcW5Keys(); }
      if (state.view === "w6") { window.showW6("normal"); }
      if (state.view === "w8") { window.showW8(1); }
      if (state.view === "w11") { window.showW11("acc"); }
      if (state.view === "w12") { window.showW12(1); }
    }
  }

  // GLOBAL HANDLERS
  window.goView = function (v) {
    state.view = v;
    render();
    window.scrollTo(0, 0);
  };
  window.toggleTheme = function () {
    state.dark = !state.dark;
    saveState();
    renderNav();
  };
  window.toggleSelfTest = function () {
    state.selfTest = !state.selfTest;
    render();
  };
  window.setCramFilter = function (onlyWeak) {
    state.cramOnlyWeak = onlyWeak;
    render();
  };
  window.toggleWeekDone = function (id) {
    state.completedWeeks[id] = !state.completedWeeks[id];
    saveState();
    render();
  };
  window.answerQuiz = function (lid, qi, oi) {
    const L = window.LESSONS.find(x => x.id === lid);
    const q = L.quizzes[qi];
    const box = document.getElementById(`quiz-${lid}-${qi}`);
    const btns = box.querySelectorAll(".quiz-opt");
    btns.forEach((b, idx) => {
      b.classList.remove("correct", "wrong");
      if (idx === q.ans) b.classList.add("correct");
      else if (idx === oi) b.classList.add("wrong");
    });
    const fb = document.getElementById(`qfb-${lid}-${qi}`);
    const ok = oi === q.ans;
    fb.className = "quiz-fb show " + (ok ? "ok" : "no");
    fb.innerHTML = (ok ? "🎉 <b>答對了！老師給你一顆星星！</b> " : "💪 <b>差一點點！別灰心，聽老師說：</b> ") + esc(q.explain);
  };

  // Flashcard handlers
  window.setFcMode = function (m) { state.fcMode = m; state.fcFlipped = false; render(); };
  window.setFcFilter = function (f) { state.fcFilter = f; state.fcIndex = 0; state.fcFlipped = false; render(); };
  window.flipFc = function () { state.fcFlipped = !state.fcFlipped; render(); };
  window.moveFc = function (d) {
    const len = getAllFlashcards().length;
    state.fcIndex = (state.fcIndex + d + len) % len;
    state.fcFlipped = false;
    render();
  };
  window.markFc = function (known) {
    const cards = getAllFlashcards();
    const cur = cards[state.fcIndex];
    state.fcKnown[cur.key] = known;
    saveState();
    window.moveFc(1);
  };
  window.shuffleFc = function () {
    const len = getAllFlashcards().length;
    state.fcIndex = Math.floor(Math.random() * len);
    state.fcFlipped = false;
    render();
  };

  // LAB 1: ALE Calculator
  window.w1Preset = function (type) {
    if (type === "fire") {
      document.getElementById("w1-val").value = 800000;
      document.getElementById("w1-ef").value = 60;
      document.getElementById("w1-aro").value = 0.1;
      window.calcW1();
    } else if (type === "waf") {
      document.getElementById("w1-before").value = 80000;
      document.getElementById("w1-after").value = 20000;
      document.getElementById("w1-cost").value = 15000;
      window.calcW1Waf();
    } else if (type === "bank") {
      document.getElementById("w1-val").value = 3240;
      document.getElementById("w1-ef").value = 100;
      document.getElementById("w1-aro").value = 200;
      window.calcW1();
    }
  };
  window.calcW1 = function () {
    const v = Number(document.getElementById("w1-val").value) || 0;
    const ef = (Number(document.getElementById("w1-ef").value) || 0) / 100;
    const aro = Number(document.getElementById("w1-aro").value) || 0;
    const sle = v * ef;
    const ale = sle * aro;
    document.getElementById("w1-out").innerHTML = `
      <div>① <b>SLE</b> = $${v.toLocaleString()} × ${(ef * 100).toFixed(0)}% = <b style="color:var(--primary);">$${sle.toLocaleString()}</b></div>
      <div>② <b>ALE</b> = $${sle.toLocaleString()} × ${aro} = <b style="color:var(--accent);font-size:1.15rem;">$${ale.toLocaleString()} / year</b></div>
      <div style="font-size:0.84rem;color:var(--muted);margin-top:4px;">🧒 白話：平均每年大概會虧這麼多錢，數字越大越要優先處理！</div>`;
  };
  window.calcW1Waf = function () {
    const b = Number(document.getElementById("w1-before").value) || 0;
    const a = Number(document.getElementById("w1-after").value) || 0;
    const c = Number(document.getElementById("w1-cost").value) || 0;
    const sv = b - a - c;
    document.getElementById("w1-waf-out").innerHTML = `
      <div><b>Safeguard Value</b> = $${b.toLocaleString()} − $${a.toLocaleString()} − $${c.toLocaleString()} = <b style="color:${sv > 0 ? "var(--green)" : "var(--red)"};font-size:1.15rem;">${sv >= 0 ? "+" : ""}$${sv.toLocaleString()}</b></div>
      <div style="font-size:0.85rem;margin-top:4px;">${sv > 0 ? "✅ <b>划算！應該買！</b>（省下來的虧損比防禦年費還多！）" : "❌ <b>不划算！</b>（花太多錢買防禦，不如不買或換策略！）"}</div>`;
  };

  // LAB 2: BLP Dominates & ACM
  window.calcW2 = function () {
    const lvls = ["U", "C", "S", "TS"];
    const sl = Number(document.getElementById("w2-sl").value);
    const ol = Number(document.getElementById("w2-ol").value);
    const sc = new Set((document.getElementById("w2-sc").value || "").split(",").filter(Boolean));
    const oc = new Set((document.getElementById("w2-oc").value || "").split(",").filter(Boolean));
    const sup = (a, b) => [...b].every(x => a.has(x));
    const sDomO = sl >= ol && sup(sc, oc);
    const oDomS = ol >= sl && sup(oc, sc);
    let perm = "N/A (-)", kid = "兩個標籤無法比較 (Incomparable)！既不能讀也不能寫！";
    if (sDomO && oDomS) { perm = "RW (Read & Write)"; kid = "一模一樣！同時滿足 Read Down 和 Write Up，所以唯一能拿 RW！"; }
    else if (sDomO) { perm = "R (Read Only)"; kid = "人 Dominates 文件 → 只能往下讀 (Simple Security)，不能往下寫 (No Write Down)！"; }
    else if (oDomS) { perm = "W (Write Only)"; kid = "文件 Dominates 人 → 只能往上寫 (*-Property)，不能偷看樓上 (No Read Up)！"; }
    document.getElementById("w2-out").innerHTML = `
      <div><b>Subject:</b> (${lvls[sl]}, {${[...sc].join(", ")}}) &nbsp; vs &nbsp; <b>Object:</b> (${lvls[ol]}, {${[...oc].join(", ")}})</div>
      <div style="margin:6px 0;">• Subject Dominates Object (可 Read)? <b>${sDomO ? "✅ YES" : "❌ NO"}</b> &nbsp;|&nbsp; Object Dominates Subject (可 Write)? <b>${oDomS ? "✅ YES" : "❌ NO"}</b></div>
      <div>🎯 <b>BLP ACM 格子答案：</b> <span class="chip green" style="font-size:0.98rem;">${perm}</span></div>
      <div style="font-size:0.88rem;margin-top:6px;">🧒 ${kid}</div>`;
  };

  // LAB 4: Tutorial 3 Q6 Lipner Dual Check
  window.calcW4 = function () {
    const s = document.getElementById("w4-subj").value;
    const o = document.getElementById("w4-obj").value;
    const data = {
      sm_pdata: { blp: "R (AM,{Prod,Dev} > SL,{Prod})", biba: "R (SL,∅ < SL,{Prod})", fin: "R", why: "兩個模型都只給 R → 交集就是 R！" },
      sm_pcode: { blp: "R (AM,{Prod,Dev} > SL,{Prod})", biba: "R (SL,∅ < OP,{Prod})", fin: "R", why: "兩個模型都給 R → 交集就是 R！" },
      sm_sprog: { blp: "R (AM,{Prod,Dev} > SL,∅)", biba: "R (SL,∅ < SP,{Prod,Dev})", fin: "R", why: "兩個模型都給 R → 交集就是 R！" },
      pu_pdata: { blp: "RW (標籤完全相等 SL,{Prod})", biba: "RW (標籤完全相等 SL,{Prod})", fin: "RW", why: "兩邊都完全相等拿到 RW → 交集是 RW！" },
      pu_pcode: { blp: "RW (安全標籤相等 SL,{Prod})", biba: "R (完整度 SL < OP，不能向上寫！)", fin: "R", why: "陷阱題！BLP 說可以寫，但 Biba 說不能把低完整度寫去高完整度的程式碼 → 取交集只剩 R！" },
      pu_sprog: { blp: "R (SL,{Prod} > SL,∅)", biba: "R (SL,{Prod} < SP,{Prod,Dev})", fin: "R", why: "BLP 只給 R、Biba 也只給 R → 交集是 R！" }
    };
    const r = data[`${s}_${o}`];
    document.getElementById("w4-out").innerHTML = `
      <div>1️⃣ <b>Confidentiality (BLP):</b> ${r.blp}</div>
      <div>2️⃣ <b>Integrity (Biba Strict):</b> ${r.biba}</div>
      <div style="margin-top:8px;">🎯 <b>Lipner ACM 交集最終答案：</b> <span class="chip green" style="font-size:1rem;">${r.fin}</span></div>
      <div style="font-size:0.88rem;margin-top:5px;">🧒 ${r.why}</div>`;
  };

  // LAB 5: Crypto Toolbox
  const w5Info = {
    hash: { title: "Cryptographic Hash Function (SHA-256, SHA-512)", key: "❌ NO KEY REQUIRED!", principles: "✅ Integrity ONLY", kid: "免鑰匙的「數位指紋機」，改一個字指紋就大變，用來抓竄改，但大家還是看得懂原文（不保密）！" },
    sym: { title: "Symmetric Encryption (AES-128/256, OTP)", key: "🔑 Shared Secret Key (KE = KD) — needs Key Exchange!", principles: "✅ Confidentiality", kid: "同一把鑰匙鎖跟開，速度超快適合鎖大檔案，但事前要偷偷交鑰匙！" },
    asym: { title: "Asymmetric Encryption (RSA)", key: "🗝️ Public Key (PK) + Private Key (SK) — NO secret key exchange!", principles: "✅ Confidentiality (+ Solves Key Distribution)", kid: "公開鎖頭隨便別人鎖、私密鑰匙只有自己能開，完美解決交鑰匙難題！" },
    mac: { title: "Message Authentication Code (HMAC, AES-CMAC)", key: "🔑 Pre-shared Secret Key (K)", principles: "✅ Authentication + ✅ Integrity", kid: "用雙方秘密鑰匙蓋出的防偽貼紙！證明沒被改而且來自知道鑰匙的人，但不能防抵賴（雙方都有同一把鑰匙）。" },
    ae: { title: "Authenticated Encryption (AES-GCM, AES-CCM)", key: "🔑 Shared Secret Key (K)", principles: "✅ Confidentiality + ✅ Integrity", kid: "二合一超級寶箱：既保密又防篡改，只要密文被改過半個 bit 解密直接拒收！" },
    sig: { title: "Digital Signature (RSA Signature, ECDSA)", key: "🗝️ Sign with Signer's Private Key (SK) / Verify with Public Key (PK)", principles: "✅ Authentication + ✅ Integrity + ✅ Non-repudiation", kid: "只有本人有私鑰能簽名，大家用公鑰就能驗真假，而且永遠不能耍賴抵賴！" }
  };
  window.showW5 = function (k, btn) {
    if (btn) {
      btn.parentElement.querySelectorAll(".step-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    }
    const d = w5Info[k];
    document.getElementById("w5-out").innerHTML = `
      <div style="font-size:1.06rem;font-weight:800;color:var(--primary);">${d.title}</div>
      <div style="margin:6px 0;"><b>是否需要鑰匙？</b> <span class="chip amber">${d.key}</span> &nbsp; <b>保護原則：</b> <span class="chip green">${d.principles}</span></div>
      <div>🧒 ${d.kid}</div>`;
  };
  window.calcW5Keys = function () {
    const n = Math.max(2, Number(document.getElementById("w5-n").value) || 2);
    const sym = (n * (n - 1)) / 2;
    const asym = 2 * n;
    document.getElementById("w5-keys-out").innerHTML = `
      <b>${n} 人兩兩溝通所需鑰匙數：</b> Symmetric <code>n(n-1)/2</code> = <b style="color:var(--red);">${sym.toLocaleString()}</b> 把 vs. Asymmetric <code>2n</code> = <b style="color:var(--green);">${asym.toLocaleString()}</b> 把！`;
  };

  // LAB 6: Google Cloud Compromise
  const w6Info = {
    normal: "💎 <b>正常 4 層套娃：</b>Data Chunk ← encrypted by unique <b>DEK</b> (AES-256-GCM) ← wrapped by <b>KEK</b> in Google KMS (non-exportable, ACLs, rotated) ← wrapped by <b>KMS Master Key</b> (Root KMS) ← wrapped by <b>Root KMS Master Key</b> (RAM-only P2P). 好處：縮小爆炸半徑、換 KEK 只要重包 DEK 不必重加密資料、好擴充！",
    dek: "🔴 <b>DEK 被偷了！（爆炸半徑小：只影響那一塊 Data Chunk！）</b><br/>✍️ <b>考場必寫搶救步驟 (Exercises 5 Q10)：</b>1) Generate new replacement DEKs; 2) <b>Re-encrypt all existing affected data chunks</b> using the new DEKs (rotating alone does NOT protect previously encrypted data!); 3) Retire the compromised DEKs.",
    kek: "🟠 <b>KEK 被偷了！（危險：壞人可解開所有被該 KEK 包住的 DEK 進而讀資料！）</b><br/>✍️ <b>考場必寫搶救步驟 (Exercises 5 Q11)：</b>1) Immediately <b>disable</b> the compromised KEK and generate a replacement KEK; 2) <b>Re-wrap all DEKs</b> with the new KEK; 3) If any DEKs were exposed to the attacker, <b>replace those DEKs AND re-encrypt affected data chunks</b>!",
    master: "💀 <b>KMS Master Key 被偷了！（最高等級警報：KMS 裡所有 KEK 全暴露！）</b><br/>✍️ <b>搶救步驟：</b>Immediately revoke and replace the KMS Master Key in Root KMS, rotate/re-wrap all KEKs, and re-wrap/replace exposed DEKs + re-encrypt affected customer data chunks."
  };
  window.showW6 = function (mode, btn) {
    if (btn) {
      btn.parentElement.querySelectorAll(".step-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    }
    document.getElementById("w6-out").innerHTML = w6Info[mode];
  };

  // LAB 8: Needham-Schroeder 4-Step Player
  const w8Steps = {
    1: "<b>Step 1 (A → S):</b> <code>A, B</code><br/>🧒 <b>白話：</b>Alice 跑去敲校長 S 的門說：「校長！我想跟 Bob 講悄悄話，請給我們一把臨時對講機鑰匙！」",
    2: "<b>Step 2 (S → A):</b> <code>{ T_S, L, K_AB, B, { T_S, L, K_AB, A }_K_BS }_K_AS</code><br/>🧒 <b>白話：</b>校長造了新鑰匙 <code>K_AB</code>，加上<strong>時間戳 T_S 和期限 L（防重播攻擊！）</strong>，裝進兩層信封：外層用 Alice 的鑰匙鎖，裡面包著一張用 Bob 的鑰匙鎖的「Bob 專屬車票」（Alice 打不開，只能乖乖轉交）！",
    3: "<b>Step 3 (A → B):</b> <code>{ T_S, L, K_AB, A }_K_BS , { A, T_A }_K_AB</code><br/>🧒 <b>白話：</b>Alice 拆開外層拿到 <code>K_AB</code>，把「Bob 專屬車票」轉交給 Bob，再附上一張用 <code>K_AB</code> 鎖起來的現在時間 <code>T_A</code> 證明自己也有鑰匙！",
    4: "<b>Step 4 (B → A):</b> <code>{ T_A + 1 }_K_AB</code><br/>🧒 <b>白話：</b>Bob 用自己的 <code>K_BS</code> 拆車票拿到 <code>K_AB</code>，檢查沒過期 (<code>T_S + L</code>)，解開 <code>T_A</code> 再故意 <b>+1</b> 鎖回去寄給 Alice → Alice 確認對面真的是 Bob，而且不是舊錄音重播！"
  };
  window.showW8 = function (n, btn) {
    if (btn) {
      btn.parentElement.querySelectorAll(".step-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    }
    document.getElementById("w8-out").innerHTML = w8Steps[n];
  };

  // LAB 11: GDPR vs PDPO 4 Priority Dimensions
  const w11Info = {
    acc: "<b>★ 1. Accountability & Governance</b><br/>🇪🇺 <b>EU GDPR:</b> Explicitly <b>mandatory</b> — implement technical/organizational measures, Data Protection by Design & Default, conduct DPIAs for high-risk processing, appoint a <b>DPO</b> where required.<br/>🇭🇰 <b>HK PDPO:</b> <b>NOT explicitly mandated</b> — PCPD only <b>recommends</b> a Privacy Management Programme, DPO appointment, and Privacy Impact Assessments as good practice.",
    con: "<b>★ 2. Consent</b><br/>🇪🇺 <b>EU GDPR:</b> <b>Mandatory</b> upfront — must be freely given, specific, informed, with clear affirmative action (e.g., clicking 'I Agree'). Parental consent needed for children under 16 (or 13).<br/>🇭🇰 <b>HK PDPO:</b> <b>NOT a prerequisite</b> for initial collection! Express & voluntary consent is required only when using data for a <b>NEW purpose</b> (e.g., using purchase data later for marketing). No parental consent rule.",
    bre: "<b>★ 3. Breach Notification</b><br/>🇪🇺 <b>EU GDPR:</b> <b>Mandatory</b> to notify the supervisory authority without undue delay, AND notify affected individuals if the breach poses <b>high risk</b>.<br/>🇭🇰 <b>HK PDPO:</b> <b>NO mandatory requirement</b> to notify PCPD or affected individuals (recommended good practice only).",
    rig: "<b>★ 4. Rights for Data Subjects</b><br/>🇪🇺 <b>EU GDPR:</b> Broad & flexible — right to notice, <b>erasure ('right to be forgotten')</b>, restriction of processing, <b>data portability</b>, and right to object (including profiling).<br/>🇭🇰 <b>HK PDPO:</b> Narrower — <b>NO right to erasure</b> (only don't retain longer than necessary), <b>NO portability/restriction</b> (only access & correction), <b>NO general objection</b> (only opt-out of direct marketing).",
    extra: "<b>➕ Extra Dimensions (Scope / Sensitive Data / Processors / Sanctions)</b><br/>• <b>Scope:</b> GDPR is extraterritorial (anywhere offering goods/monitoring EU individuals); PDPO covers control of personal data in or from HK.<br/>• <b>Sensitive Data:</b> GDPR has a strict special category (health/biometric/etc.); PDPO makes NO legal distinction.<br/>• <b>Processors:</b> GDPR directly regulates processors; PDPO does not (enforced via contracts).<br/>• <b>Sanctions:</b> GDPR fines up to <b>€20M or 4% global turnover</b>; HK PCPD cannot issue direct fines (issues Enforcement Notices → judicial penalties if disobeyed)."
  };
  window.showW11 = function (k, btn) {
    if (btn) {
      btn.parentElement.querySelectorAll(".step-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    }
    document.getElementById("w11-out").innerHTML = w11Info[k];
  };

  // LAB 12: FIPS 140-2 Stepper
  const w12Info = {
    1: "📦 <b>FIPS 140-2 Level 1 (Basic Security):</b><br/>• At least ONE approved cryptographic algorithm/function (e.g., AES).<br/>• Executed on production-grade equipment (no physical security mechanisms required).",
    2: "🔒 <b>FIPS 140-2 Level 2 (= Level 1 PLUS):</b><br/>• Physical security: <b>tamper-evident</b> coatings, seals, or pick-resistant locks (拆過會留痕跡!).<br/>• <b>Role-based</b> authentication (認職位角色).<br/>• Software crypto allowed on multiuser OS evaluated at <b>EAL2+</b>.",
    3: "🛡️ <b>FIPS 140-2 Level 3 (= Level 2 PLUS):</b><br/>• Physical security: active <b>tamper-resistance</b> & countermeasures (主動阻止撬開!).<br/>• <b>Identity-based</b> authentication (升級為認特定個人身分!).<br/>• Underlying OS evaluated at <b>EAL3</b> under a specific CC Protection Profile.",
    4: "💎 <b>FIPS 140-2 Level 4 (= Level 3 PLUS):</b><br/>• Complete physical <b>protective envelope</b> detecting unauthorized physical access with <b>immediate zeroing (wiping) of keys</b>!<br/>• Protection against <b>environmental attacks</b> (extreme voltage/temperature).<br/>• General-purpose OS evaluated at <b>EAL4+</b>."
  };
  window.showW12 = function (n, btn) {
    if (btn) {
      btn.parentElement.querySelectorAll(".step-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    }
    document.getElementById("w12-out").innerHTML = w12Info[n];
  };

  // Boot!
  render();
})();
