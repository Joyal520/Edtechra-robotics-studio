// EdTechra Electronics Academy — Core Visual Learning Platform Engine
(function () {
  "use strict";

  const $ = (s, root = document) => root.querySelector(s);
  const app = $("#app");
  const zoomEl = $("#zoom");
  const KEY = "edtechra-progress-v1";

  const STAGES = window.CURRICULUM_STAGES || [];
  const PROJECTS = window.PROJECTS_DATA || {};
  const PROJECT_LIST = window.PROJECT_LIST || [];
  const COMPS = window.COMPONENTS_DATA || [];
  const TS = window.TROUBLESHOOTING_DATA || [];
  const IDE_STEPS = window.ARDUINO_IDE_STEPS || [];

  const ALL_LESSONS = STAGES.flatMap(s =>
    s.lessons.map((l, idx) => Object.assign({}, l, { stage: s.n, stageTitle: s.title, indexInStage: idx + 1 }))
  );

  // =========================================================================
  // PROGRESS STORAGE (preserves existing localStorage schema)
  // =========================================================================
  const Progress = {
    get() {
      try {
        const raw = JSON.parse(localStorage.getItem(KEY));
        return raw && typeof raw === "object" ? { done: raw.done || [], proj: raw.proj || [], seen: raw.seen || [] } : { done: [], proj: [], seen: [] };
      } catch (e) {
        return { done: [], proj: [], seen: [] };
      }
    },
    set(p) {
      try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {}
    },
    isLessonDone(id) { return this.get().done.includes(id); },
    toggleLesson(id) {
      const p = this.get();
      p.done = p.done.includes(id) ? p.done.filter(x => x !== id) : [...p.done, id];
      this.set(p);
    },
    isProjDone(id) { return this.get().proj.includes(id); },
    toggleProj(id) {
      const p = this.get();
      p.proj = p.proj.includes(id) ? p.proj.filter(x => x !== id) : [...p.proj, id];
      this.set(p);
    },
    markSeenComp(name) {
      const p = this.get();
      if (!p.seen.includes(name)) {
        p.seen.push(name);
        this.set(p);
      }
    }
  };

  const stageDoneCount = s => s.lessons.filter(l => Progress.isLessonDone(l.id)).length;

  // =========================================================================
  // HTML & IMAGE HELPERS
  // =========================================================================
  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderInlineCode(text) {
    return esc(text).replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  const CANONICAL_ORIGIN = "https://edtechra-robotics.vercel.app";
  const USE_CLEAN_URLS = location.protocol !== "file:";

  function appHref(routePath) {
    const clean = "/" + String(routePath || "").replace(/^\/+/, "");
    return USE_CLEAN_URLS ? clean : "#" + clean;
  }

  function navigateTo(routePath) {
    const clean = "/" + String(routePath || "").replace(/^\/+/, "");
    if (USE_CLEAN_URLS) {
      if (location.pathname !== clean) history.pushState(null, "", clean);
      route();
    } else {
      location.hash = "#" + clean;
    }
  }

  function setPageSEO({ title, description, path, ogImage, breadcrumbs }) {
    const cleanPath = "/" + String(path || "").replace(/^\/+/, "");
    const canonical = CANONICAL_ORIGIN + (cleanPath === "/" ? "/" : cleanPath);
    document.title = title;

    const setMeta = (sel, val) => { const el = document.querySelector(sel); if (el && val) el.setAttribute("content", val); };
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:url"]', canonical);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);

    if (ogImage) {
      const imgUrl = ogImage.startsWith("http") ? ogImage : CANONICAL_ORIGIN + "/" + ogImage.replace(/^\/+/, "");
      setMeta('meta[property="og:image"]', imgUrl);
      setMeta('meta[name="twitter:image"]', imgUrl);
    }

    const canonEl = document.querySelector('link[rel="canonical"]');
    if (canonEl) canonEl.setAttribute("href", canonical);

    const ldEl = document.getElementById("ld-breadcrumb");
    if (ldEl && breadcrumbs && breadcrumbs.length) {
      ldEl.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": breadcrumbs.map((b, i) => ({
          "@type": "ListItem",
          "position": i + 1,
          "name": b[0],
          "item": CANONICAL_ORIGIN + (b[1] === "/" ? "/" : b[1])
        }))
      });
    }
  }

  function imgTag(id, cls = "", altOverride = "", eager = false) {
    const a = window.getAsset(id);
    if (!a) return `<div class="warn">Illustration "${esc(id)}" not found.</div>`;
    const alt = esc(altOverride || a.alt || a.title || id);
    const loadAttrs = eager ? 'loading="eager" fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"';
    const srcPath = (USE_CLEAN_URLS && !a.path.startsWith("data:") && !a.path.startsWith("/")) ? "/" + a.path : a.path;
    return `<img class="${cls}" src="${srcPath}" alt="${alt}" ${loadAttrs} data-title="${esc(a.title || a.alt || "")}">`;
  }

  function diagramStage(id, titleOverride = "", caption = "", eager = false) {
    const a = window.getAsset(id);
    if (!a) return `<div class="warn">Diagram "${esc(id)}" not found.</div>`;
    const title = titleOverride || a.title || a.alt || "";
    const srcPath = (USE_CLEAN_URLS && !a.path.startsWith("data:") && !a.path.startsWith("/")) ? "/" + a.path : a.path;
    return `<div class="diagram-stage">
      <div class="diagram-stage-head">
        <h3 class="diagram-stage-title">${esc(title)}</h3>
        <button class="zoom-btn" type="button" data-zoom-src="${srcPath}" data-zoom-title="${esc(title)}">🔍 Full Screen</button>
      </div>
      <div class="diagram-canvas">
        ${imgTag(id, "big", title, eager)}
      </div>
      ${caption ? `<p class="diagram-stage-caption">${renderInlineCode(caption)}</p>` : ""}
    </div>`;
  }

  function buildStepCard(num, instruction, detail, imgId) {
    const stepLabel = "STEP " + String(num).padStart(2, "0");
    const a = imgId ? window.getAsset(imgId) : null;
    return `<div class="build-step">
      <div class="build-step-top">
        <div class="build-step-meta">
          <span class="step-num-pill">${stepLabel}</span>
          <p class="build-step-instruction">${esc(instruction)}</p>
          ${detail ? `<p class="build-step-detail">${renderInlineCode(detail)}</p>` : ""}
        </div>
        ${a ? `<button class="zoom-btn" type="button" data-zoom-src="${a.path}" data-zoom-title="${esc(stepLabel + " — " + instruction)}">🔍 Zoom</button>` : ""}
      </div>
      ${a ? `<div class="diagram-canvas">${imgTag(imgId, "big", stepLabel + ": " + instruction)}</div>` : ""}
    </div>`;
  }

  function highlightArduino(code) {
    const safe = esc(code);
    return safe
      .replace(/(\/\/[^\n]*)/g, '<span class="c">$1</span>')
      .replace(/(&quot;[^&]*?&quot;)/g, '<span class="s">$1</span>')
      .replace(/\b(#include|#define)\b/g, '<span class="d">$1</span>')
      .replace(/\b(const|int|long|float|bool|char|void|if|else|for|while|return|true|false)\b/g, '<span class="k">$1</span>')
      .replace(/\b(pinMode|digitalWrite|digitalRead|analogRead|analogWrite|delay|delayMicroseconds|pulseIn|tone|noTone|OUTPUT|INPUT|INPUT_PULLUP|HIGH|LOW|Serial|Wire|WiFi|SerialBT)\b/g, '<span class="t">$1</span>');
  }

  // Interactive Code Block with Copy, Download .ino, Edit toggle, and Reset Code
  function buildCodeWidget(code, filename, widgetId) {
    return `<div class="code-wrap" data-code-widget="${esc(widgetId)}">
      <pre class="code-view" id="pre-${esc(widgetId)}">${highlightArduino(code)}</pre>
      <textarea class="code-edit" id="ta-${esc(widgetId)}" hidden spellcheck="false" aria-label="Editable Arduino sketch">${esc(code)}</textarea>
      <div class="row">
        <button class="btn" type="button" data-act="copy">Copy Code</button>
        <button class="btn alt" type="button" data-act="dl" data-fn="${esc(filename)}">Download .ino</button>
        <button class="btn alt" type="button" data-act="edit">Edit Code</button>
        <button class="btn alt" type="button" data-act="reset">Reset Code</button>
      </div>
    </div>`;
  }

  function wireCodeWidgets(root, codeMap) {
    root.querySelectorAll("[data-code-widget]").forEach(box => {
      const id = box.dataset.codeWidget;
      const original = codeMap[id] || "";
      let current = original;
      const pre = box.querySelector(".code-view");
      const ta = box.querySelector(".code-edit");
      const btnCopy = box.querySelector('[data-act="copy"]');
      const btnDl = box.querySelector('[data-act="dl"]');
      const btnEdit = box.querySelector('[data-act="edit"]');
      const btnReset = box.querySelector('[data-act="reset"]');

      ta.addEventListener("input", () => {
        current = ta.value;
        pre.innerHTML = highlightArduino(current);
      });

      btnCopy.addEventListener("click", () => {
        const done = () => {
          btnCopy.textContent = "Copied ✓";
          setTimeout(() => (btnCopy.textContent = "Copy Code"), 1800);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(current).then(done, () => fallbackCopy(current, done));
        } else {
          fallbackCopy(current, done);
        }
      });

      btnDl.addEventListener("click", () => {
        const blob = new Blob([current], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = (btnDl.dataset.fn || "edtechra_sketch") + ".ino";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      });

      btnEdit.addEventListener("click", () => {
        const editing = ta.hidden;
        ta.hidden = !editing;
        pre.hidden = editing;
        btnEdit.textContent = editing ? "Preview Highlight" : "Edit Code";
        if (editing) ta.focus();
      });

      btnReset.addEventListener("click", () => {
        current = original;
        ta.value = original;
        pre.innerHTML = highlightArduino(original);
        btnReset.textContent = "Reset ✓";
        setTimeout(() => (btnReset.textContent = "Reset Code"), 1400);
      });
    });
  }

  function fallbackCopy(text, onDone) {
    const t = document.createElement("textarea");
    t.value = text;
    t.style.position = "fixed";
    t.style.opacity = "0";
    document.body.appendChild(t);
    t.select();
    try { document.execCommand("copy"); } catch (e) {}
    t.remove();
    if (onDone) onDone();
  }

  function renderInteractiveMiniPianoGuide(proj, opts) {
    const codeMap = { [proj.id]: proj.code };
    const isDone = opts.isDone;
    const stepPills = [
      ["#s1", "1 Discover"],
      ["#s2", "2 Components"],
      ["#s3", "3 Build Circuit"],
      ["#s4", "4 Upload Code"],
      ["#s5", "5 Connect USB"],
      ["#s6", "6 Open Piano"],
      ["#s7", "7 Play Music"],
      ["#s8", "8 Record Melody"],
      ["#s9", "9 Challenge"],
      ["#s10", "Complete"]
    ];
    const isFileProto = location.protocol === "file:";
    const hasSerial = "serial" in navigator;

    app.innerHTML = `
      ${opts.headerHtml}
      <div class="piano-launch">
        <div>
          <span class="pill">BUILD IT. CONNECT IT. PLAY MUSIC!</span>
          <h2>🎹 PLAY YOUR ESP32 MINI PIANO</h2>
          <p>Connect your ESP32 over USB, wire a passive buzzer to GPIO 18 &amp; GND, upload the sketch, and play live music with your computer keyboard or virtual keys.</p>
        </div>
        <a class="btn-piano-open" href="#/piano">🎹 OPEN INTERACTIVE PIANO</a>
      </div>

      <div class="step-nav" aria-label="Mini Piano steps">
        ${stepPills.map(([href, label]) => `<a class="step-pill" href="${href}" data-jump="${href}">${label}</a>`).join("")}
      </div>

      <section class="sec" id="s1">
        <div class="sec-head"><span class="sec-badge">Step 01</span><h2>Discover</h2></div>
        <p>${renderInlineCode(proj.explain)}</p>
        <p><b>Goal:</b> ${renderInlineCode(proj.objective)}</p>
        ${diagramStage(proj.img, "ESP32 Interactive Mini Piano")}
      </section>

      <section class="sec" id="s2">
        <div class="sec-head"><span class="sec-badge">Step 02</span><h2>Identify Components</h2></div>
        <div class="parts-grid">
          ${proj.components.map(c => `
            <div class="part-card">
              ${imgTag(c.img, "", c.name)}
              <div class="pb">
                <b>${esc(c.name)}</b><span class="qty-badge">×${c.qty}</span>
                <p class="mut" style="margin:6px 0 0;font-size:13px">${esc(c.purpose)}</p>
              </div>
            </div>`).join("")}
        </div>
      </section>

      <section class="sec" id="s3">
        <div class="sec-head"><span class="sec-badge">Step 03</span><h2>Build the Circuit</h2></div>
        <div class="warn">${esc(proj.safetyWarning)}</div>
        <div class="diagram-stack">
          ${diagramStage("wiring-esp32-interactive-mini-piano", "ESP32 Interactive Mini Piano — Wiring Diagram (GPIO 18 + GND)")}
        </div>
        <h3 style="margin-top:18px">Circuit Connections</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>ESP32</th><th>Passive Buzzer / Connection</th></tr></thead>
            <tbody>
              ${proj.pins.map(r => `<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
        <div class="build-steps">
          ${proj.steps.map((st, idx) => buildStepCard(idx + 1, st[0], st[1], st[2])).join("")}
        </div>
      </section>

      <section class="sec" id="s4">
        <div class="sec-head"><span class="sec-badge">Step 04</span><h2>Upload the Program (Arduino IDE)</h2></div>
        <p>Copy or download <code>edtechra_mini_piano.ino</code>, upload it to your ESP32 in Arduino IDE (115200 baud, Passive Buzzer on GPIO 18), and <b>close Arduino Serial Monitor</b> before connecting in your browser.</p>
        ${buildCodeWidget(proj.code, proj.codeFilename || proj.id, proj.id)}
        <h3>How this sketch works</h3>
        <ul>${proj.codeNotes.map(n => `<li>${renderInlineCode(n)}</li>`).join("")}</ul>
        <div class="build-steps" style="margin-top:16px">
          ${IDE_STEPS.slice(0, 6).map((st, idx) => buildStepCard(idx + 1, st.title, st.desc, st.img)).join("")}
          ${buildStepCard(7, "Close Arduino Serial Monitor and return here", "Only one app can use the USB COM port at a time. Close Serial Monitor in Arduino IDE so the Interactive Piano can connect cleanly.", "serial-monitor")}
        </div>
      </section>

      <section class="sec" id="s5">
        <div class="sec-head"><span class="sec-badge">Step 05</span><h2>Connect ESP32 via USB</h2></div>
        ${isFileProto
          ? `<div class="danger"><b>Notice (file://):</b> Web Serial USB connection requires <code>http://localhost</code> or <code>https://</code> in Google Chrome or Microsoft Edge. Laptop Preview Audio will still work if opened directly from disk.</div>`
          : (!hasSerial ? `<div class="danger"><b>Unsupported Browser:</b> Web Serial API is not available in this browser. Open EdTechra Electronics Academy in desktop <b>Google Chrome</b> or <b>Microsoft Edge</b> to connect your physical ESP32 buzzer.</div>` : `<div class="warn"><b>Web Serial Ready!</b> Make sure Arduino Serial Monitor is closed, keep your ESP32 plugged into USB, and click <b>CONNECT ESP32</b> inside the Interactive Piano.</div>`)}
        <div class="glossary">
          <div class="gloss-item"><b>ESP32 Buzzer Status:</b> Shows <b>🟢 ESP32 CONNECTED</b> only when the real USB serial link is established.</div>
          <div class="gloss-item"><b>Laptop Preview Audio:</b> Independent ON/OFF switch for computer speaker practice — never pretends the physical buzzer is connected.</div>
          <div class="gloss-item"><b>Safe Disconnect:</b> Click <b>DISCONNECT</b> or unplugging USB stops sound cleanly and updates status immediately.</div>
        </div>
      </section>

      <section class="sec" id="s6">
        <div class="sec-head"><span class="sec-badge">Step 06</span><h2>Open Interactive Piano</h2></div>
        <div class="piano-launch" style="margin:8px 0">
          <div>
            <span class="pill">READY TO PLAY</span>
            <h2>🎹 PLAY YOUR ESP32 MINI PIANO</h2>
            <p>Launch the full interactive musical studio right inside EdTechra Electronics Academy.</p>
          </div>
          <a class="btn-piano-open" href="#/piano">🎹 OPEN INTERACTIVE PIANO</a>
        </div>
      </section>

      <section class="sec" id="s7">
        <div class="sec-head"><span class="sec-badge">Step 07</span><h2>Play Music</h2></div>
        <p>Click <b>Start Piano</b> or press your physical computer keyboard keys (or click any virtual white/black key):</p>
        <div class="glossary">
          <div class="gloss-item"><b>White Keys:</b> <code>A S D F G H J K</code> (C, D, E, F, G, A, B, C)</div>
          <div class="gloss-item"><b>Black Sharp Keys:</b> <code>W E T Y U</code> (C#, D#, F#, G#, A#)</div>
          <div class="gloss-item"><b>Octave Selector:</b> Switch between <b>Octave 3 (Low)</b>, <b>Octave 4 (Mid)</b>, and <b>Octave 5 (High)</b> anytime.</div>
        </div>
      </section>

      <section class="sec" id="s8">
        <div class="sec-head"><span class="sec-badge">Step 08</span><h2>Record a Melody</h2></div>
        <p>Inside the Interactive Piano, click <b>START RECORDING</b>, play your notes, click <b>STOP RECORDING</b>, and hit <b>PLAY MELODY</b> to watch the keys light up while your physical ESP32 buzzer replays your song! You can also test 4 built-in sample melodies: <i>Twinkle Twinkle</i>, <i>Happy Birthday</i>, <i>Ode to Joy</i>, and <i>Mary Had a Little Lamb</i>.</p>
      </section>

      <section class="sec" id="s9">
        <div class="sec-head"><span class="sec-badge">Step 09</span><h2>Practical Challenge</h2></div>
        <p>${renderInlineCode(proj.challenge)}</p>
        <h3 style="margin-top:16px">Troubleshooting Quick Checks</h3>
        <div class="grid">
          ${proj.trouble.map(t => `<div class="card"><div class="b"><span class="tag">Check</span><h3>${esc(t[0])}</h3><p class="mut" style="margin:0">${renderInlineCode(t[1])}</p></div></div>`).join("")}
        </div>
        ${proj.bonusDiagrams && proj.bonusDiagrams.length ? `
          <details class="sec" style="margin-top:16px">
            <summary>Bonus Reference: Standalone 4-Button Hardware Piano Diagrams (No Computer)</summary>
            <div class="diagram-stack" style="margin-top:14px">
              ${proj.bonusDiagrams.map(id => diagramStage(id)).join("")}
            </div>
          </details>` : ""}
      </section>

      <section class="sec" id="s10">
        <div class="sec-head"><span class="sec-badge">Complete</span><h2>Update Your Progress</h2></div>
        <div class="between">
          <button class="btn ${isDone ? "ok" : ""}" id="btn-complete" type="button">
            ${isDone ? "Completed ✓ (Tap to undo)" : opts.completeLabel}
          </button>
          <div class="row">${opts.navHtml || ""}</div>
        </div>
      </section>
    `;

    wireJumpLinks(app);
    wireCodeWidgets(app, codeMap);
    $("#btn-complete").addEventListener("click", opts.onToggleComplete);
  }

  function renderInteractivePianoStudio() {
    setPageSEO({
      title: "ESP32 Interactive Mini Piano – Play Music Over USB | EdTechra Robotics",
      description: "Connect your ESP32 DevKit V1 and passive buzzer (GPIO 18) via USB Web Serial and play musical notes, octaves, and melodies live.",
      path: "/piano",
      breadcrumbs: [["Home", "/"], ["Projects", "/projects"], ["Mini Piano", "/project/mini-piano"], ["Interactive Piano", "/piano"]]
    });
    if (typeof window.mountInteractivePiano === "function") {
      window.mountInteractivePiano(app);
    } else {
      app.innerHTML = `<div class="warn">Interactive Piano module failed to load. <a href="apps/mini-piano.html">Open Standalone Piano</a></div>`;
    }
  }

  function renderSoilTrafficGuide(proj, opts) {
    const codeMap = { [proj.id]: proj.code };
    const isDone = opts.isDone;
    const stepPills = [
      ["#s1", "1 Discover"],
      ["#s2", "2 Components"],
      ["#s3", "3 Circuit"],
      ["#s4", "4 Soil Sensor"],
      ["#s5", "5 Three LEDs"],
      ["#s6", "6 Upload Code"],
      ["#s7", "7 Dry Soil"],
      ["#s8", "8 Average"],
      ["#s9", "9 Moist Soil"],
      ["#s10", "10 Challenge"]
    ];

    app.innerHTML = `
      ${opts.headerHtml}
      <p class="mut" style="font-size:17px;margin-top:4px">${esc(proj.subtitle)}</p>

      <div class="step-nav" aria-label="Lesson steps">
        ${stepPills.map(([href, label]) => `<a class="step-pill" href="${href}" data-jump="${href}">${label}</a>`).join("")}
      </div>

      <section class="sec" id="s1">
        <div class="sec-head"><span class="sec-badge">Step 01</span><h2>Discover Soil Moisture</h2></div>
        <p>${renderInlineCode(proj.explain)}</p>
        <p><b>Goal:</b> ${renderInlineCode(proj.objective)}</p>
        <div class="diagram-stack">
          ${diagramStage("soil-moisture-traffic-light", "Soil Moisture Traffic Light System", "", true)}
          ${diagramStage("soil-traffic-conditions", "Three Soil Conditions — Dry, Average, Good")}
        </div>
      </section>

      <section class="sec" id="s2">
        <div class="sec-head"><span class="sec-badge">Step 02</span><h2>Identify Components</h2></div>
        <div class="parts-grid">
          ${proj.components.map(c => `
            <div class="part-card">
              ${imgTag(c.img, "", c.name)}
              <div class="pb">
                <b>${esc(c.name)}</b><span class="qty-badge">×${c.qty}</span>
                <p class="mut" style="margin:6px 0 0;font-size:13px">${esc(c.purpose)}</p>
              </div>
            </div>`).join("")}
        </div>
      </section>

      <section class="sec" id="s3">
        <div class="sec-head"><span class="sec-badge">Step 03</span><h2>Understand the Circuit</h2></div>
        <div class="warn">${esc(proj.safetyWarning)}</div>
        <div class="diagram-stack">
          ${diagramStage("soil-traffic-circuit", "Complete Circuit Diagram (GPIO 34, 25, 26, 27)")}
        </div>
        <h3 style="margin-top:16px">Verified Pin Assignment Table</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Component</th><th>ESP32 Pin</th></tr></thead>
            <tbody>
              ${proj.pins.map(r => `<tr><td>${esc(r[0])}</td><td><b>${esc(r[1])}</b></td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>

      <section class="sec" id="s4">
        <div class="sec-head"><span class="sec-badge">Step 04</span><h2>Connect the Soil Sensor</h2></div>
        <div class="build-steps">
          ${buildStepCard(1, proj.steps[0][0], proj.steps[0][1], proj.steps[0][2])}
          ${buildStepCard(2, proj.steps[1][0], proj.steps[1][1], proj.steps[1][2])}
        </div>
      </section>

      <section class="sec" id="s5">
        <div class="sec-head"><span class="sec-badge">Step 05</span><h2>Connect the Three LEDs</h2></div>
        <div class="build-steps">
          ${buildStepCard(3, proj.steps[2][0], proj.steps[2][1], proj.steps[2][2])}
        </div>
      </section>

      <section class="sec" id="s6">
        <div class="sec-head"><span class="sec-badge">Step 06</span><h2>Upload Arduino Code</h2></div>
        <p>Copy or download the calibration-ready ESP32 sketch below and upload it using Arduino IDE at <b>115200 baud</b>.</p>
        <div class="warn"><b>Important Calibration Tip:</b> Do not assume higher ADC numbers always mean wetter soil! Test your sensor in dry air/soil and wet soil in Serial Monitor first, then adjust <code>DRY_THRESHOLD</code>, <code>WET_THRESHOLD</code>, and <code>HIGHER_IS_DRIER</code>.</div>
        ${buildCodeWidget(proj.code, proj.codeFilename || proj.id, proj.id)}
        <h3>How this code works</h3>
        <ul>${proj.codeNotes.map(n => `<li>${renderInlineCode(n)}</li>`).join("")}</ul>
        <div class="build-steps" style="margin-top:16px">
          ${IDE_STEPS.map((st, idx) => buildStepCard(idx + 1, st.title, st.desc, st.img)).join("")}
        </div>
      </section>

      <section class="sec" id="s7">
        <div class="sec-head"><span class="sec-badge">Step 07</span><h2>Test Dry Soil &amp; Live USB Soil Monitor</h2></div>
        <p>Hold the capacitive sensor in dry air or dry soil. The <b>Red LED (GPIO 25)</b> lights up! Connect your ESP32 via USB below (with Arduino Serial Monitor closed) to watch genuine live sensor readings.</p>

        <div class="soil-monitor" id="soilMonitor">
          <div class="soil-mon-top">
            <div>
              <h3 style="margin:0;color:#fff">🌱 Interactive Soil Moisture Monitor</h3>
              <span id="smBadge" class="soil-status-badge" style="margin-top:6px">🔴 ESP32 DISCONNECTED — Connect via USB for real readings</span>
            </div>
            <div class="row">
              <button class="btn sm" id="smConn" type="button">🔌 Connect ESP32 (USB)</button>
              <button class="btn alt sm" id="smDisc" type="button" disabled>Disconnect</button>
            </div>
          </div>

          <div class="soil-grid">
            <div class="soil-readout">
              <div style="font-size:12px;text-transform:uppercase;letter-spacing:.05em;color:#9aa7d6">Soil Moisture Reading (GPIO 34)</div>
              <div class="soil-raw" id="smRaw">—</div>
              <div id="smCond" style="font-weight:700;color:#cbd5f5">Waiting for USB connection…</div>
              <div class="soil-meter-track"><div class="soil-meter-fill" id="smFill"></div></div>
              <div style="display:flex;justify-content:space-between;font-size:12px;color:#9aa7d6"><span>Dry</span><span>Average</span><span>Good Moisture</span></div>
            </div>

            <div class="traffic-lights-ui" aria-label="Traffic light status indicators">
              <div class="tl-bulb-wrap"><div class="tl-bulb red" id="tlRed"></div><span>RED · DRY</span></div>
              <div class="tl-bulb-wrap"><div class="tl-bulb yellow" id="tlYel"></div><span>YELLOW · AVG</span></div>
              <div class="tl-bulb-wrap"><div class="tl-bulb green" id="tlGrn"></div><span>GREEN · GOOD</span></div>
            </div>
          </div>

          <div class="soil-practice">
            <div class="between">
              <span><b>Offline Practice Preview (Not Live Hardware):</b> Drag to test how thresholds trigger Red / Yellow / Green.</span>
              <button class="btn alt sm" id="smClearPreview" type="button" style="display:none">Exit Practice Preview</button>
            </div>
            <input type="range" id="smSlider" min="500" max="3600" value="3000" aria-label="Practice soil moisture threshold slider">
          </div>
        </div>
      </section>

      <section class="sec" id="s8">
        <div class="sec-head"><span class="sec-badge">Step 08</span><h2>Test Average Moisture</h2></div>
        <p>Insert the probe into lightly damp soil. The reading falls between <code>WET_THRESHOLD</code> and <code>DRY_THRESHOLD</code>, and the <b>Yellow LED (GPIO 26)</b> turns ON while Red and Green turn OFF.</p>
        ${diagramStage("soil-traffic-conditions", "Dry vs Average vs Good Moisture")}
      </section>

      <section class="sec" id="s9">
        <div class="sec-head"><span class="sec-badge">Step 09</span><h2>Test Moist Soil</h2></div>
        <p>Water the soil gently and wait a few seconds. The <b>Green LED (GPIO 27)</b> glows brightly to show healthy moisture!</p>
        ${diagramStage("soil-moisture-traffic-light", "Completed Project — Good Moisture (Green LED)")}
      </section>

      <section class="sec" id="s10">
        <div class="sec-head"><span class="sec-badge">Step 10</span><h2>Complete the Challenge</h2></div>
        <p>${renderInlineCode(proj.challenge)}</p>
        <h3 style="margin-top:14px">Troubleshooting</h3>
        <div class="grid">
          ${proj.trouble.map(t => `<div class="card"><div class="b"><span class="tag">Check</span><h3>${esc(t[0])}</h3><p class="mut" style="margin:0">${renderInlineCode(t[1])}</p></div></div>`).join("")}
        </div>
        <div class="between" style="margin-top:18px;padding-top:16px;border-top:1px solid var(--line)">
          <button class="btn ${isDone ? "ok" : ""}" id="btn-complete" type="button">
            ${isDone ? "Completed ✓ (Tap to undo)" : opts.completeLabel}
          </button>
          <div class="row">${opts.navHtml || ""}</div>
        </div>
      </section>
    `;

    wireJumpLinks(app);
    wireCodeWidgets(app, codeMap);
    $("#btn-complete").addEventListener("click", opts.onToggleComplete);
    wireSoilMonitor();
  }

  let soilPort = null, soilReader = null, soilReadClosed = null;
  function wireSoilMonitor() {
    const badge = $("#smBadge"), rawEl = $("#smRaw"), condEl = $("#smCond"), fillEl = $("#smFill");
    const tlRed = $("#tlRed"), tlYel = $("#tlYel"), tlGrn = $("#tlGrn");
    const btnConn = $("#smConn"), btnDisc = $("#smDisc"), slider = $("#smSlider"), btnExit = $("#smClearPreview");

    function setVisual(raw, cond, mode) {
      tlRed.classList.toggle("on", cond === "DRY SOIL");
      tlYel.classList.toggle("on", cond === "AVERAGE MOISTURE");
      tlGrn.classList.toggle("on", cond === "GOOD MOISTURE");
      if (mode === "disconnected") {
        rawEl.textContent = "—";
        condEl.textContent = "Waiting for USB connection…";
        fillEl.style.width = "0%";
        badge.className = "soil-status-badge";
        badge.textContent = "🔴 ESP32 DISCONNECTED — Connect via USB for real readings";
      } else {
        rawEl.textContent = String(raw) + (mode === "preview" ? " (Practice)" : " ADC");
        condEl.textContent = cond;
        const pct = Math.max(5, Math.min(100, Math.round(((3600 - raw) / (3600 - 1000)) * 100)));
        fillEl.style.width = pct + "%";
        if (mode === "live") {
          badge.className = "soil-status-badge live";
          badge.textContent = "🟢 LIVE ESP32 USB MONITOR (115200 baud)";
        } else {
          badge.className = "soil-status-badge preview";
          badge.textContent = "🟡 PRACTICE PREVIEW ONLY (Not Live Sensor)";
        }
      }
    }

    async function disconnectSoil() {
      if (soilReader) { try { await soilReader.cancel(); } catch (e) {} try { soilReader.releaseLock(); } catch (e) {} soilReader = null; }
      if (soilReadClosed) { try { await soilReadClosed.catch(() => {}); } catch (e) {} soilReadClosed = null; }
      if (soilPort) { try { await soilPort.close(); } catch (e) {} soilPort = null; }
      btnConn.disabled = false; btnDisc.disabled = true;
      setVisual(null, "", "disconnected");
    }

    btnConn.addEventListener("click", async () => {
      if (location.protocol === "file:" || !("serial" in navigator)) {
        badge.textContent = "⚠️ Web Serial requires Chrome/Edge on localhost or HTTPS";
        return;
      }
      try {
        soilPort = await navigator.serial.requestPort();
        await soilPort.open({ baudRate: 115200 });
        btnConn.disabled = true; btnDisc.disabled = false; btnExit.style.display = "none";
        badge.className = "soil-status-badge live";
        badge.textContent = "🟢 LIVE ESP32 USB MONITOR (Reading...)";
        const dec = new TextDecoderStream();
        soilReadClosed = soilPort.readable.pipeTo(dec.writable);
        soilReader = dec.readable.getReader();
        let buf = "";
        while (true) {
          const { value, done } = await soilReader.read();
          if (done) break;
          buf += value;
          const lines = buf.split("\n");
          buf = lines.pop() || "";
          for (const line of lines) {
            const m = line.trim().match(/^SOIL:(\d+),(.+)$/);
            if (m) setVisual(Number(m[1]), m[2].trim(), "live");
          }
        }
      } catch (e) {
        await disconnectSoil();
        if (e && e.name !== "NotFoundError") {
          badge.textContent = "⚠️ Could not open ESP32 port (close Arduino Serial Monitor first)";
        }
      }
    });

    btnDisc.addEventListener("click", disconnectSoil);
    slider.addEventListener("input", () => {
      if (soilPort) return;
      const v = Number(slider.value);
      const cond = v >= 2800 ? "DRY SOIL" : (v <= 1800 ? "GOOD MOISTURE" : "AVERAGE MOISTURE");
      btnExit.style.display = "inline-flex";
      setVisual(v, cond, "preview");
    });
    btnExit.addEventListener("click", () => { btnExit.style.display = "none"; setVisual(null, "", "disconnected"); });
  }

  // =========================================================================
  // REUSABLE 10-STEP PRACTICAL VISUAL GUIDE RENDERER
  // =========================================================================
  function renderTenStepProject(proj, opts) {
    if (proj.interactivePiano) {
      renderInteractiveMiniPianoGuide(proj, opts);
      return;
    }
    if (proj.soilTrafficFlow) {
      renderSoilTrafficGuide(proj, opts);
      return;
    }
    const codeMap = {};
    const diag = window.getCircuitDiagrams(proj.diagramSlug);
    const hasCode = Boolean(proj.esp32 && proj.code);
    const isDone = opts.isDone;

    const stepPills = [
      ["#s1", "1 Discover"],
      ["#s2", "2 Components"],
      ["#s3", "3 Circuit"],
      ["#s4", "4 Build"],
      ["#s5", hasCode ? "5 Code" : "5 Power Note"],
      ["#s6", hasCode ? "6 Upload" : "6 Test Power"],
      ["#s7", proj.interactiveApp ? "7 Interactive Lab" : "7 Result"],
      ["#s8", proj.experiments ? "8 Experiments" : "8 Fix"],
      ["#s9", proj.quiz ? "9 Quiz & Challenge" : "9 Challenge"],
      ["#s10", "10 Complete"]
    ];

    const circuitHtml = (() => {
      if (!diag) return `<div class="warn">Circuit diagram not found for ${esc(proj.diagramSlug)}.</div>`;
      const blocks = [];
      if (diag.wiringId) {
        blocks.push(diagramStage(diag.wiringId, "Breadboard Wiring Diagram"));
      }
      if (diag.schematicId) {
        blocks.push(diagramStage(diag.schematicId, "Circuit Schematic Diagram"));
      }
      return `<div class="diagram-stack">${blocks.join("")}</div>`;
    })();

    const safetyHtml = (proj.safetyDiagrams && proj.safetyDiagrams.length)
      ? `<div class="diagram-stack" style="margin-top:16px">${proj.safetyDiagrams.map(id =>
          diagramStage(id, "Safety Guide: " + ((window.getAsset(id) || {}).title || id))
        ).join("")}</div>`
      : "";

    if (hasCode) codeMap[proj.id] = proj.code;

    const step5Html = hasCode
      ? `<p>Verified Arduino sketch matching the exact pins in Step 3.</p>
         ${buildCodeWidget(proj.code, proj.id, proj.id)}
         <h3>Key Code Notes</h3>
         <ul>${(proj.codeNotes || []).map(n => `<li>${renderInlineCode(n)}</li>`).join("")}</ul>`
      : `<div class="warn"><b>No Code Needed:</b> Pure battery circuit — electricity flows directly without an ESP32.</div>`;

    const step6Html = hasCode
      ? `<div class="warn"><b>Upload via Arduino IDE:</b> This website does not upload directly to your ESP32. Follow these 7 quick steps in Arduino IDE:</div>
         <div class="build-steps">
           ${IDE_STEPS.map((st, idx) => buildStepCard(idx + 1, st.title, st.desc, st.img)).join("")}
         </div>`
      : `<p>Check LED polarity (long leg + toward resistor), verify no two legs share a column, then connect the 9 V battery.</p>`;

    const html = `
      ${opts.headerHtml}
      <div class="step-nav" aria-label="Lesson steps">
        ${stepPills.map(([href, label]) => `<a class="step-pill" href="${href}" data-jump="${href}">${label}</a>`).join("")}
      </div>

      <section class="sec" id="s1">
        <div class="sec-head"><span class="sec-badge">Step 1</span><h2>Discover</h2></div>
        <p>${renderInlineCode(proj.explain)}</p>
        <p><b>Goal:</b> ${renderInlineCode(proj.objective)}</p>
        ${proj.objectivesList ? `
          <h3>Learning Objectives</h3>
          <ul class="obj-list">
            ${proj.objectivesList.map(o => `<li>${renderInlineCode(o)}</li>`).join("")}
          </ul>
        ` : ""}
        ${diagramStage(proj.img, proj.name, "", true)}
      </section>

      <section class="sec" id="s2">
        <div class="sec-head"><span class="sec-badge">Step 2</span><h2>Identify Components</h2></div>
        <div class="parts-grid">
          ${proj.components.map(c => `
            <div class="part-card">
              ${imgTag(c.img, "", c.name)}
              <div class="pb">
                <b>${esc(c.name)}</b><span class="qty-badge">×${c.qty}</span>
                <p class="mut" style="margin:6px 0 0;font-size:13px">${esc(c.purpose)}</p>
              </div>
            </div>`).join("")}
        </div>
      </section>

      <section class="sec" id="s3">
        <div class="sec-head"><span class="sec-badge">Step 3</span><h2>Understand the Circuit</h2></div>
        <div class="${/MANDATORY|CRITICAL|NEVER/i.test(proj.safetyWarning) ? "danger" : "warn"}">${esc(proj.safetyWarning)}</div>
        ${circuitHtml}
        <h3 style="margin-top:18px">Pin Connection Table</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Component / Signal</th><th>Connect To</th></tr></thead>
            <tbody>
              ${proj.pins.map(r => `<tr><td>${esc(r[0])}</td><td><b>${esc(r[1])}</b></td></tr>`).join("")}
            </tbody>
          </table>
        </div>
        ${safetyHtml}
      </section>

      <section class="sec" id="s4">
        <div class="sec-head"><span class="sec-badge">Step 4</span><h2>Build the Circuit</h2></div>
        <p class="mut">One connection at a time. Keep USB and batteries unplugged while wiring.</p>
        <div class="build-steps">
          ${proj.steps.map((st, idx) => buildStepCard(idx + 1, st[0], st[1], st[2])).join("")}
        </div>
      </section>

      <section class="sec" id="s5">
        <div class="sec-head"><span class="sec-badge">Step 5</span><h2>${hasCode ? "Program the ESP32" : "Hardware Power Check"}</h2></div>
        ${step5Html}
      </section>

      <section class="sec" id="s6">
        <div class="sec-head"><span class="sec-badge">Step 6</span><h2>${hasCode ? "Upload the Code (Arduino IDE)" : "Connect Power Safely"}</h2></div>
        ${step6Html}
      </section>

      <section class="sec" id="s7">
        <div class="sec-head"><span class="sec-badge">Step 7</span><h2>${proj.interactiveApp ? "Interactive Working Environment" : "See the Result"}</h2></div>
        <p><b>Expected result:</b> ${renderInlineCode(proj.resultText)}</p>
        ${proj.interactiveApp ? (() => {
          const appSrc = (USE_CLEAN_URLS && !proj.interactiveApp.src.startsWith("/"))
            ? "/" + proj.interactiveApp.src
            : proj.interactiveApp.src;
          const frameH = proj.interactiveApp.height || 820;
          return `
            <div class="interactive-env-card">
              <div class="interactive-env-head">
                <div>
                  <div class="interactive-env-title">${esc(proj.interactiveApp.title)}</div>
                  <div class="mut interactive-env-sub">${esc(proj.interactiveApp.subtitle || "")}</div>
                </div>
                <a class="btn primary" href="${esc(appSrc)}" target="_blank" rel="noopener noreferrer">Open in Full Tab ↗</a>
              </div>
              <div class="embedded-app-wrap">
                <iframe class="embedded-app-iframe" src="${esc(appSrc)}" allow="serial; camera" title="${esc(proj.interactiveApp.title)}" style="height:${frameH}px"></iframe>
              </div>
            </div>
          `;
        })() : diagramStage(proj.resultImg || proj.img, proj.name + " — Expected Result")}
      </section>

      <section class="sec" id="s8">
        <div class="sec-head"><span class="sec-badge">Step 8</span><h2>${proj.experiments ? "Experiments, Observations &amp; Troubleshooting" : "Troubleshooting"}</h2></div>
        ${proj.experiments ? `
          <div class="exp-block">
            <h3>Practical Experiments</h3>
            <ul class="obj-list">
              ${proj.experiments.list.map(e => `<li>${renderInlineCode(e)}</li>`).join("")}
            </ul>
            <h3>Observation Table</h3>
            <p class="mut" style="font-size:13px;margin-top:0">Record your Raw ADC, Moisture %, and observations below (saved automatically in this browser).</p>
            <div class="obs-table-wrap">
              <table class="obs-table">
                <thead>
                  <tr><th>Soil Condition</th><th>Raw ADC</th><th>Moisture %</th><th>Observation</th></tr>
                </thead>
                <tbody>
                  ${proj.experiments.rows.map(r => `
                    <tr>
                      <td><b>${esc(r.label)}</b></td>
                      <td><input class="obs-input" type="text" data-obs="${esc(r.key)}:adc" placeholder="e.g. 2950" aria-label="${esc(r.label)} Raw ADC"></td>
                      <td><input class="obs-input" type="text" data-obs="${esc(r.key)}:pct" placeholder="e.g. 14%" aria-label="${esc(r.label)} Moisture %"></td>
                      <td><input class="obs-input" type="text" data-obs="${esc(r.key)}:note" placeholder="${esc(r.placeholder)}" aria-label="${esc(r.label)} Observation"></td>
                    </tr>`).join("")}
                </tbody>
              </table>
            </div>
          </div>
          <h3 style="margin-top:20px">Troubleshooting</h3>
        ` : ""}
        <div class="grid">
          ${proj.trouble.map(t => `
            <div class="card"><div class="b">
              <span class="tag">Check</span>
              <h3>${esc(t[0])}</h3>
              <p class="mut" style="margin:0">${renderInlineCode(t[1])}</p>
            </div></div>`).join("")}
        </div>
        <p style="margin-top:12px"><a class="crumb" href="#/fix">Need more help? Open the Troubleshooting Centre →</a></p>
      </section>

      <section class="sec" id="s9">
        <div class="sec-head"><span class="sec-badge">Step 9</span><h2>${proj.quiz ? "Knowledge Check &amp; Challenge" : "Practical Challenge"}</h2></div>
        ${proj.quiz ? `
          <div class="quiz-box" id="quiz-box">
            <h3>Knowledge Check</h3>
            <p class="mut" style="font-size:13px;margin-top:0">Select the best answer for each question to check your understanding.</p>
            <div class="quiz-list">
              ${proj.quiz.map((item, qi) => `
                <div class="quiz-item" data-qi="${qi}">
                  <div class="quiz-q">${qi + 1}. ${renderInlineCode(item.q)}</div>
                  <div class="quiz-opts">
                    ${item.options.map((opt, oi) => `
                      <button type="button" class="quiz-opt" data-qi="${qi}" data-oi="${oi}">${renderInlineCode(opt)}</button>
                    `).join("")}
                  </div>
                  <div class="quiz-fb" id="quiz-fb-${qi}"></div>
                </div>`).join("")}
            </div>
          </div>
          <h3 style="margin-top:20px">Final Project Challenge</h3>
        ` : ""}
        <p>${renderInlineCode(proj.challenge)}</p>
      </section>

      <section class="sec" id="s10">
        <div class="sec-head"><span class="sec-badge">Step 10</span><h2>Complete</h2></div>
        ${(proj.experiments || proj.quiz) ? `
          <div class="comp-checklist">
            <h3>Completion Checklist &amp; Reflection</h3>
            <label class="chk-row"><input type="checkbox" data-chk="wired"> <span>Sensor wired to ESP32 (<code>VCC → 3V3</code>, <code>GND → GND</code>, <code>AOUT → GPIO 34</code>)</span></label>
            <label class="chk-row"><input type="checkbox" data-chk="uploaded"> <span>Arduino sketch uploaded and tested via SoilSense Monitor or Simulator</span></label>
            <label class="chk-row"><input type="checkbox" data-chk="recorded"> <span>Dry, Moderate, and Wet soil readings recorded in the observation table</span></label>
            <textarea class="obs-input reflection-box" rows="2" data-obs="reflection" placeholder="Reflection: What did you learn about how raw ADC values relate to soil moisture %?"></textarea>
          </div>
        ` : ""}
        <div class="between">
          <button class="btn ${isDone ? "ok" : ""}" id="btn-complete" type="button">
            ${isDone ? "Completed ✓ (Tap to undo)" : opts.completeLabel}
          </button>
          <div class="row">${opts.navHtml || ""}</div>
        </div>
      </section>
    `;

    app.innerHTML = html;
    wireJumpLinks(app);
    if (hasCode) wireCodeWidgets(app, codeMap);
    if (proj.experiments) {
      const obsKey = "edtechra_obs_" + proj.id;
      let saved = {};
      try { saved = JSON.parse(localStorage.getItem(obsKey) || "{}"); } catch {}
      app.querySelectorAll("[data-obs]").forEach(el => {
        const k = el.dataset.obs;
        if (saved[k]) el.value = saved[k];
        el.addEventListener("input", () => {
          saved[k] = el.value;
          try { localStorage.setItem(obsKey, JSON.stringify(saved)); } catch {}
        });
      });
      app.querySelectorAll("[data-chk]").forEach(el => {
        const k = "chk:" + el.dataset.chk;
        if (saved[k]) el.checked = true;
        el.addEventListener("change", () => {
          saved[k] = el.checked;
          try { localStorage.setItem(obsKey, JSON.stringify(saved)); } catch {}
        });
      });
    }
    if (proj.quiz) {
      app.querySelectorAll(".quiz-opt").forEach(btn => {
        btn.addEventListener("click", () => {
          const qi = Number(btn.dataset.qi);
          const oi = Number(btn.dataset.oi);
          const item = proj.quiz[qi];
          const wrap = btn.closest(".quiz-item");
          wrap.querySelectorAll(".quiz-opt").forEach((b, idx) => {
            b.classList.remove("correct", "wrong");
            if (idx === item.answer) b.classList.add("correct");
            else if (idx === oi) b.classList.add("wrong");
          });
          const fb = $(`#quiz-fb-${qi}`);
          if (fb) {
            fb.textContent = oi === item.answer ? "✓ Correct!" : "✗ Not quite — check the highlighted correct answer.";
            fb.className = "quiz-fb " + (oi === item.answer ? "ok" : "err");
          }
        });
      });
    }
    $("#btn-complete").addEventListener("click", opts.onToggleComplete);
  }

  function wireJumpLinks(root) {
    root.querySelectorAll("[data-jump]").forEach(a => {
      a.addEventListener("click", e => {
        e.preventDefault();
        const target = $(a.dataset.jump);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  // =========================================================================
  // PAGES
  // =========================================================================
  function stageCard(s) {
    const done = stageDoneCount(s);
    const total = s.lessons.length;
    const pct = Math.round((done / total) * 100);
    const complete = done === total;
    return `<article class="card ${complete ? "done-card" : ""}">
      <a href="#/stage/${s.n}">
        ${imgTag(s.img)}
        <div class="b">
          <span class="tag ${complete ? "ok" : ""}">Stage ${String(s.n).padStart(2, "0")}${complete ? " · Complete ✓" : ""}</span>
          <h2>${esc(s.title)}</h2>
          <p class="mut" style="font-size:14px">${esc(s.desc)}</p>
          <div class="bar ${complete ? "ok" : ""}"><i style="width:${pct}%"></i></div>
          <small class="mut">${total} lessons · ${done} completed (${pct}%)</small>
        </div>
      </a>
    </article>`;
  }

  function renderDashboard() {
    setPageSEO({
      title: "EdTechra Robotics – Learn Electronics, ESP32 & Robotics",
      description: "Learn electronics and robotics from scratch. Explore ESP32 programming, circuit building, sensors, automation and hands-on robotics projects with visual guidance.",
      path: "/",
      breadcrumbs: [["Home", "/"]]
    });
    const doneCount = ALL_LESSONS.filter(l => Progress.isLessonDone(l.id)).length;
    const projDone = PROJECT_LIST.filter(p => Progress.isProjDone(p.id)).length;
    const next = ALL_LESSONS.find(l => !Progress.isLessonDone(l.id)) || ALL_LESSONS[0];
    const pct = Math.round((doneCount / ALL_LESSONS.length) * 100);

    app.innerHTML = `
      <div class="hero">
        <div>
          <span class="pill">EDTECHRA ROBOTICS · ELECTRONICS FOR BEGINNERS</span>
          <h1 style="margin-top:10px">Learn Electronics. Build Circuits. Create Intelligence.</h1>
          <p class="mut">Beginner electronics projects, Arduino and ESP32 tutorials, verified breadboard diagrams, and robotics for students.</p>
          <div class="hero-stats">
            <span class="pill">${doneCount} / ${ALL_LESSONS.length} Lessons (${pct}%)</span>
            <span class="pill">${projDone} / ${PROJECT_LIST.length} Projects Built</span>
            <span class="pill">10 Curriculum Stages</span>
          </div>
          <div class="row">
            <a class="btn" href="#/lesson/${next.id}">${doneCount ? "Continue" : "Start Learning"}: ${esc(next.title)}</a>
            <a class="btn alt" href="#/projects">Browse ${PROJECT_LIST.length} ESP32 Projects</a>
            <a class="btn alt" href="#/fix">Pinouts &amp; Safety</a>
          </div>
        </div>
        ${imgTag(next.img, "", next.title, true)}
      </div>

      <div class="between" style="margin-bottom:12px">
        <h2>10-Stage Electronics &amp; ESP32 Learning Roadmap</h2>
        <a class="crumb" style="margin:0" href="#/roadmap">View full roadmap →</a>
      </div>
      <div class="grid">${STAGES.map(stageCard).join("")}</div>
    `;
  }

  function renderRoadmap() {
    setPageSEO({
      title: "Electronics Learning Roadmap (10 Stages) | EdTechra Robotics",
      description: "Step-by-step electronics for beginners and Arduino & ESP32 tutorials across 10 structured stages from basic LEDs to autonomous robotics.",
      path: "/roadmap",
      breadcrumbs: [["Home", "/"], ["Learning Roadmap", "/roadmap"]]
    });
    const doneCount = ALL_LESSONS.filter(l => Progress.isLessonDone(l.id)).length;
    app.innerHTML = `
      <h1>Electronics &amp; Robotics Learning Roadmap</h1>
      <p class="mut">Master electronics for beginners, learn ESP32 programming, and build smart home automation and robotics for students across 10 open stages. Progress: <b>${doneCount} of ${ALL_LESSONS.length}</b> lessons complete.</p>
      <div class="grid">${STAGES.map(stageCard).join("")}</div>
    `;
  }

  function renderStage(n) {
    const s = STAGES[n - 1];
    if (!s) return (app.innerHTML = `<p>Stage not found. <a href="#/roadmap">Back to Roadmap</a></p>`);
    setPageSEO({
      title: `Stage ${String(s.n).padStart(2, "0")}: ${s.title} | EdTechra Robotics`,
      description: `${s.desc} Visual beginner electronics and ESP32 tutorials with circuit diagrams and step-by-step wiring.`,
      path: `/stage/${s.n}`,
      breadcrumbs: [["Home", "/"], ["Roadmap", "/roadmap"], [`Stage ${s.n}: ${s.title}`, `/stage/${s.n}`]]
    });
    const done = stageDoneCount(s);
    const prevStage = n > 1 ? `<a class="btn alt sm" href="#/stage/${n - 1}">‹ Stage ${n - 1}</a>` : "";
    const nextStage = n < STAGES.length ? `<a class="btn alt sm" href="#/stage/${n + 1}">Stage ${n + 1} ›</a>` : "";

    app.innerHTML = `
      <a class="crumb" href="#/roadmap">‹ Back to Roadmap</a>
      <div class="between">
        <div>
          <span class="tag">Stage ${String(s.n).padStart(2, "0")} of 10</span>
          <h1>${esc(s.title)}</h1>
          <p class="mut">${esc(s.desc)}</p>
        </div>
        <div class="row">${prevStage}${nextStage}</div>
      </div>
      <div class="bar ${done === s.lessons.length ? "ok" : ""}" style="max-width:360px"><i style="width:${Math.round(done / s.lessons.length * 100)}%"></i></div>
      <p class="mut" style="font-size:14px">${done} of ${s.lessons.length} lessons completed</p>
      <div class="grid">
        ${s.lessons.map((l, i) => {
          const isDone = Progress.isLessonDone(l.id);
          return `<article class="card ${isDone ? "done-card" : ""}">
            <a href="#/lesson/${l.id}">
              ${imgTag(l.img)}
              <div class="b">
                <span class="tag ${isDone ? "ok" : ""}">Lesson ${i + 1} · ${l.type === "project" ? "Hands-On Lab" : "Visual Guide"}${isDone ? " · Done ✓" : ""}</span>
                <h2>${esc(l.title)}</h2>
              </div>
            </a>
          </article>`;
        }).join("")}
      </div>
    `;
  }

  function renderLesson(id) {
    const idx = ALL_LESSONS.findIndex(x => x.id === id);
    if (idx === -1) return (app.innerHTML = `<p>Lesson not found. <a href="#/roadmap">Back to Roadmap</a></p>`);
    const l = ALL_LESSONS[idx];
    setPageSEO({
      title: `${l.title} – Stage ${l.stage} Tutorial | EdTechra Robotics`,
      description: l.explain || `Step-by-step beginner electronics tutorial: ${l.title} with visual circuit diagrams and ESP32 guidance.`,
      path: `/lesson/${l.id}`,
      breadcrumbs: [["Home", "/"], [`Stage ${l.stage}: ${l.stageTitle}`, `/stage/${l.stage}`], [l.title, `/lesson/${l.id}`]]
    });
    const prev = ALL_LESSONS[idx - 1];
    const next = ALL_LESSONS[idx + 1];
    const isDone = Progress.isLessonDone(l.id);

    const navHtml = `
      ${prev ? `<a class="btn alt" href="#/lesson/${prev.id}">‹ Previous</a>` : ""}
      ${next ? `<a class="btn" href="#/lesson/${next.id}">Next Lesson: ${esc(next.title)} ›</a>` : `<a class="btn ok" href="#/badges">View Achievements ›</a>`}
    `;

    const headerHtml = `
      <a class="crumb" href="#/stage/${l.stage}">‹ Stage ${l.stage}: ${esc(l.stageTitle)}</a>
      <div class="between">
        <div>
          <span class="tag">Stage ${String(l.stage).padStart(2, "0")} · Lesson ${l.indexInStage}</span>
          <h1>${esc(l.title)}</h1>
        </div>
        ${isDone ? '<span class="pill ok">Completed ✓</span>' : ""}
      </div>
    `;

    // Practical 10-step lesson linked to a verified project
    if (l.type === "project" && l.projectId && PROJECTS[l.projectId]) {
      renderTenStepProject(PROJECTS[l.projectId], {
        headerHtml,
        isDone,
        completeLabel: "Mark Lesson as Completed",
        navHtml,
        onToggleComplete: () => {
          Progress.toggleLesson(l.id);
          renderLesson(l.id);
        }
      });
      return;
    }

    // Visual Concept / Foundation Lesson
    const codeMap = {};
    const hasCode = Boolean(l.code);
    if (hasCode) codeMap[l.id] = l.code;

    app.innerHTML = `
      ${headerHtml}

      <section class="sec">
        <div class="sec-head"><span class="sec-badge">Step 1</span><h2>Discover</h2></div>
        <p>${renderInlineCode(l.explain)}</p>
        <p><b>Learning Goal:</b> ${renderInlineCode(l.objective)}</p>
        ${diagramStage(l.img, l.title)}
        ${l.glossary ? `
          <h3 style="margin-top:16px">Key Words Explained Simply</h3>
          <div class="glossary">
            ${l.glossary.map(g => `<div class="gloss-item"><b>${esc(g[0])}:</b> ${renderInlineCode(g[1])}</div>`).join("")}
          </div>` : ""}
      </section>

      ${l.visuals && l.visuals.length ? `
        <section class="sec">
          <div class="sec-head"><span class="sec-badge">Step 2</span><h2>Visual Diagrams &amp; Reference</h2></div>
          <div class="diagram-stack">
            ${l.visuals.map(v => diagramStage(v.img, v.title, v.caption)).join("")}
          </div>
        </section>` : ""}

      ${l.steps && l.steps.length ? `
        <section class="sec">
          <div class="sec-head"><span class="sec-badge">Step 3</span><h2>Guided Visual Walkthrough</h2></div>
          <div class="build-steps">
            ${l.steps.map((st, i) => buildStepCard(i + 1, st[0], st[1], st[2])).join("")}
          </div>
        </section>` : ""}

      ${hasCode ? `
        <section class="sec">
          <div class="sec-head"><span class="sec-badge">Try It</span><h2>ESP32 Arduino Code</h2></div>
          <p class="mut">Copy this sketch into Arduino IDE, select <b>ESP32 Dev Module</b> and your COM port, and click Upload.</p>
          ${buildCodeWidget(l.code, l.id, l.id)}
          <ul>${(l.codeNotes || []).map(n => `<li>${renderInlineCode(n)}</li>`).join("")}</ul>
        </section>` : ""}

      ${l.trouble && l.trouble.length ? `
        <section class="sec">
          <div class="sec-head"><span class="sec-badge">Common Questions</span><h2>Troubleshooting &amp; Tips</h2></div>
          <div class="grid">
            ${l.trouble.map(t => `<div class="card"><div class="b"><h3>${esc(t[0])}</h3><p class="mut" style="margin:0">${renderInlineCode(t[1])}</p></div></div>`).join("")}
          </div>
        </section>` : ""}

      <section class="sec">
        <div class="sec-head"><span class="sec-badge">Practice</span><h2>Practical Challenge</h2></div>
        <p>${renderInlineCode(l.challenge)}</p>
      </section>

      <section class="sec">
        <div class="sec-head"><span class="sec-badge">Complete</span><h2>Update Your Progress</h2></div>
        <div class="between">
          <button class="btn ${isDone ? "ok" : ""}" id="btn-complete" type="button">
            ${isDone ? "Completed ✓ (Tap to undo)" : "Mark Lesson as Completed"}
          </button>
          <div class="row">${navHtml}</div>
        </div>
      </section>
    `;

    if (hasCode) wireCodeWidgets(app, codeMap);
    $("#btn-complete").addEventListener("click", () => {
      Progress.toggleLesson(l.id);
      renderLesson(l.id);
    });
  }

  // =========================================================================
  // COMPONENT EXPLORER
  // =========================================================================
  let activeCompCat = "All";
  function renderComponents(compId) {
    if (compId) {
      const c = COMPS.find(x => x.id === compId) || COMPS[+compId];
      if (!c) return (app.innerHTML = `<p>Component not found. <a href="#/components">Back to Components</a></p>`);
      setPageSEO({
        title: `${c.name} Pinout & Beginner Guide | EdTechra Robotics`,
        description: `${c.does} ${c.works} Safe wiring and ESP32 projects using ${c.name}.`,
        path: `/components/${c.id}`,
        breadcrumbs: [["Home", "/"], ["Components", "/components"], [c.name, `/components/${c.id}`]]
      });
      Progress.markSeenComp(c.name);
      const related = (c.projects || []).map(pid => PROJECTS[pid]).filter(Boolean);
      app.innerHTML = `
        <a class="crumb" href="#/components">‹ Back to Component Explorer</a>
        <span class="tag">${esc(c.cat)}</span>
        <h1>${esc(c.name)}</h1>
        <section class="sec">
          <div class="diagram-stack">
            ${diagramStage(c.img, c.name)}
            ${c.extraImg ? diagramStage(c.extraImg, "Pinout & Wiring Reference") : ""}
          </div>
          <p><b>What it does:</b> ${renderInlineCode(c.does)}</p>
          <p><b>How it works:</b> ${renderInlineCode(c.works)}</p>
          <p><b>Pins &amp; Terminals:</b> ${renderInlineCode(c.pins)}</p>
          <div class="warn"><b>How to connect safely:</b> ${renderInlineCode(c.connect)}</div>
          ${related.length ? `
            <h3 style="margin-top:16px">Build Projects Using This Component</h3>
            <div class="row" style="margin-top:8px">
              ${related.map(p => `<a class="btn alt sm" href="#/project/${p.id}">${esc(p.name)} →</a>`).join("")}
            </div>` : ""}
        </section>
      `;
      return;
    }

    const cats = ["All", ...new Set(COMPS.map(c => c.cat))];
    const list = activeCompCat === "All" ? COMPS : COMPS.filter(c => c.cat === activeCompCat);
    setPageSEO({
      title: "Electronic Component Explorer – Pins, Resistors & Sensors | EdTechra Robotics",
      description: "Explore essential electronics components for beginners: LEDs, resistors, ESP32 DevKit V1, soil moisture sensors, ultrasonic HC-SR04, relays, and L298N motor drivers.",
      path: "/components",
      breadcrumbs: [["Home", "/"], ["Component Explorer", "/components"]]
    });

    app.innerHTML = `
      <h1>Component Explorer</h1>
      <p class="mut">Tap any component to inspect its pins, safety rules, reference diagram, and matching projects.</p>
      <div class="tabs">
        ${cats.map(cat => `<button class="tab ${cat === activeCompCat ? "active" : ""}" data-ccat="${esc(cat)}">${esc(cat)}</button>`).join("")}
      </div>
      <div class="grid">
        ${list.map(c => `
          <article class="card">
            <a href="#/components/${c.id}">
              ${imgTag(c.img, "", c.name)}
              <div class="b">
                <span class="tag">${esc(c.cat)}</span>
                <h2>${esc(c.name)}</h2>
                <p class="mut" style="font-size:14px;margin:0">${esc(c.does)}</p>
              </div>
            </a>
          </article>`).join("")}
      </div>
    `;
    app.querySelectorAll("[data-ccat]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeCompCat = btn.dataset.ccat;
        renderComponents();
      });
    });
  }

  // =========================================================================
  // PROJECT LIBRARY (All 34 verified projects)
  // =========================================================================
  let activeProjCat = "All";
  function renderProjects() {
    const cats = ["All", ...new Set(PROJECT_LIST.map(p => p.cat))];
    const list = activeProjCat === "All" ? PROJECT_LIST : PROJECT_LIST.filter(p => p.cat === activeProjCat);
    setPageSEO({
      title: "ESP32 & Beginner Electronics Projects (35 Visual Guides) | EdTechra Robotics",
      description: "Explore 35 beginner electronics projects & ESP32 projects: LED circuit projects, buzzer & mini piano, soil moisture sensor projects, smart home automation, and robotics for students.",
      path: "/projects",
      breadcrumbs: [["Home", "/"], ["Projects", "/projects"]]
    });

    app.innerHTML = `
      <h1>Project Library</h1>
      <p class="mut">All <b>${PROJECT_LIST.length} hands-on projects</b> include verified circuit diagrams, step-by-step wiring, and tested code.</p>
      <div class="tabs">
        ${cats.map(cat => `<button class="tab ${cat === activeProjCat ? "active" : ""}" data-pcat="${esc(cat)}">${esc(cat)} (${cat === "All" ? PROJECT_LIST.length : PROJECT_LIST.filter(p => p.cat === cat).length})</button>`).join("")}
      </div>
      <div class="grid">
        ${list.map(p => {
          const done = Progress.isProjDone(p.id);
          return `<article class="card ${done ? "done-card" : ""}">
            <a href="#/project/${p.id}">
              ${imgTag(p.img, "", p.name)}
              <div class="b">
                <span class="tag ${done ? "ok" : ""}">${esc(p.cat)} · ${esc(p.diff)}${done ? " · Built ✓" : ""}</span>
                <h2>${esc(p.name)}</h2>
                <small class="mut">${esc(p.time)} · ${p.esp32 ? "ESP32 + Code" : "Battery Circuit"}</small>
              </div>
            </a>
          </article>`;
        }).join("")}
      </div>
    `;
    app.querySelectorAll("[data-pcat]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeProjCat = btn.dataset.pcat;
        renderProjects();
      });
    });
  }

  function renderProjectDetail(id) {
    const p = PROJECTS[id];
    if (!p) return (app.innerHTML = `<p>Project not found. <a href="#/projects">Back to Projects</a></p>`);
    const a = window.getAsset(p.img);
    setPageSEO({
      title: `${p.name} – ESP32 & Electronics Project | EdTechra Robotics`,
      description: `${p.explain} Complete ${p.cat.toLowerCase()} project with breadboard wiring diagram, components list, and verified ESP32 Arduino code.`,
      path: `/project/${p.id}`,
      ogImage: (a && !a.path.startsWith("data:")) ? a.path : undefined,
      breadcrumbs: [["Home", "/"], ["Projects", "/projects"], [p.name, `/project/${p.id}`]]
    });
    const isDone = Progress.isProjDone(p.id);
    const idx = PROJECT_LIST.findIndex(x => x.id === p.id);
    const nextP = PROJECT_LIST[idx + 1];

    renderTenStepProject(p, {
      headerHtml: `
        <a class="crumb" href="#/projects">‹ Back to Project Library</a>
        <div class="between">
          <div>
            <span class="tag">${esc(p.cat)} · ${esc(p.diff)} · ${esc(p.time)}</span>
            <h1>${esc(p.name)}</h1>
          </div>
          ${isDone ? '<span class="pill ok">Built ✓</span>' : ""}
        </div>
      `,
      isDone,
      completeLabel: "Mark Project as Completed",
      navHtml: nextP ? `<a class="btn" href="#/project/${nextP.id}">Next Project: ${esc(nextP.name)} ›</a>` : "",
      onToggleComplete: () => {
        Progress.toggleProj(p.id);
        renderProjectDetail(p.id);
      }
    });
  }

  // =========================================================================
  // CODE LIBRARY (All 30 verified ESP32 Arduino sketches)
  // =========================================================================
  let activeCodeCat = "All";
  function renderCodeLibrary() {
    setPageSEO({
      title: "ESP32 Arduino Code Library – 31 Verified Sketches | EdTechra Robotics",
      description: "Copy or download verified Arduino and ESP32 tutorials and sketches for LEDs, buzzers, sensors, relays, smart automation, and robotics.",
      path: "/code",
      breadcrumbs: [["Home", "/"], ["Code Library", "/code"]]
    });
    const espProjects = [PROJECTS["first-led"], ...PROJECT_LIST.filter(p => p.esp32 && p.code)];
    const cats = ["All", ...new Set(espProjects.map(p => p.cat))];
    const list = activeCodeCat === "All" ? espProjects : espProjects.filter(p => p.cat === activeCodeCat);
    const codeMap = {};

    app.innerHTML = `
      <h1>ESP32 Code Library</h1>
      <p class="mut">Board: <b>ESP32 DevKit V1 (Arduino IDE)</b> · <b>${espProjects.length} verified sketches</b> matching every wiring diagram 1-to-1.</p>
      <div class="tabs">
        ${cats.map(cat => `<button class="tab ${cat === activeCodeCat ? "active" : ""}" data-kcat="${esc(cat)}">${esc(cat)}</button>`).join("")}
      </div>
      ${list.map(p => {
        codeMap["lib-" + p.id] = p.code;
        return `<details class="sec">
          <summary>
            <span><span class="tag" style="margin-right:8px">${esc(p.cat)}</span> ${esc(p.name)}</span>
          </summary>
          <div style="margin-top:14px">
            <p class="mut" style="font-size:14px">${esc(p.objective)}</p>
            ${buildCodeWidget(p.code, p.id, "lib-" + p.id)}
            <p style="margin-top:10px"><a class="crumb" style="margin:0" href="${p.id === "first-led" ? "#/lesson/led-first" : "#/project/" + p.id}">Open full wiring diagram &amp; build guide →</a></p>
          </div>
        </details>`;
      }).join("")}
    `;

    wireCodeWidgets(app, codeMap);
    app.querySelectorAll("[data-kcat]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeCodeCat = btn.dataset.kcat;
        renderCodeLibrary();
      });
    });
  }

  // =========================================================================
  // HELP, TROUBLESHOOTING, REFERENCE & SAFETY HUB
  // =========================================================================
  function renderHelpAndReference() {
    setPageSEO({
      title: "ESP32 Pinouts, Safety Guides & Troubleshooting | EdTechra Robotics",
      description: "Master 30-pin ESP32 DevKit V1 pinouts, breadboard layout, low-voltage safety rules, and beginner circuit troubleshooting.",
      path: "/fix",
      breadcrumbs: [["Home", "/"], ["Pinouts & Help", "/fix"]]
    });
    app.innerHTML = `
      <h1>Help, Pinouts &amp; Safety Centre</h1>
      <p class="mut">Quickly fix common circuit issues or zoom into our master ESP32 pinouts, breadboard layout, and safety guides.</p>

      <h2 style="margin-top:22px">Master Reference Diagrams</h2>
      <div class="diagram-stack">
        ${(window.REFERENCE_DIAGRAMS || []).map(id => {
          const a = window.getAsset(id) || {};
          return diagramStage(id, a.title || id, a.pins || "");
        }).join("")}
      </div>

      <h2 style="margin-top:28px">Essential Safety Guides</h2>
      <div class="diagram-stack">
        ${(window.SAFETY_DIAGRAMS || []).map(id => {
          const a = window.getAsset(id) || {};
          return diagramStage(id, a.title || id, a.pins || "");
        }).join("")}
      </div>

      <h2 style="margin-top:28px">Troubleshooting Guide</h2>
      ${TS.map((t, i) => `
        <details class="sec" ${i === 0 ? "open" : ""}>
          <summary>${esc(t.q)}</summary>
          <div class="ts-body">
            <ol style="margin:0;padding-left:20px">${t.steps.map(st => `<li style="margin-bottom:8px">${renderInlineCode(st)}</li>`).join("")}</ol>
            ${diagramStage(t.img, t.q)}
          </div>
        </details>`).join("")}
    `;
  }

  // =========================================================================
  // ACHIEVEMENTS / BADGES
  // =========================================================================
  function renderBadges() {
    setPageSEO({
      title: "Learning Achievements & Badges | EdTechra Robotics",
      description: "Track your electronics and robotics learning milestones and unlock academy badges.",
      path: "/badges",
      breadcrumbs: [["Home", "/"], ["Badges", "/badges"]]
    });
    const p = Progress.get();
    const badges = [
      ["Electronics Explorer", "Complete your first lesson", p.done.length > 0],
      ["Component Detective", "Inspect 5 components in the Explorer", p.seen.length >= 5],
      ["Circuit Builder", "Finish Stage 3: Circuit Building Fundamentals", stageDoneCount(STAGES[2]) === STAGES[2].lessons.length],
      ["LED Creator", "Complete any LED project or Stage 4", stageDoneCount(STAGES[3]) === STAGES[3].lessons.length || PROJECT_LIST.some(x => x.cat === "LED" && p.proj.includes(x.id))],
      ["Sound Engineer", "Complete any Buzzer project or Stage 5", stageDoneCount(STAGES[4]) === STAGES[4].lessons.length || PROJECT_LIST.some(x => x.cat === "Buzzer" && p.proj.includes(x.id))],
      ["ESP32 Explorer", "Finish Stage 6: Microcontrollers", stageDoneCount(STAGES[5]) === STAGES[5].lessons.length],
      ["Sensor Specialist", "Finish Stage 7: Sensors Laboratory", stageDoneCount(STAGES[6]) === STAGES[6].lessons.length],
      ["Automation Engineer", "Finish Stage 9: Smart Automation", stageDoneCount(STAGES[8]) === STAGES[8].lessons.length],
      ["Junior Robotics Engineer", "Finish Stage 10: Innovation & Robotics", stageDoneCount(STAGES[9]) === STAGES[9].lessons.length]
    ];
    const earned = badges.filter(b => b[2]).length;

    app.innerHTML = `
      <h1>Achievements</h1>
      <p class="mut">You have earned <b>${earned} of ${badges.length}</b> academy badges.</p>
      <div class="grid">
        ${badges.map(b => `
          <article class="card ${b[2] ? "done-card" : "lock"}">
            <div class="b">
              <span class="tag ${b[2] ? "ok" : ""}">${b[2] ? "Earned ✓" : "Locked"}</span>
              <h2>${esc(b[0])}</h2>
              <p class="mut" style="margin:0">${esc(b[1])}</p>
            </div>
          </article>`).join("")}
      </div>
    `;
  }

  // =========================================================================
  // LIGHTBOX ZOOM MODAL (with +, −, Fit, Close & Escape key)
  // =========================================================================
  let zoomScale = 1;
  function openZoom(src, title) {
    zoomScale = 1;
    zoomEl.innerHTML = `
      <div class="zoom-bar">
        <span class="zoom-title">${esc(title || "Diagram Viewer")}</span>
        <div class="row">
          <button class="btn alt sm" type="button" id="z-out">− Zoom Out</button>
          <button class="btn alt sm" type="button" id="z-fit">Fit</button>
          <button class="btn alt sm" type="button" id="z-in">+ Zoom In</button>
          <button class="btn sm" type="button" id="z-close">Close ✕</button>
        </div>
      </div>
      <div class="zoom-stage" id="z-stage">
        <img id="z-img" src="${src}" alt="${esc(title || "Zoomed diagram")}">
      </div>
    `;
    zoomEl.hidden = false;

    const stage = $("#z-stage", zoomEl);
    const zImg = $("#z-img", zoomEl);
    const applyZoom = () => {
      if (zoomScale <= 1) {
        zoomScale = 1;
        stage.classList.remove("zoomed");
        zImg.style.width = "";
      } else {
        stage.classList.add("zoomed");
        zImg.style.width = Math.round(900 * zoomScale) + "px";
      }
    };

    $("#z-in", zoomEl).onclick = () => { zoomScale = Math.min(3, zoomScale + 0.5); applyZoom(); };
    $("#z-out", zoomEl).onclick = () => { zoomScale = Math.max(1, zoomScale - 0.5); applyZoom(); };
    $("#z-fit", zoomEl).onclick = () => { zoomScale = 1; applyZoom(); };
    $("#z-close", zoomEl).onclick = closeZoom;
    zImg.onclick = () => { zoomScale = zoomScale > 1 ? 1 : 2; applyZoom(); };
    stage.onclick = e => { if (e.target === stage) closeZoom(); };
  }

  function closeZoom() {
    zoomEl.hidden = true;
    zoomEl.innerHTML = "";
  }

  document.addEventListener("click", e => {
    const zBtn = e.target.closest("[data-zoom-src]");
    if (zBtn) {
      openZoom(zBtn.dataset.zoomSrc, zBtn.dataset.zoomTitle || "Diagram Viewer");
      return;
    }
    const img = e.target.closest("img.big");
    if (img) {
      openZoom(img.src, img.dataset.title || img.alt);
    }
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !zoomEl.hidden) closeZoom();
  });

  // =========================================================================
  // ROUTER & ACTIVE NAV
  // =========================================================================
  function updateActiveNav(seg) {
    const map = {
      "": "/",
      roadmap: "/roadmap",
      stage: "/roadmap",
      lesson: "/roadmap",
      components: "/components",
      projects: "/projects",
      project: "/projects",
      piano: "/projects",
      code: "/code",
      fix: "/fix",
      badges: "/badges"
    };
    const target = map[seg] || "/";
    document.querySelectorAll("header nav a").forEach(a => {
      const href = (a.getAttribute("href") || "").replace(/^#/, "");
      a.classList.toggle("active", href === target);
    });
  }

  function route() {
    if (typeof window.unmountInteractivePiano === "function") {
      window.unmountInteractivePiano();
    }
    let raw = "";
    if (USE_CLEAN_URLS) {
      if (location.hash && location.hash.startsWith("#/")) {
        const clean = "/" + location.hash.slice(2).replace(/^\/+/, "");
        history.replaceState(null, "", clean);
      }
      raw = location.pathname.replace(/^\/+|\/+$/g, "");
      if (raw === "index.html" || raw === "EdTechra Electronics Academy.html") raw = "";
    } else {
      raw = (location.hash.replace(/^#\/?/, "") || "");
    }
    const parts = raw.split("/");
    const head = parts[0] || "";
    updateActiveNav(head);
    window.scrollTo(0, 0);

    if (head === "") renderDashboard();
    else if (head === "roadmap") renderRoadmap();
    else if (head === "stage") renderStage(+parts[1]);
    else if (head === "lesson") renderLesson(parts[1]);
    else if (head === "components") renderComponents(parts[1]);
    else if (head === "projects") renderProjects();
    else if (head === "project") renderProjectDetail(parts[1]);
    else if (head === "piano") renderInteractivePianoStudio();
    else if (head === "code") renderCodeLibrary();
    else if (head === "fix") renderHelpAndReference();
    else if (head === "badges") renderBadges();
    else renderDashboard();

    // Rewrite internal #/ links to clean URLs when running on HTTP/HTTPS
    if (USE_CLEAN_URLS) {
      app.querySelectorAll('a[href^="#/"]').forEach(a => {
        const clean = "/" + a.getAttribute("href").slice(2).replace(/^\/+/, "");
        a.setAttribute("href", clean);
      });
    }

    app.focus({ preventScroll: true });
  }

  document.addEventListener("click", e => {
    if (!USE_CLEAN_URLS) return;
    const link = e.target.closest("a[href]");
    if (!link) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || link.target === "_blank") return;
    const href = link.getAttribute("href") || "";
    if (href.startsWith("/") && !href.startsWith("/apps/") && !href.startsWith("/assets/")) {
      e.preventDefault();
      navigateTo(href);
    } else if (href.startsWith("#/")) {
      e.preventDefault();
      navigateTo(href.slice(1));
    }
  });

  window.addEventListener("popstate", route);
  window.addEventListener("hashchange", route);
  route();
})();
