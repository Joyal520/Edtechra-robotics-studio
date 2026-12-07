// EdTechra ESP32 Interactive Mini Piano — Top-Level Integrated Module (No Iframe)
// Calls navigator.serial.requestPort() directly from the top-level document user gesture.
(function () {
  "use strict";

  const BASE_NOTES = [
    { key: "a", note: "C",  octaveOffset: 0, baseFreq: 262, type: "white", color: "#ec4899", tint: "#fce7f3" },
    { key: "w", note: "C#", octaveOffset: 0, baseFreq: 277, type: "black", color: "#f43f5e", leftPct: 8.4 },
    { key: "s", note: "D",  octaveOffset: 0, baseFreq: 294, type: "white", color: "#f97316", tint: "#ffedd5" },
    { key: "e", note: "D#", octaveOffset: 0, baseFreq: 311, type: "black", color: "#f59e0b", leftPct: 21.0 },
    { key: "d", note: "E",  octaveOffset: 0, baseFreq: 330, type: "white", color: "#eab308", tint: "#fef9c3" },
    { key: "f", note: "F",  octaveOffset: 0, baseFreq: 349, type: "white", color: "#10b981", tint: "#d1fae5" },
    { key: "t", note: "F#", octaveOffset: 0, baseFreq: 370, type: "black", color: "#14b8a6", leftPct: 46.2 },
    { key: "g", note: "G",  octaveOffset: 0, baseFreq: 392, type: "white", color: "#06b6d4", tint: "#cffafe" },
    { key: "y", note: "G#", octaveOffset: 0, baseFreq: 415, type: "black", color: "#3b82f6", leftPct: 58.8 },
    { key: "h", note: "A",  octaveOffset: 0, baseFreq: 440, type: "white", color: "#6366f1", tint: "#e0e7ff" },
    { key: "u", note: "A#", octaveOffset: 0, baseFreq: 466, type: "black", color: "#8b5cf6", leftPct: 71.4 },
    { key: "j", note: "B",  octaveOffset: 0, baseFreq: 494, type: "white", color: "#a855f7", tint: "#f3e8ff" },
    { key: "k", note: "C",  octaveOffset: 1, baseFreq: 523, type: "white", color: "#ec4899", tint: "#fce7f3" }
  ];

  const SAMPLE_MELODIES = {
    twinkle: {
      title: "Twinkle Twinkle Little Star",
      steps: [
        ["a", 320, 70], ["a", 320, 70], ["g", 320, 70], ["g", 320, 70],
        ["h", 320, 70], ["h", 320, 70], ["g", 620, 120],
        ["f", 320, 70], ["f", 320, 70], ["d", 320, 70], ["d", 320, 70],
        ["s", 320, 70], ["s", 320, 70], ["a", 660, 80]
      ]
    },
    birthday: {
      title: "Happy Birthday",
      steps: [
        ["a", 240, 50], ["a", 180, 50], ["s", 380, 60], ["a", 380, 60], ["f", 380, 60], ["d", 640, 120],
        ["a", 240, 50], ["a", 180, 50], ["s", 380, 60], ["a", 380, 60], ["g", 380, 60], ["f", 640, 120],
        ["a", 240, 50], ["a", 180, 50], ["k", 380, 60], ["h", 380, 60], ["f", 380, 60], ["d", 380, 60], ["s", 620, 100]
      ]
    },
    ode: {
      title: "Ode to Joy",
      steps: [
        ["d", 320, 60], ["d", 320, 60], ["f", 320, 60], ["g", 320, 60],
        ["g", 320, 60], ["f", 320, 60], ["d", 320, 60], ["s", 320, 60],
        ["a", 320, 60], ["a", 320, 60], ["s", 320, 60], ["d", 320, 60],
        ["d", 460, 60], ["s", 200, 50], ["s", 620, 80]
      ]
    },
    mary: {
      title: "Mary Had a Little Lamb",
      steps: [
        ["d", 300, 60], ["s", 300, 60], ["a", 300, 60], ["s", 300, 60],
        ["d", 300, 60], ["d", 300, 60], ["d", 560, 110],
        ["s", 300, 60], ["s", 300, 60], ["s", 560, 110],
        ["d", 300, 60], ["g", 300, 60], ["g", 580, 80]
      ]
    }
  };

  let activeCleanup = null;

  window.unmountInteractivePiano = function () {
    if (typeof activeCleanup === "function") {
      activeCleanup();
      activeCleanup = null;
    }
  };

  window.mountInteractivePiano = function (container) {
    window.unmountInteractivePiano();

    const sketchCode = (window.PROJECTS_DATA && window.PROJECTS_DATA["mini-piano"] && window.PROJECTS_DATA["mini-piano"].code) || "";

    container.innerHTML = `
      <div class="piano-studio-bar">
        <div class="row">
          <a class="btn alt sm" href="#/project/mini-piano">‹ Back to Mini Piano Guide</a>
          <a class="btn alt sm" href="#/stage/5">Stage 05: Buzzer Lab</a>
        </div>
        <div class="row">
          <a class="btn alt sm" href="apps/mini-piano.html" target="_blank" rel="noopener">Open Standalone Page ↗</a>
        </div>
      </div>

      <div class="piano-studio-root" id="pRoot">
        <div class="p-card p-header">
          <div class="p-brand">
            <div class="p-logo" aria-hidden="true">🎹</div>
            <div>
              <h1>EDTECHRA MINI PIANO</h1>
              <p>BUILD IT. CONNECT IT. PLAY MUSIC!</p>
            </div>
          </div>
          <div class="p-header-actions">
            <div id="pHeaderPill" class="p-status-pill disconnected" role="status" aria-live="polite">
              <span class="p-status-dot"></span>
              <span id="pHeaderStatus">ESP32 DISCONNECTED</span>
            </div>
            <button id="pHeaderConnBtn" type="button" class="p-btn p-btn-connect">🔌 CONNECT ESP32</button>
          </div>
        </div>

        <div id="pCompat" class="p-compat" role="note"></div>

        <div id="pToast" class="p-toast" role="alert">
          <span id="pToastMsg"></span>
          <button id="pToastClose" type="button" class="p-toast-close" aria-label="Dismiss">✕</button>
        </div>

        <div class="p-top-grid">
          <div class="p-card p-usb-panel">
            <div class="p-usb-row">
              <div id="pUsbStatus" class="p-usb-status">🔴 ESP32 DISCONNECTED</div>
              <span class="p-baud">USB Serial • 115200 baud</span>
            </div>
            <p id="pUsbInstr" class="p-usb-instr">
              Close Arduino Serial Monitor first, connect your ESP32 via USB, and click CONNECT ESP32.
            </p>
            <div class="p-usb-btns">
              <button id="pConnBtn" type="button" class="p-btn p-btn-connect">CONNECT ESP32</button>
              <button id="pDiscBtn" type="button" class="p-btn p-btn-disconnect" disabled>DISCONNECT</button>
              <button id="pSketchBtn" type="button" class="p-btn p-btn-ghost">📄 ESP32 Arduino Code</button>
            </div>
            <div class="p-usb-hint">Direct Web Serial connection in Chrome &amp; Edge (localhost or HTTPS).</div>
          </div>

          <div class="p-card p-note-stage">
            <div class="p-note-wrap">
              <div id="pNoteOrb" class="p-orb">
                <span id="pNoteName" class="p-orb-name">—</span>
                <span id="pNoteKey" class="p-orb-key">Ready</span>
              </div>
              <div>
                <div class="p-note-label">Current Note</div>
                <div id="pFreqVal" class="p-freq">0 Hz</div>
                <div id="pNoteSub" class="p-sub">Press keys A–K or click any piano key</div>
              </div>
            </div>
            <div id="pEq" class="p-eq" aria-hidden="true">
              <div class="p-eq-bar"></div><div class="p-eq-bar"></div><div class="p-eq-bar"></div>
              <div class="p-eq-bar"></div><div class="p-eq-bar"></div><div class="p-eq-bar"></div>
            </div>
          </div>
        </div>

        <div class="p-card p-controls">
          <div class="p-ctrl-grp">
            <button id="pStartBtn" type="button" class="p-btn p-btn-turquoise">▶ Start Piano</button>
            <button id="pStopBtn" type="button" class="p-btn p-btn-stop">■ Stop Sound</button>
          </div>
          <div class="p-ctrl-grp">
            <span class="p-ctrl-lbl">Octave</span>
            <div class="p-seg" role="group" aria-label="Octave Selector">
              <button type="button" class="p-seg-btn" data-oct="3">Oct 3 (Low)</button>
              <button type="button" class="p-seg-btn active" data-oct="4">Oct 4 (Mid)</button>
              <button type="button" class="p-seg-btn" data-oct="5">Oct 5 (High)</button>
            </div>
          </div>
          <div class="p-ctrl-grp">
            <button id="pPreviewBtn" type="button" class="p-toggle on" aria-pressed="true">🔊 Laptop Preview: ON</button>
          </div>
        </div>

        <div class="p-card p-piano-card">
          <div class="p-piano-head">
            <div class="p-piano-title">🎶 Interactive Virtual Piano (Monophonic ESP32 Buzzer)</div>
            <span id="pModeBadge" class="p-mode-badge">● Piano Active — Keyboard Ready</span>
          </div>
          <div id="pStage" class="p-stage" tabindex="0" aria-label="Virtual Piano Keyboard">
            <div id="pKeys" class="p-keys"></div>
          </div>
        </div>

        <div class="p-card p-rec-card">
          <div class="p-rec-top">
            <div class="p-piano-title">🎙️ Melody Recorder</div>
            <div id="pRecStatus" class="p-rec-status">Ready to record</div>
          </div>
          <div class="p-rec-btns">
            <button id="pRecStart" type="button" class="p-btn p-btn-rec">● START RECORDING</button>
            <button id="pRecStop" type="button" class="p-btn p-btn-ghost" disabled>■ STOP RECORDING</button>
            <button id="pRecPlay" type="button" class="p-btn p-btn-play" disabled>▶ PLAY MELODY</button>
            <button id="pRecClear" type="button" class="p-btn p-btn-ghost" disabled>🗑 CLEAR RECORDING</button>
          </div>
          <div class="p-samples" role="group" aria-label="Sample Melodies">
            <span class="p-ctrl-lbl" style="color:#22d3ee">✨ Sample Melodies</span>
            <button type="button" class="p-sample-btn" data-sample="twinkle">⭐ Twinkle Twinkle</button>
            <button type="button" class="p-sample-btn" data-sample="birthday">🎂 Happy Birthday</button>
            <button type="button" class="p-sample-btn" data-sample="ode">🎶 Ode to Joy</button>
            <button type="button" class="p-sample-btn" data-sample="mary">🐑 Mary Had a Little Lamb</button>
          </div>
          <div id="pTimeline" class="p-timeline">
            <span style="color:#9aa7d6;font-size:0.86rem">No notes recorded yet. Click START RECORDING and play a melody!</span>
          </div>
        </div>

        <div class="p-info-grid">
          <div class="p-card p-info-card">
            <h3>⌨️ Keyboard Guide</h3>
            <p>Play white keys with A–K and sharp keys with W E T Y U.</p>
            <div id="pKbdGuide" style="display:flex;flex-direction:column;gap:8px"></div>
          </div>
          <div class="p-card p-info-card">
            <h3>📢 Buzzer Notes</h3>
            <p>Passive buzzers play one crisp frequency at a time at a fixed volume. Tape over the buzzer hole softens loudness.</p>
          </div>
          <div class="p-card p-info-card">
            <h3>⚡ Circuit Pins</h3>
            <p><b>ESP32 GPIO 18</b> → Passive Buzzer (+)</p>
            <p><b>ESP32 GND</b> → Passive Buzzer (−)</p>
          </div>
        </div>
      </div>

      <div id="pModal" class="p-modal-backdrop" role="dialog" aria-modal="true" aria-label="ESP32 Arduino Sketch">
        <div class="p-modal-panel">
          <div class="p-modal-head">
            <h2 style="margin:0;font-size:1.05rem">ESP32 Arduino Sketch (edtechra_mini_piano.ino)</h2>
            <button id="pModalClose" type="button" class="p-toast-close" style="color:#fff" aria-label="Close">✕</button>
          </div>
          <div class="p-modal-body">
            <p style="margin:0;font-size:0.86rem;color:#cbd5f5">Upload to ESP32 via Arduino IDE (115200 baud, Passive Buzzer on GPIO 18), then close Serial Monitor before clicking <b>CONNECT ESP32</b>.</p>
            <pre id="pModalCode" class="p-code-box"></pre>
            <div class="row" style="justify-content:flex-end">
              <button id="pModalCopy" type="button" class="p-btn p-btn-turquoise">📋 Copy Code</button>
              <button id="pModalDl" type="button" class="p-btn p-btn-connect">⬇ Download .ino</button>
            </div>
          </div>
        </div>
      </div>
    `;

    const $ = id => document.getElementById(id);
    const state = {
      octave: 4, pianoActive: true, previewAudio: true,
      heldKeys: [], currentNote: null, lastCmd: null,
      port: null, writer: null, reader: null, readClosed: null, writeClosed: null,
      isConnected: false, isConnecting: false, writeQueue: Promise.resolve(),
      isRecording: false, recStart: 0, activeRec: null, recorded: [],
      isPlaying: false, timers: [], activeSample: null
    };

    const audio = { ctx: null, osc: null, gain: null };
    function ensureAudio() {
      if (!audio.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) audio.ctx = new AC();
      }
      if (audio.ctx && audio.ctx.state === "suspended") audio.ctx.resume().catch(() => {});
    }
    function startTone(freq) {
      if (!state.previewAudio) return;
      ensureAudio();
      if (!audio.ctx) return;
      stopTone();
      const now = audio.ctx.currentTime;
      const osc = audio.ctx.createOscillator();
      const gain = audio.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.18, now + 0.015);
      osc.connect(gain); gain.connect(audio.ctx.destination);
      osc.start(now);
      audio.osc = osc; audio.gain = gain;
    }
    function stopTone() {
      if (audio.osc && audio.gain && audio.ctx) {
        try {
          const now = audio.ctx.currentTime;
          audio.gain.gain.cancelScheduledValues(now);
          audio.gain.gain.setValueAtTime(Math.max(audio.gain.gain.value, 0.001), now);
          audio.gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);
          audio.osc.stop(now + 0.035);
        } catch (e) {}
      }
      audio.osc = null; audio.gain = null;
    }

    let toastTimer = null;
    function toast(msg, type = "info", ms = 5000) {
      clearTimeout(toastTimer);
      $("pToastMsg").textContent = msg;
      $("pToast").className = `p-toast visible ${type}`;
      if (ms > 0) toastTimer = setTimeout(() => $("pToast").classList.remove("visible"), ms);
    }

    function checkCompat() {
      const box = $("pCompat");
      if (location.protocol === "file:") {
        box.innerHTML = "⚠️ <b>Opened via file:// — USB ESP32 connection requires http://localhost or HTTPS.</b> Open EdTechra Academy on localhost or HTTPS in Google Chrome or Microsoft Edge to connect your physical ESP32.";
        box.classList.add("visible");
      } else if (!("serial" in navigator)) {
        box.innerHTML = "⚠️ <b>Web Serial API is not supported in this browser.</b> Use desktop <b>Google Chrome</b> or <b>Microsoft Edge</b> to connect your physical ESP32 buzzer.";
        box.classList.add("visible");
      }
    }

    function getNotes(oct) {
      const m = Math.pow(2, oct - 4);
      return BASE_NOTES.map(n => ({
        ...n,
        frequency: oct === 4 ? n.baseFreq : Math.round(n.baseFreq * m),
        label: n.note + (oct + n.octaveOffset)
      }));
    }
    function findNote(k) { return getNotes(state.octave).find(n => n.key === String(k || "").toLowerCase()) || null; }

    function updateConnUI() {
      if (state.isConnected) {
        $("pHeaderPill").className = "p-status-pill connected";
        $("pHeaderStatus").textContent = "ESP32 CONNECTED";
        $("pHeaderConnBtn").textContent = "🔌 DISCONNECT";
        $("pHeaderConnBtn").className = "p-btn p-btn-disconnect";
        $("pUsbStatus").textContent = "🟢 ESP32 CONNECTED";
        $("pUsbInstr").textContent = "USB Serial active at 115200 baud. Press A–K or click keys to play your physical ESP32 buzzer!";
        $("pConnBtn").disabled = true;
        $("pDiscBtn").disabled = false;
      } else {
        $("pHeaderPill").className = "p-status-pill disconnected";
        $("pHeaderStatus").textContent = "ESP32 DISCONNECTED";
        $("pHeaderConnBtn").textContent = state.isConnecting ? "⏳ CONNECTING..." : "🔌 CONNECT ESP32";
        $("pHeaderConnBtn").className = "p-btn p-btn-connect";
        $("pUsbStatus").textContent = "🔴 ESP32 DISCONNECTED";
        $("pUsbInstr").textContent = "Close Arduino Serial Monitor first, connect your ESP32 via USB, and click CONNECT ESP32.";
        $("pConnBtn").disabled = state.isConnecting;
        $("pConnBtn").textContent = state.isConnecting ? "CONNECTING..." : "CONNECT ESP32";
        $("pDiscBtn").disabled = true;
      }
    }

    function sendSerial(cmd, force = false) {
      if (!state.isConnected || !state.writer) return Promise.resolve();
      const s = String(cmd).trim();
      if (!force && state.lastCmd === s) return Promise.resolve();
      state.lastCmd = s;
      state.writeQueue = state.writeQueue.then(async () => {
        if (!state.isConnected || !state.writer) return;
        await state.writer.write(s + "\n");
      }).catch(() => disconnect("Lost USB connection while sending note to ESP32."));
      return state.writeQueue;
    }

    async function readLoop() {
      if (!state.port || !state.port.readable) return;
      try {
        const dec = new TextDecoderStream();
        state.readClosed = state.port.readable.pipeTo(dec.writable);
        state.reader = dec.readable.getReader();
        while (true) {
          const { done } = await state.reader.read();
          if (done) break;
        }
      } catch (e) {
        if (state.isConnected) disconnect("ESP32 USB cable was disconnected.");
      } finally {
        if (state.reader) { try { state.reader.releaseLock(); } catch (e) {} state.reader = null; }
      }
    }

    async function connect() {
      if (state.isConnected || state.isConnecting) return;
      if (location.protocol === "file:") {
        toast("Web Serial cannot run from file://. Open EdTechra Electronics Academy on http://localhost or HTTPS in Chrome or Edge.", "error", 7000);
        return;
      }
      if (!("serial" in navigator)) {
        toast("Web Serial API is not supported in this browser. Open in desktop Google Chrome or Microsoft Edge.", "error", 7000);
        return;
      }
      state.isConnecting = true;
      updateConnUI();
      let port = null;
      try {
        port = await navigator.serial.requestPort();
        if (port.readable || port.writable) {
          throw new Error("Port is already open. Close Arduino Serial Monitor or other tabs using this port.");
        }
        await port.open({ baudRate: 115200 });
        const enc = new TextEncoderStream();
        state.writeClosed = enc.readable.pipeTo(port.writable);
        state.writer = enc.writable.getWriter();
        state.port = port;
        state.isConnected = true;
        state.isConnecting = false;
        state.lastCmd = null;
        updateConnUI();
        toast("ESP32 connected at 115200 baud! Play keys A–K or click keys.", "success", 4500);
        readLoop();
        await sendSerial("STOP", true);
      } catch (err) {
        state.isConnecting = false;
        state.isConnected = false;
        if (port && (port.readable || port.writable)) { try { await port.close(); } catch (e) {} }
        state.port = null; state.writer = null; state.reader = null;
        updateConnUI();
        if (err && err.name === "NotFoundError") toast("No ESP32 port selected. Plug in via USB and try again.", "info", 4000);
        else if (err && (err.name === "NetworkError" || err.name === "InvalidStateError")) toast("Could not open ESP32 port. Make sure Arduino Serial Monitor is closed.", "error", 6500);
        else toast("Connection failed: " + ((err && err.message) || "Unable to connect."), "error", 6000);
      }
    }

    async function disconnect(reason = null) {
      if (!state.port && !state.isConnected) return;
      stopPlayback();
      releaseAll(false);
      const p = state.port;
      const was = state.isConnected;
      if (was && state.writer) { try { await state.writer.write("STOP\n"); } catch (e) {} }
      state.isConnected = false; state.isConnecting = false; state.lastCmd = null;
      if (state.reader) { try { await state.reader.cancel(); } catch (e) {} try { state.reader.releaseLock(); } catch (e) {} state.reader = null; }
      if (state.readClosed) { try { await state.readClosed.catch(() => {}); } catch (e) {} state.readClosed = null; }
      if (state.writer) { try { await state.writer.close(); } catch (e) {} try { state.writer.releaseLock(); } catch (e) {} state.writer = null; }
      if (state.writeClosed) { try { await state.writeClosed.catch(() => {}); } catch (e) {} state.writeClosed = null; }
      if (p) { try { await p.close(); } catch (e) {} }
      state.port = null;
      updateConnUI();
      if (reason) toast(reason, "error", 6000);
      else if (was) toast("ESP32 disconnected cleanly.", "info", 3500);
    }

    function renderPiano() {
      const notes = getNotes(state.octave);
      const keysEl = $("pKeys");
      keysEl.innerHTML = "";
      notes.filter(n => n.type === "white").forEach(n => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "white-key"; b.dataset.key = n.key;
        b.style.setProperty("--key-color", n.color); b.style.setProperty("--key-tint", n.tint);
        b.innerHTML = `<span class="key-shortcut">${n.key.toUpperCase()}</span><span class="key-note">${n.label}</span><span class="key-freq">${n.frequency} Hz</span>`;
        attachPointer(b, n.key);
        keysEl.appendChild(b);
      });
      notes.filter(n => n.type === "black").forEach(n => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "black-key"; b.dataset.key = n.key;
        b.style.left = n.leftPct + "%"; b.style.setProperty("--key-color", n.color);
        b.innerHTML = `<span class="key-shortcut">${n.key.toUpperCase()}</span><span class="key-note">${n.label}</span><span class="key-freq">${n.frequency} Hz</span>`;
        attachPointer(b, n.key);
        keysEl.appendChild(b);
      });
      $("pKbdGuide").innerHTML = `
        <div class="p-kbd-row" style="padding-left:14px">${notes.filter(n => n.type === "black").map(n => `<div class="p-kbd-cap sharp" data-gk="${n.key}"><span>${n.key.toUpperCase()}</span><small>${n.label}</small></div>`).join("")}</div>
        <div class="p-kbd-row">${notes.filter(n => n.type === "white").map(n => `<div class="p-kbd-cap" data-gk="${n.key}"><span>${n.key.toUpperCase()}</span><small>${n.label}</small></div>`).join("")}</div>
      `;
    }

    function setKeyLit(k, on) {
      const ke = $("pKeys").querySelector(`[data-key="${k}"]`);
      if (ke) ke.classList.toggle("active", on);
      const ge = $("pKbdGuide").querySelector(`[data-gk="${k}"]`);
      if (ge) ge.classList.toggle("lit", on);
    }

    function spawnFloat(k, color) {
      const ke = $("pKeys").querySelector(`[data-key="${k}"]`);
      if (!ke) return;
      const sr = $("pStage").getBoundingClientRect();
      const kr = ke.getBoundingClientRect();
      const el = document.createElement("span");
      el.className = "floating-note";
      el.textContent = ["♪", "♫", "♬", "♩"][Math.floor(Math.random() * 4)];
      el.style.color = color || "#22d3ee";
      el.style.left = (kr.left - sr.left + kr.width / 2) + "px";
      el.style.top = (kr.top - sr.top + 24) + "px";
      $("pStage").appendChild(el);
      setTimeout(() => el.remove(), 900);
    }

    function updateNoteUI(n) {
      if (n) {
        $("pNoteOrb").classList.add("active");
        $("pNoteName").textContent = n.label;
        $("pNoteKey").textContent = "Key " + n.key.toUpperCase();
        $("pFreqVal").textContent = n.frequency + " Hz";
        $("pNoteSub").textContent = state.isConnected
          ? `ESP32 Buzzer (GPIO 18): Playing ${n.label}`
          : state.previewAudio
            ? "Laptop Preview ONLY (ESP32 Disconnected)"
            : "Visual highlight only — ESP32 Disconnected";
        $("pEq").classList.add("playing");
      } else {
        $("pNoteOrb").classList.remove("active");
        $("pNoteName").textContent = "—";
        $("pNoteKey").textContent = state.pianoActive ? "Ready" : "Paused";
        $("pFreqVal").textContent = "0 Hz";
        $("pNoteSub").textContent = state.pianoActive ? "Press keys A–K or click any piano key" : "Click Start Piano to resume playing";
        $("pEq").classList.remove("playing");
      }
    }

    function finishRecNote() {
      if (!state.isRecording || !state.activeRec) return;
      const dur = Math.max(40, Math.round(performance.now() - state.activeRec.startedAt));
      state.recorded.push({ ...state.activeRec, duration: dur });
      state.activeRec = null;
      renderTimeline();
    }

    function playNote(n, fromPlayback = false) {
      state.currentNote = n;
      updateNoteUI(n);
      spawnFloat(n.key, n.color);
      sendSerial(String(n.frequency));
      startTone(n.frequency);
      if (!fromPlayback && state.isRecording) {
        finishRecNote();
        const now = performance.now();
        if (state.recStart === 0) state.recStart = now;
        state.activeRec = { key: n.key, noteLabel: n.label, frequency: n.frequency, startTime: Math.round(now - state.recStart), startedAt: now };
      }
    }

    function silence(force = false) {
      state.currentNote = null;
      updateNoteUI(null);
      stopTone();
      sendSerial("STOP", force);
      finishRecNote();
    }

    function pressKey(k) {
      if (!state.pianoActive) { state.pianoActive = true; updateModeBadge(); }
      if (state.isPlaying) stopPlayback();
      const norm = k.toLowerCase();
      const n = findNote(norm);
      if (!n || state.heldKeys.includes(norm)) return;
      state.heldKeys.push(norm);
      setKeyLit(norm, true);
      playNote(n, false);
    }

    function releaseKey(k) {
      const norm = k.toLowerCase();
      const idx = state.heldKeys.indexOf(norm);
      if (idx === -1) return;
      state.heldKeys.splice(idx, 1);
      setKeyLit(norm, false);
      if (state.heldKeys.length > 0) {
        const fb = findNote(state.heldKeys[state.heldKeys.length - 1]);
        if (fb) { playNote(fb, false); return; }
      }
      silence(false);
    }

    function releaseAll(force = true) {
      while (state.heldKeys.length) setKeyLit(state.heldKeys.pop(), false);
      BASE_NOTES.forEach(n => setKeyLit(n.key, false));
      silence(force);
    }

    function attachPointer(btn, k) {
      btn.addEventListener("pointerdown", e => { e.preventDefault(); pressKey(k); });
      btn.addEventListener("pointerup", e => { e.preventDefault(); releaseKey(k); });
      btn.addEventListener("pointerleave", () => { if (state.heldKeys.includes(k)) releaseKey(k); });
      btn.addEventListener("pointercancel", () => { releaseKey(k); });
    }

    function updateRecUI() {
      const has = state.recorded.length > 0;
      $("pRecStart").disabled = state.isRecording || state.isPlaying;
      $("pRecStop").disabled = !state.isRecording;
      $("pRecPlay").disabled = !has || state.isRecording;
      $("pRecClear").disabled = !has || state.isRecording || state.isPlaying;
      container.querySelectorAll(".p-sample-btn").forEach(b => {
        b.disabled = state.isRecording;
        b.classList.toggle("selected", b.dataset.sample === state.activeSample);
      });
      if (state.isRecording) {
        $("pRecStatus").className = "p-rec-status recording";
        $("pRecStatus").textContent = `● Recording (${state.recorded.length} notes)`;
        $("pRecPlay").textContent = "▶ PLAY MELODY";
      } else if (state.isPlaying) {
        $("pRecStatus").className = "p-rec-status playing";
        $("pRecStatus").textContent = `▶ Playing (${state.recorded.length} notes)`;
        $("pRecPlay").textContent = "■ STOP PLAYBACK";
      } else {
        $("pRecStatus").className = "p-rec-status";
        $("pRecStatus").textContent = has ? `${state.recorded.length} notes ready` : "Ready to record";
        $("pRecPlay").textContent = "▶ PLAY MELODY";
      }
    }

    function renderTimeline(activeIdx = -1) {
      if (!state.recorded.length) {
        $("pTimeline").innerHTML = '<span style="color:#9aa7d6;font-size:0.86rem">No notes recorded yet. Click START RECORDING and play a melody!</span>';
      } else {
        $("pTimeline").innerHTML = state.recorded.map((x, i) =>
          `<span class="p-chip ${i === activeIdx ? "playing-now" : ""}">${x.noteLabel} <span style="opacity:.75">${x.frequency} Hz</span></span>`
        ).join("");
      }
      updateRecUI();
    }

    function stopPlayback() {
      state.timers.forEach(clearTimeout);
      state.timers = [];
      if (state.isPlaying) {
        state.isPlaying = false;
        BASE_NOTES.forEach(n => setKeyLit(n.key, false));
        silence(true);
        renderTimeline(-1);
      }
    }

    function playMelody() {
      if (state.isPlaying) { stopPlayback(); return; }
      if (!state.recorded.length) return;
      releaseAll(true);
      state.isPlaying = true;
      updateRecUI();
      let maxEnd = 0;
      state.recorded.forEach((entry, idx) => {
        const t1 = setTimeout(() => {
          if (!state.isPlaying) return;
          BASE_NOTES.forEach(n => setKeyLit(n.key, false));
          setKeyLit(entry.key, true);
          renderTimeline(idx);
          const ci = BASE_NOTES.find(n => n.key === entry.key);
          playNote({ key: entry.key, label: entry.noteLabel, frequency: entry.frequency, color: ci ? ci.color : "#22d3ee" }, true);
        }, entry.startTime);
        const end = entry.startTime + entry.duration;
        if (end > maxEnd) maxEnd = end;
        const t2 = setTimeout(() => {
          if (!state.isPlaying) return;
          setKeyLit(entry.key, false);
          const next = state.recorded[idx + 1];
          if (!next || next.startTime > end + 10) silence(false);
        }, end);
        state.timers.push(t1, t2);
      });
      state.timers.push(setTimeout(() => {
        state.isPlaying = false; state.timers = [];
        BASE_NOTES.forEach(n => setKeyLit(n.key, false));
        silence(true); renderTimeline(-1);
      }, maxEnd + 80));
    }

    function updateModeBadge() {
      $("pModeBadge").className = state.pianoActive ? "p-mode-badge" : "p-mode-badge paused";
      $("pModeBadge").textContent = state.pianoActive ? "● Piano Active — Keyboard Ready" : "● Sound Stopped — Press Start Piano or any key";
    }

    // Event Wiring
    $("pHeaderConnBtn").onclick = () => state.isConnected ? disconnect() : connect();
    $("pConnBtn").onclick = connect;
    $("pDiscBtn").onclick = () => disconnect();
    $("pToastClose").onclick = () => $("pToast").classList.remove("visible");
    $("pStartBtn").onclick = () => { state.pianoActive = true; ensureAudio(); updateModeBadge(); updateNoteUI(state.currentNote); $("pStage").focus({ preventScroll: true }); };
    $("pStopBtn").onclick = () => { stopPlayback(); releaseAll(true); state.pianoActive = false; updateModeBadge(); updateNoteUI(null); };
    $("pPreviewBtn").onclick = () => {
      state.previewAudio = !state.previewAudio;
      if (!state.previewAudio) stopTone(); else ensureAudio();
      $("pPreviewBtn").classList.toggle("on", state.previewAudio);
      $("pPreviewBtn").setAttribute("aria-pressed", String(state.previewAudio));
      $("pPreviewBtn").textContent = state.previewAudio ? "🔊 Laptop Preview: ON" : "🔇 Laptop Preview: OFF";
    };

    container.querySelectorAll(".p-seg-btn[data-oct]").forEach(b => {
      b.onclick = () => {
        const o = Number(b.dataset.oct);
        if (o === state.octave) return;
        releaseAll(true);
        state.octave = o;
        container.querySelectorAll(".p-seg-btn[data-oct]").forEach(x => x.classList.toggle("active", Number(x.dataset.oct) === o));
        renderPiano();
      };
    });

    $("pRecStart").onclick = () => {
      stopPlayback(); releaseAll(true);
      state.pianoActive = true; updateModeBadge();
      state.recorded = []; state.recStart = 0; state.activeRec = null; state.activeSample = null; state.isRecording = true;
      renderTimeline(); toast("Recording started! Play notes now.", "info", 3000);
    };
    $("pRecStop").onclick = () => {
      if (!state.isRecording) return;
      finishRecNote(); state.isRecording = false; renderTimeline();
      toast(state.recorded.length ? `Saved ${state.recorded.length} notes!` : "Recording stopped (no notes played).", state.recorded.length ? "success" : "info", 3000);
    };
    $("pRecPlay").onclick = playMelody;
    $("pRecClear").onclick = () => { stopPlayback(); state.recorded = []; state.activeSample = null; renderTimeline(); };

    container.querySelectorAll(".p-sample-btn[data-sample]").forEach(b => {
      b.onclick = () => {
        const s = SAMPLE_MELODIES[b.dataset.sample];
        if (!s || state.isRecording) return;
        stopPlayback(); releaseAll(true);
        const notes = getNotes(state.octave);
        let cur = 0;
        state.recorded = s.steps.map(([k, dur, gap]) => {
          const n = notes.find(x => x.key === k);
          const item = { key: n.key, noteLabel: n.label, frequency: n.frequency, startTime: cur, duration: dur };
          cur += dur + gap;
          return item;
        });
        state.activeSample = b.dataset.sample;
        renderTimeline(-1);
        toast("Playing sample: " + s.title, "success", 3000);
        playMelody();
      };
    });

    $("pSketchBtn").onclick = () => { $("pModalCode").textContent = sketchCode; $("pModal").classList.add("open"); };
    $("pModalClose").onclick = () => $("pModal").classList.remove("open");
    $("pModal").onclick = e => { if (e.target === $("pModal")) $("pModal").classList.remove("open"); };
    $("pModalCopy").onclick = () => navigator.clipboard?.writeText(sketchCode).then(() => toast("Arduino sketch copied!", "success", 2500));
    $("pModalDl").onclick = () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([sketchCode], { type: "text/plain" }));
      a.download = "edtechra_mini_piano.ino"; a.click();
    };

    const onKeyDown = e => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = e.target && e.target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if ($("pModal").classList.contains("open")) { if (e.key === "Escape") $("pModal").classList.remove("open"); return; }
      if (findNote(e.key)) { e.preventDefault(); pressKey(e.key); }
    };
    const onKeyUp = e => {
      const tag = e.target && e.target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (findNote(e.key)) { e.preventDefault(); releaseKey(e.key); }
    };
    const onBlur = () => { if (state.heldKeys.length || state.currentNote) releaseAll(true); };
    const onSerialDisconnect = e => { if (state.port && e.target === state.port) disconnect("ESP32 USB cable was unplugged."); };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onBlur);
    if ("serial" in navigator) navigator.serial.addEventListener("disconnect", onSerialDisconnect);

    activeCleanup = () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
      if ("serial" in navigator) navigator.serial.removeEventListener("disconnect", onSerialDisconnect);
      stopPlayback();
      disconnect();
    };

    checkCompat();
    renderPiano();
    updateConnUI();
    updateModeBadge();
    updateNoteUI(null);
    updateRecUI();
  };
})();
