(function () {
  "use strict";

  const STORAGE_KEY = "arasaka_deutsch_state_v1";
  const IS_SERVER = location.protocol.startsWith("http");

  const defaultState = {
    activeTab: "learn",
    activeChapterId: "ch1",
    activeSubtopic: "theory",
    completedTasks: {},
    skippedChapters: {},
    showReadingTranslations: true,
    langMode: "both", // both | ru | uk
    phoneticMode: "both", // both | ru | ipa
    sfxEnabled: true,
    ttsRate: 0.88,
    theme: "calm", // "classic" (Шаблон 1) | "calm" (Шаблон 2)
    showSplashOnStart: true,
    seenChapterIds: null, // список глав, которые пользователь уже видел (для бейджей NEW)
    wordMastery: {}, // { [key]: 0..3 } — прогресс запоминания слов для Wort-Karten (3 = выучено)
    dictionary: JSON.parse(JSON.stringify(window.STARTER_DICTIONARY || [])),
    aiConfig: {
      provider: "ollama",
      model: "qwen3-vl:4b",
      apiKey: ""
    }
  };

  let state = loadLocalState();
  let audioCtx = null;

  // Текущее состояние сессии разбора ДЗ (вкладка 3)
  let hwSession = {
    imageDataUrl: null,
    sampleId: null,
    sampleHintStep: 0,
    analyzed: false,
    revealed: false,
    messages: [] // { role: 'user'|'assistant', content: string }
  };

  // ==================== УТИЛИТЫ И ЗВУК ====================
  function loadLocalState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredCloneSafe(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredCloneSafe(defaultState),
        ...parsed,
        aiConfig: { ...defaultState.aiConfig, ...(parsed.aiConfig || {}) },
        dictionary: Array.isArray(parsed.dictionary) && parsed.dictionary.length
          ? parsed.dictionary
          : structuredCloneSafe(defaultState.dictionary)
      };
    } catch {
      return structuredCloneSafe(defaultState);
    }
  }

  function structuredCloneSafe(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
    if (IS_SERVER) {
      fetch("/api/state", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state)
      }).catch(() => {});
    }
  }

  async function hydrateFromServer() {
    if (!IS_SERVER) return;
    try {
      const res = await fetch("/api/state");
      if (!res.ok) return;
      const serverState = await res.json();
      if (serverState && typeof serverState === "object" && Object.keys(serverState).length > 0) {
        const localHasProgress =
          Object.keys(state.completedTasks || {}).length > 0 ||
          (state.dictionary || []).length > (defaultState.dictionary || []).length;
        if (!localHasProgress) {
          state = {
            ...structuredCloneSafe(defaultState),
            ...serverState,
            aiConfig: { ...defaultState.aiConfig, ...(serverState.aiConfig || {}) }
          };
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
          renderAll();
        }
      }
    } catch {}
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatSimpleMarkdown(text) {
    let html = escapeHtml(text);
    html = html.replace(/^###\s+(.+)$/gm, "<h4 style='margin:10px 0 6px;color:#e4a847'>$1</h4>");
    html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/`([^`]+)`/g, "<code class='inline-code'>$1</code>");
    html = html.replace(/\n/g, "<br>");
    return html;
  }

  function playSfx(kind) {
    if (!state.sfxEnabled) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      const now = audioCtx.currentTime;

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (kind === "word") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(540, now);
        osc.frequency.exponentialRampToValueAtTime(920, now + 0.14);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now);
        osc.stop(now + 0.19);
      } else if (kind === "ok") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.08);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (kind === "bad") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(210, now);
        osc.frequency.linearRampToValueAtTime(140, now + 0.16);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now);
        osc.stop(now + 0.19);
      } else if (kind === "reveal") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.setValueAtTime(554, now + 0.07);
        osc.frequency.setValueAtTime(659, now + 0.14);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
        osc.start(now);
        osc.stop(now + 0.33);
      }
    } catch {}
  }

  function speakGerman(text) {
    if (!("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const clean = (text || "").replace(/\[.*?\]/g, "").trim();
      if (!clean) return;
      const utter = new SpeechSynthesisUtterance(clean);
      utter.lang = "de-DE";
      utter.rate = Number(state.ttsRate) || 0.88;
      const voices = window.speechSynthesis.getVoices();
      const deVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("de"));
      if (deVoice) utter.voice = deVoice;
      window.speechSynthesis.speak(utter);
    } catch {}
  }

  function showToast(title, body, variant = "gold") {
    const container = document.getElementById("toast-container");
    const el = document.createElement("div");
    el.className = `toast-item ${variant === "crimson" ? "crimson" : ""}`;
    el.innerHTML = `<div class="toast-title">${escapeHtml(title)}</div><div>${escapeHtml(body)}</div>`;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, 3200);
  }

  // ==================== СЛОВАРЬ И АНИМАЦИЯ ПОЛЁТА ====================
  function formatTranscription(entry) {
    if (state.phoneticMode === "ipa") return entry.ipa || "[...]";
    if (state.phoneticMode === "ru") return entry.ruPhonetic || entry.ipa || "[...]";
    const ipa = entry.ipa || "";
    const ru = entry.ruPhonetic || "";
    if (ipa && ru && ipa !== ru) {
      const cleanIpa = ipa.replace(/^\[|\]$/g, "");
      const cleanRu = ru.replace(/^\[|\]$/g, "");
      return `[${cleanRu} · ${cleanIpa}]`;
    }
    return ru || ipa || "[...]";
  }

  function formatTranslation(entry) {
    const ru = entry.ru || "";
    const uk = entry.uk || "";
    if (state.langMode === "ru") return ru || uk;
    if (state.langMode === "uk") return uk || ru;
    if (ru && uk && ru.toLowerCase() !== uk.toLowerCase()) return `${ru} / ${uk}`;
    return ru || uk;
  }

  function isWordInDict(rawToken) {
    const info = window.lookupWordInfo(rawToken);
    if (!info) return false;
    return state.dictionary.some(
      (d) => d.key === info.key || d.word.toLowerCase() === info.word.toLowerCase()
    );
  }

  function flyToDictionary(sourceEl, labelText) {
    const targetEl = document.getElementById("dict-tab-btn");
    const flyLayer = document.getElementById("fly-layer");
    if (!sourceEl || !targetEl || !flyLayer) return;

    const sRect = sourceEl.getBoundingClientRect();
    const tRect = targetEl.getBoundingClientRect();

    const startX = sRect.left + sRect.width / 2;
    const startY = sRect.top + sRect.height / 2;
    const endX = tRect.left + tRect.width / 2;
    const endY = tRect.top + tRect.height / 2;

    const shard = document.createElement("div");
    shard.className = "flying-word-shard";
    shard.textContent = labelText;
    shard.style.left = `${startX}px`;
    shard.style.top = `${startY}px`;
    shard.style.transform = "translate(-50%, -50%) scale(1)";
    flyLayer.appendChild(shard);

    const duration = 560;
    const startTime = performance.now();

    function step(now) {
      const t = Math.min(1, (now - startTime) / duration);
      // Плавная кубическая кривая + подъём по дуге
      const ease = 1 - Math.pow(1 - t, 3);
      const arc = Math.sin(t * Math.PI) * -55;
      const x = startX + (endX - startX) * ease;
      const y = startY + (endY - startY) * ease + arc;
      const scale = 1 - 0.35 * ease;
      const opacity = t > 0.85 ? 1 - (t - 0.85) / 0.15 : 1;

      shard.style.left = `${x}px`;
      shard.style.top = `${y}px`;
      shard.style.transform = `translate(-50%, -50%) scale(${scale})`;
      shard.style.opacity = String(opacity);

      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        shard.remove();
        targetEl.classList.remove("pulse-hit");
        void targetEl.offsetWidth;
        targetEl.classList.add("pulse-hit");
      }
    }
    requestAnimationFrame(step);
  }

  function addWordWithAnimation(rawWord, sourceEl, speak = true) {
    const info = window.lookupWordInfo(rawWord);
    if (!info) return;

    if (speak) speakGerman(info.word);
    flyToDictionary(sourceEl, info.word);
    playSfx("word");

    const exists = state.dictionary.find(
      (d) => d.key === info.key || d.word.toLowerCase() === info.word.toLowerCase()
    );

    if (!exists) {
      state.dictionary.unshift({
        id: "w_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        key: info.key,
        word: info.word,
        ipa: info.ipa,
        ruPhonetic: info.ruPhonetic,
        ru: info.ru,
        uk: info.uk,
        pos: info.pos || "слово",
        mastered: false
      });
      saveState();
      updateDictBadge();
      if (state.activeTab === "dict") renderDictionary();
      if (state.activeTab === "learn") markSavedTokens();
    }

    const line = `${info.word} - ${formatTranscription(info)} - ${formatTranslation(info)}`;
    showToast(exists ? "УЖЕ В СЛОВАРЕ // ОЗВУЧЕНО" : "ДОБАВЛЕНО В СЛОВАРЬ", line, exists ? "gold" : "crimson");
  }

  function markSavedTokens() {
    document.querySelectorAll("[data-add-word]").forEach((el) => {
      const w = el.getAttribute("data-add-word");
      if (isWordInDict(w)) {
        el.classList.add("in-dict", "saved");
      }
    });
  }

  function updateDictBadge() {
    document.getElementById("dict-count-badge").textContent = String(state.dictionary.length);
  }

  // ==================== ПРОГРЕСС И ГЛАВЫ ====================
  function getChapterTasks(ch) {
    return [
      ...(ch.reading?.tasks || []),
      ...(ch.writing?.tasks || []),
      ...(ch.grammar?.tasks || [])
    ];
  }

  function getSubtopicProgress(ch, subName) {
    const tasks = ch[subName]?.tasks || [];
    if (!tasks.length) return { done: 0, total: 0, complete: false };
    const done = tasks.filter((t) => !!state.completedTasks[t.id]).length;
    return { done, total: tasks.length, complete: done === tasks.length };
  }

  function getChapterProgress(ch) {
    const all = getChapterTasks(ch);
    const total = all.length;
    const done = all.filter((t) => !!state.completedTasks[t.id]).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    return { done, total, pct };
  }

  function updateGlobalProgress() {
    let totalTasks = 0;
    let effectiveDone = 0;
    window.CHAPTERS_DATA.forEach((ch) => {
      const prog = getChapterProgress(ch);
      totalTasks += prog.total;
      if (state.skippedChapters[ch.id]) {
        effectiveDone += prog.total;
      } else {
        effectiveDone += prog.done;
      }
    });
    const pct = totalTasks ? Math.round((effectiveDone / totalTasks) * 100) : 0;
    document.getElementById("global-progress-pct").textContent = `${pct}%`;
    document.getElementById("global-progress-fill").style.width = `${pct}%`;
  }

  function initSeenChaptersNotice() {
    const currentIds = window.CHAPTERS_DATA.map((c) => c.id);
    if (!Array.isArray(state.seenChapterIds)) {
      state.seenChapterIds = currentIds;
      saveState();
      return;
    }
    const newChapters = window.CHAPTERS_DATA.filter((c) => !state.seenChapterIds.includes(c.id));
    if (newChapters.length > 0) {
      showNewChaptersBanner(newChapters);
    }
  }

  function showNewChaptersBanner(newChapters) {
    const banner = document.getElementById("update-banner");
    const badge = document.getElementById("update-banner-badge");
    const title = document.getElementById("update-banner-title");
    const sub = document.getElementById("update-banner-sub");
    const primary = document.getElementById("update-banner-primary");
    const dismiss = document.getElementById("update-banner-dismiss");
    if (!banner) return;

    badge.textContent = `NEW · ${newChapters.length}`;
    title.textContent = `Добавлены новые главы (${newChapters.length})!`;
    sub.textContent = newChapters.map((c) => `Глава ${c.num}: ${c.title}`).join(" · ");
    primary.textContent = "Открыть новую главу";
    primary.disabled = false;
    primary.onclick = () => {
      switchTab("learn");
      state.activeChapterId = newChapters[0].id;
      state.activeSubtopic = "theory";
      if (!state.seenChapterIds.includes(newChapters[0].id)) {
        state.seenChapterIds.push(newChapters[0].id);
      }
      saveState();
      renderLearnTab();
      banner.classList.add("hidden");
    };
    dismiss.onclick = () => banner.classList.add("hidden");
    banner.classList.remove("hidden");
  }

  function showRemoteUpdateBanner(info) {
    const banner = document.getElementById("update-banner");
    const badge = document.getElementById("update-banner-badge");
    const title = document.getElementById("update-banner-title");
    const sub = document.getElementById("update-banner-sub");
    const primary = document.getElementById("update-banner-primary");
    const dismiss = document.getElementById("update-banner-dismiss");
    if (!banner) return;

    const newList = Array.isArray(info.newChapters) ? info.newChapters : [];
    const newChText = newList.length
      ? `Новые главы: ${newList.map((c) => `${c.num} (${c.title})`).join(", ")}. `
      : "";
    badge.textContent = `v${info.remoteVersion}`;
    title.textContent = `Доступно обновление курса (${info.currentVersion} → ${info.remoteVersion})`;
    sub.textContent = `${newChText}${info.changelog || ""}`.trim();
    primary.textContent = "Обновить сейчас";
    primary.disabled = false;
    primary.onclick = async () => {
      primary.disabled = true;
      primary.textContent = "Скачиваю обновление...";
      await applyOnlineUpdate();
    };
    dismiss.onclick = () => banner.classList.add("hidden");
    banner.classList.remove("hidden");
  }

  async function loadUpdateConfig() {
    const statusEl = document.getElementById("update-status-msg");
    const verPill = document.getElementById("settings-version-pill");
    const urlInp = document.getElementById("update-url-input");
    if (!IS_SERVER) {
      if (verPill) verPill.textContent = `${window.CHAPTERS_DATA.length} глав`;
      if (statusEl) statusEl.textContent = "Для автообновления запускай через Start-ArasakaDeutsch.bat";
      return;
    }
    try {
      const res = await fetch("/api/update-config");
      if (!res.ok) return;
      const data = await res.json();
      if (verPill) verPill.textContent = `v${data.currentVersion || "1.5.0"} · ${window.CHAPTERS_DATA.length} глав`;
      if (urlInp && !urlInp.value) urlInp.value = data.manifestUrl || "";
    } catch {}
  }

  async function checkForUpdates(silent = true) {
    const statusEl = document.getElementById("update-status-msg");
    if (!IS_SERVER) {
      if (!silent) showToast("НУЖЕН ЛАУНЧЕР", "Открой приложение через Start-ArasakaDeutsch.bat для автообновления.", "crimson");
      return;
    }
    if (!silent && statusEl) statusEl.textContent = "Проверяю обновления...";
    try {
      const res = await fetch("/api/check-update");
      const data = await res.json();
      if (!data.configured) {
        if (!silent && statusEl) statusEl.textContent = "Ссылка на manifest.json пока не указана.";
        return;
      }
      if (data.error) {
        if (!silent && statusEl) statusEl.textContent = `Ошибка проверки: ${data.error}`;
        return;
      }
      if (data.hasUpdate) {
        if (statusEl) statusEl.textContent = `Найдена новая версия v${data.remoteVersion}!`;
        showRemoteUpdateBanner(data);
        playSfx("word");
      } else {
        if (!silent && statusEl) statusEl.textContent = `Установлена актуальная версия v${data.currentVersion}.`;
        if (!silent) showToast("ОБНОВЛЕНИЙ НЕТ", `У тебя последняя версия v${data.currentVersion}.`);
      }
    } catch (err) {
      if (!silent && statusEl) statusEl.textContent = `Ошибка: ${err.message}`;
    }
  }

  async function applyOnlineUpdate() {
    const statusEl = document.getElementById("update-status-msg");
    try {
      const res = await fetch("/api/apply-update", { method: "POST" });
      const data = await res.json();
      if (!res.ok || data.error) throw new Error(data.error || "Ошибка обновления");
      playSfx("reveal");
      showToast("ОБНОВЛЕНИЕ УСТАНОВЛЕНО", `Версия v${data.newVersion} загружена. Перезагружаю интерфейс...`);
      setTimeout(() => location.reload(), 900);
    } catch (err) {
      if (statusEl) statusEl.textContent = `Не удалось обновить: ${err.message}`;
      showToast("ОШИБКА ОБНОВЛЕНИЯ", err.message, "crimson");
      const primary = document.getElementById("update-banner-primary");
      if (primary) {
        primary.disabled = false;
        primary.textContent = "Повторить";
      }
    }
  }

  async function installZipUpdate(file) {
    const statusEl = document.getElementById("update-status-msg");
    if (!IS_SERVER) {
      showToast("НУЖЕН ЛАУНЧЕР", "Для установки из ZIP запусти приложение через ярлык или Start-ArasakaDeutsch.bat.", "crimson");
      return;
    }
    if (statusEl) statusEl.textContent = "Распаковываю обновление...";
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const res = await fetch("/api/install-zip", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ base64Zip: reader.result })
        });
        const data = await res.json();
        if (!res.ok || data.error) throw new Error(data.error || "Ошибка распаковки");
        playSfx("reveal");
        showToast("ОБНОВЛЕНО ИЗ ZIP", `Обновлено файлов: ${data.filesUpdated}. Перезагружаю...`);
        setTimeout(() => location.reload(), 900);
      } catch (err) {
        if (statusEl) statusEl.textContent = `Ошибка ZIP: ${err.message}`;
        showToast("ОШИБКА ZIP", err.message, "crimson");
      }
    };
    reader.readAsDataURL(file);
  }

  function renderChapterSidebar() {
    const pill = document.getElementById("chapter-count-pill");
    if (pill) pill.textContent = `${window.CHAPTERS_DATA.length} ГЛАВ`;
    const listEl = document.getElementById("chapter-list");
    listEl.innerHTML = "";
    const seen = Array.isArray(state.seenChapterIds) ? state.seenChapterIds : [];

    window.CHAPTERS_DATA.forEach((ch) => {
      const prog = getChapterProgress(ch);
      const isSkipped = !!state.skippedChapters[ch.id];
      const isActive = ch.id === state.activeChapterId;
      const isNew = seen.length > 0 && !seen.includes(ch.id);

      let statusHtml = `<span class="ch-status-tag todo">${prog.done}/${prog.total}</span>`;
      if (isSkipped) {
        statusHtml = `<span class="ch-status-tag skip">SKIPPED</span>`;
      } else if (prog.pct === 100) {
        statusHtml = `<span class="ch-status-tag done">100% ✓</span>`;
      }
      const newBadgeHtml = isNew ? `<span class="ch-new-badge">NEW</span>` : "";

      const btn = document.createElement("button");
      btn.className = `chapter-item ${isActive ? "active" : ""} ${isSkipped ? "skipped" : ""}`;
      btn.innerHTML = `
        <div class="ch-item-top">
          <span>KAPITEL ${ch.num} · ${ch.level}</span>
          <span>${newBadgeHtml}${statusHtml}</span>
        </div>
        <div class="ch-item-title">${escapeHtml(ch.title)}</div>
        <div class="ch-item-bar">
          <div class="ch-item-fill" style="width:${isSkipped ? 100 : prog.pct}%"></div>
        </div>
      `;
      btn.addEventListener("click", () => {
        state.activeChapterId = ch.id;
        state.activeSubtopic = "theory";
        if (Array.isArray(state.seenChapterIds) && !state.seenChapterIds.includes(ch.id)) {
          state.seenChapterIds.push(ch.id);
        }
        saveState();
        renderLearnTab();
        const sc = document.getElementById("subtopic-content");
        if (sc) sc.scrollTop = 0;
      });
      listEl.appendChild(btn);
    });
  }

  function renderLearnTab() {
    renderChapterSidebar();
    updateGlobalProgress();

    const ch = window.CHAPTERS_DATA.find((c) => c.id === state.activeChapterId) || window.CHAPTERS_DATA[0];
    const prog = getChapterProgress(ch);
    const isSkipped = !!state.skippedChapters[ch.id];

    document.getElementById("ch-meta-kicker").textContent = `KAPITEL ${ch.num} // ${ch.deTitle} // ${ch.level}`;
    document.getElementById("ch-hero-title").textContent = ch.title;
    document.getElementById("ch-hero-sub").textContent = ch.subtitle;
    document.getElementById("ch-source-note").textContent = ch.sourceNote;

    document.getElementById("ch-progress-num").textContent = isSkipped ? "ПРОПУЩЕНО" : `${prog.pct}% (${prog.done}/${prog.total})`;
    document.getElementById("ch-progress-fill").style.width = `${isSkipped ? 100 : prog.pct}%`;

    const skipBtn = document.getElementById("skip-chapter-btn");
    if (isSkipped) {
      skipBtn.textContent = "Вернуть главу в обучение";
      skipBtn.classList.add("is-skipped");
    } else {
      skipBtn.textContent = "Пропустить главу (Skip)";
      skipBtn.classList.remove("is-skipped");
    }

    // Статусы 3 подтем
    ["reading", "writing", "grammar"].forEach((sub) => {
      const dot = document.getElementById(`sub-check-${sub}`);
      const subProg = getSubtopicProgress(ch, sub);
      dot.classList.toggle("done", subProg.complete);
    });

    document.querySelectorAll(".subtopic-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-subtopic") === state.activeSubtopic);
    });

    const container = document.getElementById("subtopic-content");
    if (state.activeSubtopic === "theory") {
      renderTheory(container, ch);
    } else if (state.activeSubtopic === "reading") {
      renderReading(container, ch);
    } else if (state.activeSubtopic === "writing") {
      renderWriting(container, ch);
    } else {
      renderGrammar(container, ch);
    }
    markSavedTokens();
  }

  function renderTheory(container, ch) {
    let blocksHtml = "";
    ch.theory.blocks.forEach((b) => {
      if (b.type === "table") {
        const th = b.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("");
        const trs = b.rows
          .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
          .join("");
        blocksHtml += `
          <div class="theory-block">
            <h4>${escapeHtml(b.title)}</h4>
            <table class="arasaka-table">
              <thead><tr>${th}</tr></thead>
              <tbody>${trs}</tbody>
            </table>
          </div>`;
      } else if (b.type === "tip") {
        blocksHtml += `
          <div class="theory-block">
            <h4>${escapeHtml(b.title)}</h4>
            <div class="tip-callout">${escapeHtml(b.text)}</div>
          </div>`;
      }
    });

    const quickChips = (ch.quickWords || [])
      .map((w) => {
        const saved = isWordInDict(w) ? "saved" : "";
        return `<button class="de-word-btn ${saved}" data-add-word="${escapeHtml(w)}">
          <span>${escapeHtml(w)}</span><span class="plus-mark">+</span>
        </button>`;
      })
      .join("");

    container.innerHTML = `
      <div class="marble-sheet">
        <div class="marble-header">
          <div>
            <div class="marble-kicker">ЭТАП 00 // ТЕОРИЯ ПЕРЕД ПРАКТИКОЙ</div>
            <h3 class="marble-title">${escapeHtml(ch.title)} — простыми словами</h3>
          </div>
          <button class="btn-crimson" id="go-to-reading-btn">Перейти к Чтению (01) →</button>
        </div>
        <p class="marble-intro">${escapeHtml(ch.theory.intro)}</p>
        ${blocksHtml}
        <div class="theory-block" style="margin-bottom:0">
          <h4>Слова из этой главы (нажми, чтобы озвучить и добавить в Словарь):</h4>
          <div class="word-chip-strip">${quickChips}</div>
        </div>
      </div>
    `;

    container.querySelectorAll("[data-add-word]").forEach((btn) => {
      btn.addEventListener("click", () => addWordWithAnimation(btn.getAttribute("data-add-word"), btn, true));
    });
    document.getElementById("go-to-reading-btn").addEventListener("click", () => {
      state.activeSubtopic = "reading";
      saveState();
      renderLearnTab();
    });
  }

  function tokenizeGermanLine(line) {
    return line
      .split(/(\s+)/)
      .map((part) => {
        if (/^\s+$/.test(part)) return " ";
        const clean = part.replace(/[.,!?;:„“"()]/g, "");
        if (!clean || /^[0-9]+$/.test(clean) || part.endsWith(":")) {
          return `<span>${escapeHtml(part)}</span>`;
        }
        return `<span class="token-word" data-add-word="${escapeHtml(clean)}" title="Нажми, чтобы добавить в словарь и прослушать">${escapeHtml(part)}</span>`;
      })
      .join("");
  }

  function renderReading(container, ch) {
    const r = ch.reading;
    const linesHtml = r.lines
      .map((item, idx) => {
        const transDisplay = state.showReadingTranslations ? "" : "hidden";
        return `
          <div class="reading-line-card">
            <div class="reading-de-row">
              <div class="reading-tokens">${tokenizeGermanLine(item.de)}</div>
              <button class="speak-btn" data-speak="${escapeHtml(item.de)}" title="Прослушать строку">🔊 Слушать</button>
            </div>
            <div class="reading-ru ${transDisplay}">${escapeHtml(item.ru)}</div>
          </div>`;
      })
      .join("");

    container.innerHTML = `
      <div class="marble-sheet">
        <div class="marble-header">
          <div>
            <div class="marble-kicker">ПОДТЕМА 01 // ${escapeHtml(r.sourceTag)}</div>
            <h3 class="marble-title">${escapeHtml(r.title)}</h3>
          </div>
          <button id="toggle-ru-btn" class="btn-gold-sm">${state.showReadingTranslations ? "Скрыть перевод" : "Показать перевод"}</button>
        </div>
        <p class="marble-intro" style="margin-bottom:12px">${escapeHtml(r.hint)}</p>
        <div class="reading-lines">${linesHtml}</div>
      </div>
      <div id="reading-tasks-host" class="tasks-stack"></div>
    `;

    container.querySelectorAll("[data-add-word]").forEach((el) => {
      el.addEventListener("click", () => addWordWithAnimation(el.getAttribute("data-add-word"), el, true));
    });
    container.querySelectorAll("[data-speak]").forEach((el) => {
      el.addEventListener("click", () => speakGerman(el.getAttribute("data-speak")));
    });
    document.getElementById("toggle-ru-btn").addEventListener("click", () => {
      state.showReadingTranslations = !state.showReadingTranslations;
      saveState();
      renderLearnTab();
    });

    renderChoiceTasks(document.getElementById("reading-tasks-host"), r.tasks);
  }

  function renderWriting(container, ch) {
    const w = ch.writing;
    container.innerHTML = `
      <div class="marble-sheet">
        <div class="marble-header">
          <div>
            <div class="marble-kicker">ПОДТЕМА 02 // ${escapeHtml(w.sourceTag)}</div>
            <h3 class="marble-title">${escapeHtml(w.title)}</h3>
          </div>
          <span class="source-tag" style="margin-top:0;color:#111;border-color:#9e151f">РАБОЧИЙ ЛИСТ</span>
        </div>
        <p class="marble-intro" style="margin-bottom:0">Заполни пропуски. Под полем есть быстрые кнопки для немецких букв <strong>ä, ö, ü, ß</strong>. Если сомневаешься — жми «Подсказка».</p>
      </div>
      <div id="writing-tasks-host" class="tasks-stack"></div>
    `;

    const host = document.getElementById("writing-tasks-host");
    const umlauts = ["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"];

    w.tasks.forEach((task, idx) => {
      const solved = !!state.completedTasks[task.id];
      const card = document.createElement("div");
      card.className = `task-card ${solved ? "is-solved" : ""}`;

      const umlautBtns = umlauts
        .map((u) => `<button type="button" class="umlaut-key" data-char="${u}">${u}</button>`)
        .join("");

      card.innerHTML = `
        <div class="task-q">${idx + 1}. ${escapeHtml(task.prompt)}</div>
        <div class="task-template">${escapeHtml(task.template)}</div>
        <div class="write-row">
          <input type="text" class="write-input" placeholder="${escapeHtml(task.placeholder)}" value="${solved ? escapeHtml(task.accepted[0]) : ""}" />
          <button type="button" class="btn-crimson check-write-btn">Проверить</button>
          <button type="button" class="btn-gold-sm hint-write-btn">Подсказка</button>
        </div>
        <div class="umlaut-bar">${umlautBtns}</div>
        <div class="task-feedback ${solved ? "ok" : "hidden"}">${solved ? "✓ Выполнено: " + escapeHtml(task.explain) : ""}</div>
      `;

      const input = card.querySelector(".write-input");
      const fb = card.querySelector(".task-feedback");

      card.querySelectorAll(".umlaut-key").forEach((kBtn) => {
        kBtn.addEventListener("click", () => {
          const chChar = kBtn.getAttribute("data-char");
          const start = input.selectionStart ?? input.value.length;
          const end = input.selectionEnd ?? input.value.length;
          input.value = input.value.slice(0, start) + chChar + input.value.slice(end);
          input.focus();
          input.setSelectionRange(start + chChar.length, start + chChar.length);
        });
      });

      card.querySelector(".hint-write-btn").addEventListener("click", () => {
        fb.className = "task-feedback hint";
        fb.textContent = "💡 Подсказка: " + task.hint;
      });

      const verify = () => {
        const val = input.value.trim();
        if (!val) return;
        const exactOk = task.accepted.some((ans) =>
          task.caseSensitive ? ans === val : ans.toLowerCase() === val.toLowerCase()
        );
        if (exactOk) {
          state.completedTasks[task.id] = true;
          saveState();
          playSfx("ok");
          card.classList.add("is-solved");
          fb.className = "task-feedback ok";
          fb.textContent = "✓ Верно! " + task.explain;
          renderChapterSidebar();
          updateGlobalProgress();
          document.getElementById("ch-progress-num").textContent = `${getChapterProgress(ch).pct}% (${getChapterProgress(ch).done}/${getChapterProgress(ch).total})`;
          document.getElementById("ch-progress-fill").style.width = `${getChapterProgress(ch).pct}%`;
          document.getElementById("sub-check-writing").classList.toggle("done", getSubtopicProgress(ch, "writing").complete);
        } else {
          // Проверка: а вдруг буквы правильные, но ошибся регистр?
          const caseMismatch = task.caseSensitive && task.accepted.some((ans) => ans.toLowerCase() === val.toLowerCase());
          playSfx("bad");
          fb.className = "task-feedback bad";
          if (caseMismatch) {
            fb.textContent = "⚠ Почти правильно! Буквы верные, но обрати внимание на ЗАГЛАВНУЮ / строчную букву (в немецком это важно!).";
          } else {
            fb.textContent = "✕ Пока не так. Нажми «Подсказка» или проверь теорию.";
          }
        }
      };

      card.querySelector(".check-write-btn").addEventListener("click", verify);
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") verify();
      });

      host.appendChild(card);
    });
  }

  function renderGrammar(container, ch) {
    const g = ch.grammar;
    container.innerHTML = `
      <div class="marble-sheet">
        <div class="marble-header">
          <div>
            <div class="marble-kicker">ПОДТЕМА 03 // ${escapeHtml(g.sourceTag)}</div>
            <h3 class="marble-title">${escapeHtml(g.title)}</h3>
          </div>
        </div>
        <p class="marble-intro" style="margin-bottom:0">Закрепи правила главы: выбирай правильный вариант и читай объяснение — почему именно так.</p>
      </div>
      <div id="grammar-tasks-host" class="tasks-stack"></div>
    `;
    renderChoiceTasks(document.getElementById("grammar-tasks-host"), g.tasks);
  }

  function renderChoiceTasks(host, tasks) {
    const ch = window.CHAPTERS_DATA.find((c) => c.id === state.activeChapterId);
    tasks.forEach((task, idx) => {
      const solved = !!state.completedTasks[task.id];
      const card = document.createElement("div");
      card.className = `task-card ${solved ? "is-solved" : ""}`;

      const optsHtml = task.options
        .map((opt, optIdx) => {
          const cls = solved && optIdx === task.answer ? "correct" : "";
          return `<button type="button" class="opt-btn ${cls}" data-idx="${optIdx}">${escapeHtml(opt)}</button>`;
        })
        .join("");

      card.innerHTML = `
        <div class="task-q">${idx + 1}. ${escapeHtml(task.question)}</div>
        <div class="options-grid">${optsHtml}</div>
        <div class="task-feedback ${solved ? "ok" : "hidden"}">${solved ? "✓ Верно! " + escapeHtml(task.explain) : ""}</div>
      `;

      const fb = card.querySelector(".task-feedback");
      card.querySelectorAll(".opt-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const chosen = Number(btn.getAttribute("data-idx"));
          card.querySelectorAll(".opt-btn").forEach((b) => b.classList.remove("wrong"));

          if (chosen === task.answer) {
            btn.classList.add("correct");
            state.completedTasks[task.id] = true;
            saveState();
            playSfx("ok");
            card.classList.add("is-solved");
            fb.className = "task-feedback ok";
            fb.textContent = "✓ Верно! " + task.explain;
            if (ch) {
              renderChapterSidebar();
              updateGlobalProgress();
              const prog = getChapterProgress(ch);
              document.getElementById("ch-progress-num").textContent = `${prog.pct}% (${prog.done}/${prog.total})`;
              document.getElementById("ch-progress-fill").style.width = `${prog.pct}%`;
              ["reading", "writing", "grammar"].forEach((s) => {
                document.getElementById(`sub-check-${s}`).classList.toggle("done", getSubtopicProgress(ch, s).complete);
              });
            }
          } else {
            btn.classList.add("wrong");
            playSfx("bad");
            fb.className = "task-feedback bad";
            fb.textContent = "✕ Не совсем так — подумай и попробуй другой вариант!";
          }
        });
      });

      host.appendChild(card);
    });
  }

  // ==================== ВКЛАДКА 2: СЛОВАРЬ ====================
  function renderDictionary() {
    updateDictBadge();
    renderQuickWordBank();

    document.querySelectorAll(".seg-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-phonetic") === state.phoneticMode);
    });

    const q = (document.getElementById("dict-search-input").value || "").trim().toLowerCase();
    const listEl = document.getElementById("dict-list");
    listEl.innerHTML = "";

    const filtered = state.dictionary.filter((item) => {
      if (!q) return true;
      return (
        item.word.toLowerCase().includes(q) ||
        (item.ru || "").toLowerCase().includes(q) ||
        (item.uk || "").toLowerCase().includes(q) ||
        (item.ruPhonetic || "").toLowerCase().includes(q)
      );
    });

    if (!filtered.length) {
      listEl.innerHTML = `<div class="task-card">Слова не найдены. Кликни на любое слово в уроках или добавь своё выше!</div>`;
      return;
    }

    filtered.forEach((item) => {
      const row = document.createElement("div");
      row.className = `dict-row ${item.mastered ? "mastered" : ""}`;
      const tr = formatTranscription(item);
      const trans = formatTranslation(item);

      row.innerHTML = `
        <div class="dict-line">
          <span class="dict-word">${escapeHtml(item.word)}</span>
          <span> - </span>
          <span class="dict-tr">${escapeHtml(tr)}</span>
          <span> - </span>
          <span class="dict-trans">${escapeHtml(trans)}</span>
        </div>
        <div class="dict-row-actions">
          <button class="speak-btn" title="Прослушать">🔊</button>
          <button class="btn-ghost-sm master-btn">${item.mastered ? "Выучено ✓" : "Учу"}</button>
          <button class="btn-ghost-sm del-btn" title="Удалить">✕</button>
        </div>
      `;

      row.querySelector(".speak-btn").addEventListener("click", () => speakGerman(item.word));
      row.querySelector(".master-btn").addEventListener("click", () => {
        item.mastered = !item.mastered;
        if (!state.wordMastery) state.wordMastery = {};
        const mk = (item.key || item.word || "").toLowerCase();
        state.wordMastery[mk] = item.mastered ? 3 : 0;
        saveState();
        renderDictionary();
      });
      row.querySelector(".del-btn").addEventListener("click", () => {
        state.dictionary = state.dictionary.filter((d) => d.id !== item.id);
        saveState();
        renderDictionary();
      });

      listEl.appendChild(row);
    });
  }

  function renderQuickWordBank() {
    const bankEl = document.getElementById("quick-word-bank");
    const keys = [
      "der Hase", "die Tasche", "der Salat", "die Gans", "der Fluss",
      "der Löffel", "die Wurst", "die Kanne", "die Seife", "der Quark",
      "das Haar", "der Ring", "der Zettel", "das Meer", "das Holz",
      "der Honig", "halb", "nach", "vor", "der Kaffee", "das Wasser",
      "das Brot", "Guten Tag", "tschüss", "danke", "bitte"
    ];
    bankEl.innerHTML = "";
    keys.forEach((w) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const added = isWordInDict(w);
      btn.className = `bank-pill ${added ? "added" : ""}`;
      btn.textContent = added ? `${w} ✓` : `+ ${w}`;
      btn.addEventListener("click", () => {
        addWordWithAnimation(w, btn, true);
        renderQuickWordBank();
      });
      bankEl.appendChild(btn);
    });
  }

  // ==================== WORT-KARTEN ТРЕНАЖЁР (КАРТОЧКИ, ВЫБОР, ПИСЬМО) ====================
  const WK_DECKS = [
    { id: "my", title: "Мой словарь (сохранённые)", keys: null },
    {
      id: "food",
      title: "Еда, напитки и кухня",
      keys: ["wasser", "brot", "kaffee", "tee", "käse", "apfel", "suppe", "salat", "wurst", "honig", "quark", "ei", "pfirsich", "banane", "birne", "bier", "milch", "apfelsaft", "orangensaft", "marmelade", "zucker", "salz", "pfeffer", "obst", "joghurt", "reis", "tomate", "gurke", "zitrone", "kanne", "löffel", "messer", "gabel", "tasse", "teller", "schüssel", "flasche", "glas"]
    },
    {
      id: "objects",
      title: "Предметы, школа и дом",
      keys: ["buch", "tisch", "stuhl", "haus", "zimmer", "fenster", "lampe", "tasche", "ball", "puppe", "roller", "schiff", "bild", "würfel", "schaufel", "kleid", "bleistift", "radiergummi", "wort", "lineal", "seife", "ring", "zettel", "holz", "haar", "herz", "bett", "handy", "küche", "uhr", "viertel", "handtücher", "taschentücher", "jacken", "mülleimer", "kuscheltiere"]
    },
    {
      id: "animals",
      title: "Животные и природа",
      keys: ["hase", "gans", "katze", "hund", "bär", "spinne", "tier", "tiger", "biene", "meise", "vogel", "fluss", "meer", "see", "wiese"]
    },
    {
      id: "shops_city",
      title: "Магазины, город и транспорт",
      keys: ["einkaufszentrum", "supermarkt", "apotheke", "elektrofachgeschäft", "drogerie", "bäckerei", "bekleidungsgeschäft", "markt", "stadt", "straße", "bahnhof", "zug", "auto", "fahrrad", "straßenbahn", "u-bahn", "taxi", "bus", "schule", "arbeit", "kino", "zahnarzt"]
    },
    {
      id: "opposites",
      title: "Антонимы и описания",
      keys: ["billig", "teuer", "heil", "kaputt", "alt", "jung", "schnell", "langsam", "weiß", "schwarz", "süß", "sauer", "scharf", "saftig", "schön", "hässlich", "kurz", "lang", "schwer", "leicht", "eckig", "rund", "traurig", "fröhlich", "hart", "weich", "voll", "leer", "heiß", "kalt", "dick", "dünn", "groß", "klein", "hell", "dunkel", "viel", "wenig", "neu", "gut", "frisch", "ruhig", "krank", "nass"]
    },
    {
      id: "verbs",
      title: "Глаголы и действия",
      keys: ["haben", "wissen", "tun", "sollen", "können", "möchte", "kommen", "wohnen", "lernen", "lesen", "schreiben", "sprechen", "arbeiten", "essen", "schlafen", "fahren", "kaufen", "kosten", "kochen", "rühren", "schälen", "schneiden", "schwimmen", "spielen", "tanzen", "malen", "aufstehen", "aufräumen", "frühstücken", "waschen", "tragen", "rufen", "heulen", "angeln", "feiern"]
    },
    {
      id: "all_a1",
      title: "Все слова базы (A1–A2)",
      keys: "ALL"
    }
  ];

  const wkState = {
    deckId: "my",
    mode: "learn", // learn | type | cards
    direction: "de_ru", // de_ru | ru_de
    autoAudio: true,
    queue: [],
    flipped: false,
    answered: false,
    selectedOptIdx: -1,
    streak: 0,
    roundTotal: 0,
    roundCorrect: 0,
    roundAttempts: 0,
    typeHintChars: 0,
    lastSpokenKey: null
  };

  function getArticleMeta(wordStr) {
    const w = (wordStr || "").trim();
    const m = w.match(/^(der|die|das)\s+(.+)$/i);
    if (!m) return { art: "", rest: w, cls: "other", label: "" };
    const art = m[1].toLowerCase();
    const labelMap = { der: "der (муж. род)", die: "die (жен. / мн.ч.)", das: "das (ср. род)" };
    return { art, rest: m[2], cls: art, label: labelMap[art] || art };
  }

  function formatColoredGermanHtml(wordStr) {
    const meta = getArticleMeta(wordStr);
    if (!meta.art) return escapeHtml(wordStr);
    return `<span class="wk-art-${meta.cls}">${escapeHtml(meta.art)}</span> ${escapeHtml(meta.rest)}`;
  }

  function getWordMasteryCount(item) {
    if (!state.wordMastery) state.wordMastery = {};
    const k = (item.key || item.word || "").toLowerCase();
    if (typeof state.wordMastery[k] === "number") return state.wordMastery[k];
    return item.mastered ? 3 : 0;
  }

  function updateWordMastery(item, delta) {
    if (!state.wordMastery) state.wordMastery = {};
    const k = (item.key || item.word || "").toLowerCase();
    const cur = getWordMasteryCount(item);
    const next = Math.max(0, Math.min(3, delta > 0 ? cur + delta : 0));
    state.wordMastery[k] = next;

    const dictMatch = state.dictionary.find(
      (d) => d.key === k || d.word.toLowerCase() === (item.word || "").toLowerCase()
    );
    if (dictMatch) {
      dictMatch.mastered = next >= 3;
    }
    saveState();
    return next;
  }

  function getDeckItems(deckId) {
    if (deckId === "my") {
      return state.dictionary.slice();
    }
    const deck = WK_DECKS.find((d) => d.id === deckId);
    if (!deck) return state.dictionary.slice();
    if (deck.keys === "ALL") {
      return Object.entries(window.VOCAB_DB).map(([k, v]) => ({ key: k, ...v }));
    }
    const items = [];
    const seen = new Set();
    deck.keys.forEach((k) => {
      const entry = window.VOCAB_DB[k];
      if (entry && !seen.has(entry.word.toLowerCase())) {
        seen.add(entry.word.toLowerCase());
        items.push({ key: k, ...entry });
      }
    });
    return items;
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startWortKartenDeck(onlyUnlearned = false) {
    let items = getDeckItems(wkState.deckId);
    if (onlyUnlearned) {
      items = items.filter((it) => getWordMasteryCount(it) < 3);
    }
    wkState.queue = shuffleArray(items);
    wkState.flipped = false;
    wkState.answered = false;
    wkState.selectedOptIdx = -1;
    wkState.roundTotal = wkState.queue.length;
    wkState.roundCorrect = 0;
    wkState.roundAttempts = 0;
    wkState.typeHintChars = 0;
    wkState.lastSpokenKey = null;
    renderFlashcardStage();
  }

  function populateDeckSelector() {
    const sel = document.getElementById("wk-deck-select");
    if (!sel) return;
    sel.innerHTML = "";
    WK_DECKS.forEach((d) => {
      const count = getDeckItems(d.id).length;
      const opt = document.createElement("option");
      opt.value = d.id;
      opt.textContent = `${d.title} (${count})`;
      sel.appendChild(opt);
    });
    sel.value = wkState.deckId;
  }

  function syncWortKartenToolbar() {
    document.querySelectorAll("[data-wk-mode]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-wk-mode") === wkState.mode);
    });
    const dirBtn = document.getElementById("wk-dir-btn");
    if (dirBtn) dirBtn.textContent = wkState.direction === "de_ru" ? "DE → RU" : "RU → DE";

    const autoBtn = document.getElementById("wk-autoaudio-btn");
    if (autoBtn) {
      autoBtn.classList.toggle("active", wkState.autoAudio);
      autoBtn.textContent = wkState.autoAudio ? "🔊 Авто" : "🔇 Тихо";
    }

    const deckItems = getDeckItems(wkState.deckId);
    const learnedCount = deckItems.filter((it) => getWordMasteryCount(it) >= 3).length;
    const progEl = document.getElementById("wk-deck-progress-text");
    if (progEl) progEl.textContent = `${learnedCount} / ${deckItems.length} выучено`;
    const streakEl = document.getElementById("wk-streak-val");
    if (streakEl) streakEl.textContent = wkState.streak > 0 ? `🔥 ${wkState.streak}` : "0";
    const leftEl = document.getElementById("wk-queue-left");
    if (leftEl) leftEl.textContent = String(wkState.queue.length);
  }

  function openFlashcards() {
    populateDeckSelector();
    if (!getDeckItems(wkState.deckId).length) {
      wkState.deckId = "food";
      const sel = document.getElementById("wk-deck-select");
      if (sel) sel.value = "food";
    }
    document.getElementById("flashcard-modal").classList.remove("hidden");
    startWortKartenDeck(false);
  }

  function getDistractors(targetItem, count = 3) {
    let pool = getDeckItems(wkState.deckId);
    if (pool.length < 6) {
      pool = pool.concat(Object.entries(window.VOCAB_DB).map(([k, v]) => ({ key: k, ...v })));
    }
    const targetWordLow = targetItem.word.toLowerCase();
    const targetTransLow = formatTranslation(targetItem).toLowerCase();
    const unique = [];
    const seen = new Set([targetWordLow, targetTransLow]);
    for (const cand of shuffleArray(pool)) {
      const cw = cand.word.toLowerCase();
      const ct = formatTranslation(cand).toLowerCase();
      if (!seen.has(cw) && !seen.has(ct) && ct) {
        seen.add(cw);
        seen.add(ct);
        unique.push(cand);
        if (unique.length >= count) break;
      }
    }
    return unique;
  }

  function advanceWortKarten(requeueCurrent = false) {
    const current = wkState.queue.shift();
    if (requeueCurrent && current) {
      const insertAt = Math.min(wkState.queue.length, 2 + Math.floor(Math.random() * 2));
      wkState.queue.splice(insertAt, 0, current);
    }
    wkState.flipped = false;
    wkState.answered = false;
    wkState.selectedOptIdx = -1;
    wkState.typeHintChars = 0;
    wkState.lastSpokenKey = null;
    renderFlashcardStage();
  }

  function renderMasteryDotsHtml(count) {
    const dots = [0, 1, 2]
      .map((i) => `<span class="wk-dot ${i < count ? "filled" : ""}"></span>`)
      .join("");
    const label = count >= 3 ? "Выучено ✓" : `${count}/3`;
    return `<div class="wk-mastery-dots" title="Ответь правильно 3 раза, чтобы выучить слово">${dots}<span>${label}</span></div>`;
  }

  function renderFlashcardStage() {
    syncWortKartenToolbar();
    const stage = document.getElementById("flashcard-stage");
    if (!stage) return;

    if (!wkState.queue.length) {
      const deckItems = getDeckItems(wkState.deckId);
      const unlearnedCount = deckItems.filter((it) => getWordMasteryCount(it) < 3).length;
      const acc = wkState.roundAttempts ? Math.round((wkState.roundCorrect / wkState.roundAttempts) * 100) : 100;
      stage.innerHTML = `
        <div class="wk-card-shell">
          <div class="wk-main-prompt" style="font-size:26px">Раунд завершён!</div>
          <p style="margin:8px 0 0;color:#4a4e58;font-size:15px">
            Точность: <strong>${acc}%</strong> · Правильных ответов: <strong>${wkState.roundCorrect}/${wkState.roundAttempts}</strong> · Осталось доучить в наборе: <strong>${unlearnedCount}</strong>
          </p>
        </div>
        <div class="wk-card-footer">
          ${unlearnedCount > 0 ? `<button id="wk-retry-unlearned" class="btn-crimson">Повторить только невыученные (${unlearnedCount})</button>` : ""}
          <button id="wk-retry-all" class="btn-gold">Пройти всю колоду заново</button>
        </div>
      `;
      const btnUn = document.getElementById("wk-retry-unlearned");
      if (btnUn) btnUn.addEventListener("click", () => startWortKartenDeck(true));
      document.getElementById("wk-retry-all").addEventListener("click", () => startWortKartenDeck(false));
      if (state.activeTab === "dict") renderDictionary();
      return;
    }

    const item = wkState.queue[0];
    const meta = getArticleMeta(item.word);
    const tr = formatTranscription(item);
    const trans = formatTranslation(item);
    const mastery = getWordMasteryCount(item);
    const inMyDict = isWordInDict(item.word);
    const genderBadgeText = meta.label || item.pos || "слово";

    if (wkState.autoAudio && wkState.mode !== "type" && wkState.direction === "de_ru" && wkState.lastSpokenKey !== item.word) {
      wkState.lastSpokenKey = item.word;
      speakGerman(item.word);
    }

    const cardTopHtml = `
      <div class="wk-card-top">
        <span class="wk-gender-pill ${meta.cls}">${escapeHtml(genderBadgeText)}</span>
        ${renderMasteryDotsHtml(mastery)}
      </div>
    `;

    // РЕЖИМ 1: ВЫБОР 1 ИЗ 4 (LEARN)
    if (wkState.mode === "learn") {
      if (!wkState.currentOptions || wkState.currentOptionsFor !== item.word + wkState.direction) {
        const distractors = getDistractors(item, 3);
        wkState.currentOptions = shuffleArray([item, ...distractors]);
        wkState.currentOptionsFor = item.word + wkState.direction;
      }

      const showDePrompt = wkState.direction === "de_ru";
      const promptHtml = showDePrompt
        ? `<div class="wk-main-prompt">${formatColoredGermanHtml(item.word)}</div>
           <div class="wk-phonetic">${escapeHtml(tr)}</div>`
        : `<div class="wk-main-prompt" style="font-size:28px">${escapeHtml(trans)}</div>`;

      const optsHtml = wkState.currentOptions
        .map((opt, idx) => {
          const text = showDePrompt ? formatTranslation(opt) : opt.word;
          let cls = "";
          if (wkState.answered) {
            if (opt.word === item.word) cls = "is-correct";
            else if (idx === wkState.selectedOptIdx) cls = "is-wrong";
          }
          return `<button type="button" class="wk-choice-btn ${cls}" data-wk-opt="${idx}" ${wkState.answered ? "disabled" : ""}>${escapeHtml(text)}</button>`;
        })
        .join("");

      stage.innerHTML = `
        <div class="wk-card-shell gender-${meta.cls}">
          ${cardTopHtml}
          ${promptHtml}
          <div class="wk-card-actions-inline">
            ${showDePrompt || wkState.answered ? `<button type="button" id="wk-speak-btn" class="speak-btn">🔊 Произнести</button>` : ""}
            ${!inMyDict ? `<button type="button" id="wk-save-dict-btn" class="btn-gold-sm">+ В мой словарь</button>` : ""}
          </div>
        </div>
        <div class="wk-choices-grid">${optsHtml}</div>
        ${wkState.answered ? `<div class="wk-card-footer" style="margin-top:12px"><button id="wk-next-btn" class="btn-crimson">Следующее слово →</button></div>` : ""}
      `;

      const spk = document.getElementById("wk-speak-btn");
      if (spk) spk.addEventListener("click", () => speakGerman(item.word));
      const sv = document.getElementById("wk-save-dict-btn");
      if (sv) sv.addEventListener("click", () => { addWordWithAnimation(item.word, sv, false); renderFlashcardStage(); });

      stage.querySelectorAll("[data-wk-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (wkState.answered) return;
          const idx = Number(btn.getAttribute("data-wk-opt"));
          const chosen = wkState.currentOptions[idx];
          wkState.answered = true;
          wkState.selectedOptIdx = idx;
          wkState.roundAttempts++;

          const isRight = chosen.word === item.word;
          if (isRight) {
            wkState.roundCorrect++;
            wkState.streak++;
            const newM = updateWordMastery(item, 1);
            playSfx("ok");
            if (wkState.autoAudio && !showDePrompt) speakGerman(item.word);
            if (newM === 3) showToast("ВЫУЧЕНО (3/3) ✓", `${item.word} — освоено полностью!`);
          } else {
            wkState.streak = 0;
            updateWordMastery(item, 0);
            playSfx("bad");
          }

          wkState.currentOptionsFor = null;
          renderFlashcardStage();
          if (isRight) {
            setTimeout(() => {
              if (!document.getElementById("flashcard-modal").classList.contains("hidden") && wkState.answered) {
                advanceWortKarten(false);
              }
            }, 820);
          }
        });
      });

      const nxt = document.getElementById("wk-next-btn");
      if (nxt) nxt.addEventListener("click", () => advanceWortKarten(wkState.selectedOptIdx >= 0 && wkState.currentOptions[wkState.selectedOptIdx]?.word !== item.word));
      return;
    }

    // РЕЖИМ 2: ПИСЬМО (TYPE)
    if (wkState.mode === "type") {
      const umlauts = ["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"];
      const hintPreview = wkState.typeHintChars > 0
        ? item.word.slice(0, wkState.typeHintChars) + "..."
        : "";

      stage.innerHTML = `
        <div class="wk-card-shell gender-${meta.cls}">
          ${cardTopHtml}
          <div class="wk-main-prompt" style="font-size:28px">${escapeHtml(trans)}</div>
          ${hintPreview ? `<div class="wk-phonetic">Подсказка: ${escapeHtml(hintPreview)}</div>` : ""}
          <div class="wk-card-actions-inline">
            ${!inMyDict ? `<button type="button" id="wk-save-dict-btn" class="btn-gold-sm">+ В мой словарь</button>` : ""}
          </div>
        </div>
        <div class="wk-type-box">
          <div class="write-row">
            <input type="text" id="wk-type-input" class="write-input" placeholder="${meta.art ? `Напиши с артиклем (${meta.art} ...)` : "Напиши слово на немецком..."}" autocomplete="off" />
            <button type="button" id="wk-type-check" class="btn-crimson">Проверить</button>
            <button type="button" id="wk-type-hint" class="btn-gold-sm">Подсказать букву</button>
          </div>
          <div class="umlaut-bar">
            ${umlauts.map((u) => `<button type="button" class="umlaut-key" data-wk-char="${u}">${u}</button>`).join("")}
          </div>
          <div id="wk-type-feedback" class="task-feedback hidden"></div>
        </div>
      `;

      const inp = document.getElementById("wk-type-input");
      const fb = document.getElementById("wk-type-feedback");
      inp.focus();

      const sv = document.getElementById("wk-save-dict-btn");
      if (sv) sv.addEventListener("click", () => { addWordWithAnimation(item.word, sv, false); renderFlashcardStage(); });

      stage.querySelectorAll("[data-wk-char]").forEach((kBtn) => {
        kBtn.addEventListener("click", () => {
          const ch = kBtn.getAttribute("data-wk-char");
          const s = inp.selectionStart ?? inp.value.length;
          const e = inp.selectionEnd ?? inp.value.length;
          inp.value = inp.value.slice(0, s) + ch + inp.value.slice(e);
          inp.focus();
          inp.setSelectionRange(s + ch.length, s + ch.length);
        });
      });

      document.getElementById("wk-type-hint").addEventListener("click", () => {
        wkState.typeHintChars = Math.min(item.word.length, wkState.typeHintChars + 2);
        renderFlashcardStage();
      });

      const checkTyped = () => {
        const val = inp.value.trim();
        if (!val) return;
        wkState.roundAttempts++;
        const exact = val.toLowerCase() === item.word.toLowerCase();
        const bareOk = meta.rest && val.toLowerCase() === meta.rest.toLowerCase();

        if (exact || bareOk) {
          wkState.roundCorrect++;
          wkState.streak++;
          const newM = updateWordMastery(item, 1);
          playSfx("ok");
          if (wkState.autoAudio) speakGerman(item.word);
          fb.className = "task-feedback ok";
          fb.textContent = exact
            ? `✓ Верно! ${item.word} ${tr}`
            : `✓ Слово верное! Не забывай артикль: ${item.word}`;
          if (newM === 3) showToast("ВЫУЧЕНО (3/3) ✓", `${item.word} — освоено полностью!`);
          setTimeout(() => advanceWortKarten(false), 950);
        } else {
          wkState.streak = 0;
          updateWordMastery(item, 0);
          playSfx("bad");
          if (wkState.autoAudio) speakGerman(item.word);
          fb.className = "task-feedback bad";
          fb.innerHTML = `✕ Правильно: <strong>${escapeHtml(item.word)}</strong> ${escapeHtml(tr)} — слово вернётся позже для повтора. <button type="button" id="wk-type-next" class="btn-gold-sm" style="margin-left:8px">Дальше →</button>`;
          document.getElementById("wk-type-next").addEventListener("click", () => advanceWortKarten(true));
        }
      };

      document.getElementById("wk-type-check").addEventListener("click", checkTyped);
      inp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") checkTyped();
      });
      return;
    }

    // РЕЖИМ 3: КАРТОЧКИ 3D (CARDS)
    const showDeFront = wkState.direction === "de_ru";
    const frontHtml = showDeFront
      ? `<div class="wk-main-prompt">${formatColoredGermanHtml(item.word)}</div>
         <div class="wk-phonetic">${escapeHtml(tr)}</div>`
      : `<div class="wk-main-prompt" style="font-size:28px">${escapeHtml(trans)}</div>`;

    const backHtml = showDeFront
      ? `<div class="wk-answer-reveal">${escapeHtml(trans)}</div>
         <div class="muted-text" style="margin-top:6px;color:#555">${escapeHtml(item.pos || "")}</div>`
      : `<div class="wk-answer-reveal">${formatColoredGermanHtml(item.word)} <span class="wk-phonetic">${escapeHtml(tr)}</span></div>`;

    stage.innerHTML = `
      <div id="wk-card-flipper" class="wk-card-shell gender-${meta.cls} wk-flip-stage" title="Нажми на карточку, чтобы перевернуть">
        ${cardTopHtml}
        ${frontHtml}
        ${wkState.flipped ? backHtml : `<div class="wk-answer-reveal" style="color:#777;font-size:14px;font-weight:500">Нажми на карточку или кнопку ниже, чтобы перевернуть</div>`}
        <div class="wk-card-actions-inline">
          <button type="button" id="wk-speak-btn" class="speak-btn">🔊 Произнести</button>
          ${!inMyDict ? `<button type="button" id="wk-save-dict-btn" class="btn-gold-sm">+ В мой словарь</button>` : ""}
        </div>
      </div>
      <div class="wk-card-footer">
        <button type="button" id="wk-card-flip-btn" class="btn-gold">${wkState.flipped ? "Скрыть ответ" : "Перевернуть карточку"}</button>
        <button type="button" id="wk-card-again-btn" class="btn-skip">Повторить ещё</button>
        <button type="button" id="wk-card-know-btn" class="btn-crimson">Знаю (+1)</button>
      </div>
    `;

    document.getElementById("wk-speak-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      speakGerman(item.word);
    });
    const sv = document.getElementById("wk-save-dict-btn");
    if (sv) {
      sv.addEventListener("click", (e) => {
        e.stopPropagation();
        addWordWithAnimation(item.word, sv, false);
        renderFlashcardStage();
      });
    }
    const doFlip = () => {
      wkState.flipped = !wkState.flipped;
      if (wkState.flipped && wkState.autoAudio && !showDeFront) speakGerman(item.word);
      renderFlashcardStage();
    };
    document.getElementById("wk-card-flipper").addEventListener("click", doFlip);
    document.getElementById("wk-card-flip-btn").addEventListener("click", doFlip);
    document.getElementById("wk-card-again-btn").addEventListener("click", () => {
      wkState.roundAttempts++;
      wkState.streak = 0;
      updateWordMastery(item, 0);
      playSfx("bad");
      advanceWortKarten(true);
    });
    document.getElementById("wk-card-know-btn").addEventListener("click", () => {
      wkState.roundAttempts++;
      wkState.roundCorrect++;
      wkState.streak++;
      const newM = updateWordMastery(item, 1);
      playSfx("ok");
      if (newM === 3) showToast("ВЫУЧЕНО (3/3) ✓", `${item.word} — освоено полностью!`);
      advanceWortKarten(false);
    });
  }

  // ==================== ВКЛАДКА 3: РАЗБОР ДЗ ПО ФОТО (ИИ-НАСТАВНИК) ====================
  function renderHomeworkSamples() {
    const host = document.getElementById("hw-samples-list");
    host.innerHTML = "";
    window.HOMEWORK_SAMPLES.forEach((sample) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sample-btn";
      btn.innerHTML = `
        <div class="sample-title">${escapeHtml(sample.title)}</div>
        <div class="sample-sub">${escapeHtml(sample.subtitle)} · ${escapeHtml(sample.badge)}</div>
      `;
      btn.addEventListener("click", () => loadSampleHomework(sample));
      host.appendChild(btn);
    });
  }

  function loadSampleHomework(sample) {
    hwSession = {
      imageDataUrl: null,
      sampleId: sample.id,
      sampleHintStep: 1,
      analyzed: true,
      revealed: false,
      messages: []
    };
    document.getElementById("hw-drop-empty").classList.add("hidden");
    const previewWrap = document.getElementById("hw-preview-wrap");
    previewWrap.classList.remove("hidden");

    // Рисуем аккуратную карточку-скан прямо в <img> через SVG data URL
    const svgLines = sample.previewText
      .split("\n")
      .map((line, i) => `<text x="24" y="${46 + i * 24}" font-family="Consolas, monospace" font-size="14" fill="#181512">${escapeHtml(line)}</text>`)
      .join("");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="300"><rect width="100%" height="100%" fill="#f4efe6"/><rect x="8" y="8" width="624" height="284" fill="none" stroke="#c99a42" stroke-width="2"/>${svgLines}</svg>`;
    document.getElementById("hw-preview-img").src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);

    const logEl = document.getElementById("hw-chat-log");
    logEl.innerHTML = "";
    appendTutorMsg("system", "ARASAKA SENSEI // РАЗБОР ЗАДАНИЯ",
      `**Что нужно сделать:**\n${sample.analysis.whatToDo}\n\n**Почему именно так:**\n${sample.analysis.whySo}\n\n**Первая подсказка:**\n${sample.analysis.firstHint}`,
      sample.analysis.keyWords
    );
    setTutorControlsEnabled(true);
    playSfx("ok");
  }

  function appendTutorMsg(kind, badge, markdownText, wordChips = []) {
    const logEl = document.getElementById("hw-chat-log");
    const div = document.createElement("div");
    div.className = `tutor-msg ${kind}`;

    let chipsHtml = "";
    if (wordChips && wordChips.length) {
      chipsHtml = `<div class="word-chip-strip" style="margin-top:10px">` +
        wordChips.map((w) => `<button type="button" class="de-word-btn" data-add-word="${escapeHtml(w)}"><span>${escapeHtml(w)}</span><span class="plus-mark">+ в словарь</span></button>`).join("") +
        `</div>`;
    }

    div.innerHTML = `
      <div class="msg-badge">${escapeHtml(badge)}</div>
      <div>${formatSimpleMarkdown(markdownText)}</div>
      ${chipsHtml}
    `;

    div.querySelectorAll("[data-add-word]").forEach((btn) => {
      btn.addEventListener("click", () => addWordWithAnimation(btn.getAttribute("data-add-word"), btn, true));
    });

    logEl.appendChild(div);
    logEl.scrollTop = logEl.scrollHeight;
  }

  function setTutorControlsEnabled(enabled) {
    document.getElementById("hw-hint-btn").disabled = !enabled;
    document.getElementById("hw-reveal-btn").disabled = !enabled;
    document.getElementById("hw-reply-input").disabled = !enabled;
    document.getElementById("hw-reply-send").disabled = !enabled;
  }

  function resizeImageFile(fileOrBlob, maxDim = 1150) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          let w = img.width;
          let h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w >= h) {
              h = Math.round((h * maxDim) / w);
              w = maxDim;
            } else {
              w = Math.round((w * maxDim) / h);
              h = maxDim;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/jpeg", 0.86));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(fileOrBlob);
    });
  }

  async function handleImageSelected(fileOrBlob) {
    try {
      const dataUrl = await resizeImageFile(fileOrBlob, 1150);
      hwSession = {
        imageDataUrl: dataUrl,
        sampleId: null,
        sampleHintStep: 0,
        analyzed: false,
        revealed: false,
        messages: []
      };
      document.getElementById("hw-drop-empty").classList.add("hidden");
      document.getElementById("hw-preview-wrap").classList.remove("hidden");
      document.getElementById("hw-preview-img").src = dataUrl;
      setTutorControlsEnabled(false);
      document.getElementById("hw-chat-log").innerHTML = "";
      appendTutorMsg("system", "OPTIK-SCANNER // ФОТО ГОТОВО", "Изображение загружено и сжато под 1150px. Нажми **«Разобрать задание»** слева, чтобы получить объяснение и первую подсказку.");
      showToast("ФОТО ЗАГРУЖЕНО", "Сжато под 1150px для быстрой работы Vision-ИИ. Жми «Разобрать задание».", "gold");
    } catch {
      showToast("ОШИБКА ФОТО", "Не удалось прочитать изображение.", "crimson");
    }
  }

  function clearHomeworkImage() {
    hwSession.imageDataUrl = null;
    hwSession.sampleId = null;
    setTutorControlsEnabled(false);
    document.getElementById("hw-preview-wrap").classList.add("hidden");
    document.getElementById("hw-drop-empty").classList.remove("hidden");
    document.getElementById("hw-file-input").value = "";
  }

  async function probeAiStatus() {
    const pill = document.getElementById("ai-status-pill");
    const detectedHost = document.getElementById("ai-detected-models");
    const provider = state.aiConfig.provider;
    detectedHost.innerHTML = "";

    if (provider === "offline") {
      pill.textContent = "ОФФЛАЙН РЕЖИМ";
      pill.className = "ai-status-pill online";
      return;
    }
    if (provider === "gemini" || provider === "openai") {
      pill.textContent = state.aiConfig.apiKey ? "КЛЮЧ ЗАДАН" : "НУЖЕН API-КЛЮЧ";
      pill.className = `ai-status-pill ${state.aiConfig.apiKey ? "online" : "offline"}`;
      return;
    }

    pill.textContent = "ПРОВЕРКА...";
    try {
      if (IS_SERVER) {
        const res = await fetch("/api/health");
        const data = await res.json();
        const info = provider === "ollama" ? data.ollama : data.lmstudio;
        if (info && info.online) {
          pill.textContent = `${provider.toUpperCase()} ONLINE`;
          pill.className = "ai-status-pill online";
          if (info.models && info.models.length) {
            info.models.forEach((m) => {
              const chip = document.createElement("button");
              chip.type = "button";
              chip.className = "btn-gold-sm";
              chip.textContent = m;
              chip.addEventListener("click", () => {
                state.aiConfig.model = m;
                document.getElementById("ai-model-input").value = m;
                saveState();
              });
              detectedHost.appendChild(chip);
            });
          } else {
            detectedHost.innerHTML = `<span class="muted-text">Сервер запущен, но модели не скачаны. В терминале: <code class="inline-code">ollama pull qwen3-vl:4b</code></span>`;
          }
          return;
        }
      } else {
        const url = provider === "ollama" ? "http://127.0.0.1:11434/api/tags" : "http://127.0.0.1:1234/v1/models";
        const r = await fetch(url);
        if (r.ok) {
          pill.textContent = `${provider.toUpperCase()} ONLINE`;
          pill.className = "ai-status-pill online";
          return;
        }
      }
      pill.textContent = `${provider.toUpperCase()} НЕ ЗАПУЩЕН`;
      pill.className = "ai-status-pill offline";
      detectedHost.innerHTML = `<span class="muted-text">Не найден локальный сервер ${provider}. Запусти его или выбери оффлайн-примеры выше.</span>`;
    } catch {
      pill.textContent = `${provider.toUpperCase()} OFFLINE`;
      pill.className = "ai-status-pill offline";
    }
  }

  async function callVisionAI(userInstruction) {
    const provider = state.aiConfig.provider;
    const model = (state.aiConfig.model || "").trim();
    const apiKey = (state.aiConfig.apiKey || "").trim();
    const base64Only = hwSession.imageDataUrl ? hwSession.imageDataUrl.split(",")[1] : "";

    const systemPrompt =
      "Ты — дружелюбный, понятный репетитор немецкого языка для абсолютного новичка (уровень A0-A1), отвечающий на русском языке.\n" +
      "Правила:\n" +
      "1) Когда ученик присылает фото домашнего задания, сначала объясни простыми словами ЧТО за задание на фото (переведи условие) и ПОЧЕМУ правило работает именно так.\n" +
      "2) НЕ пиши сразу все готовые ответы! Дай наводящую подсказку для первых 1-2 пунктов и предложи ученику попробовать ответить самому.\n" +
      "3) Если уже написаны ответы ученика на фото или в комментарии — похвали за правильное и мягко укажи, где стоит перепроверить (например, заглавная буква у существительных или halb + следующий час).\n" +
      "4) ТОЛЬКО когда пользователь просит «Покажи как надо было» — распиши полный пошаговый эталонный разбор каждого пункта с пояснениями.";

    const messagesPayload = [
      { role: "system", content: systemPrompt },
      ...hwSession.messages,
      { role: "user", content: userInstruction }
    ];

    const postViaProxy = async (url, payload, headers = {}) => {
      if (IS_SERVER) {
        const res = await fetch("/api/ai-proxy", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url, payload, headers })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error?.message || data.error || `HTTP ${res.status}`);
        return data;
      } else {
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json", ...headers },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error?.message || data.error || `HTTP ${res.status}`);
        return data;
      }
    };

    if (provider === "ollama") {
      const ollamaMsgs = messagesPayload.map((m, idx) => {
        if (m.role === "user" && idx === 1 && base64Only) {
          return { role: "user", content: m.content, images: [base64Only] };
        }
        return m;
      });
      const resp = await postViaProxy("http://127.0.0.1:11434/api/chat", {
        model: model || "qwen3-vl:4b",
        messages: ollamaMsgs,
        stream: false
      });
      return resp.message?.content || "Пустой ответ от Ollama.";
    }

    if (provider === "lmstudio" || provider === "openai") {
      const url = provider === "lmstudio"
        ? "http://127.0.0.1:1234/v1/chat/completions"
        : "https://api.openai.com/v1/chat/completions";
      const openAiMsgs = messagesPayload.map((m, idx) => {
        if (m.role === "user" && idx === 1 && hwSession.imageDataUrl) {
          return {
            role: "user",
            content: [
              { type: "text", text: m.content },
              { type: "image_url", image_url: { url: hwSession.imageDataUrl } }
            ]
          };
        }
        return m;
      });
      const headers = provider === "openai" && apiKey ? { Authorization: `Bearer ${apiKey}` } : {};
      const resp = await postViaProxy(url, {
        model: model || (provider === "openai" ? "gpt-4o-mini" : "local-model"),
        messages: openAiMsgs,
        temperature: 0.3
      }, headers);
      return resp.choices?.[0]?.message?.content || "Пустой ответ от модели.";
    }

    if (provider === "gemini") {
      if (!apiKey) throw new Error("Укажи API-ключ Google Gemini.");
      const geminiModel = model && !model.includes("qwen") ? model : "gemini-2.5-flash";
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(geminiModel)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const parts = [{ text: systemPrompt + "\n\n" + messagesPayload.slice(1).map((m) => `${m.role}: ${m.content}`).join("\n\n") }];
      if (base64Only) {
        parts.push({ inline_data: { mime_type: "image/jpeg", data: base64Only } });
      }
      const resp = await postViaProxy(url, { contents: [{ parts }] });
      return resp.candidates?.[0]?.content?.parts?.[0]?.text || "Пустой ответ от Gemini.";
    }

    throw new Error("Неизвестный провайдер ИИ.");
  }

  async function runHomeworkAnalyze() {
    if (hwSession.sampleId && !hwSession.imageDataUrl) {
      const sample = window.HOMEWORK_SAMPLES.find((s) => s.id === hwSession.sampleId);
      if (sample) loadSampleHomework(sample);
      return;
    }

    if (!hwSession.imageDataUrl) {
      showToast("НЕТ ФОТО", "Сначала загрузи фото домашнего задания или выбери один из оффлайн-листов слева.", "crimson");
      return;
    }

    const userNote = (document.getElementById("hw-user-note").value || "").trim();
    const logEl = document.getElementById("hw-chat-log");
    logEl.innerHTML = "";

    if (state.aiConfig.provider === "offline") {
      appendTutorMsg(
        "system",
        "ОФФЛАЙН РЕЖИМ",
        "Для чтения произвольного нового фото нужна Vision-нейросеть (рекомендую **Ollama + qwen3-vl:4b** для твоей RTX 3070 или **Gemini API-ключ**).\n\n" +
        "А если хочешь прямо сейчас протестировать механику разбора, подсказок и кнопки **«Покажи как надо было»** — нажми на любой готовый лист в блоке **«Оффлайн-примеры»** слева!",
        []
      );
      return;
    }

    const laser = document.getElementById("hw-scan-laser");
    laser.classList.remove("hidden");
    const promptText = userNote
      ? `Разбери это фото домашнего задания по немецкому. Комментарий ученика: "${userNote}". Сначала объясни условие и правило, но НЕ давай сразу готовые ответы — дай только наводящую подсказку.`
      : "Разбери это фото домашнего задания по немецкому. Сначала объясни условие и правило, проверь если на фото уже что-то написано, но НЕ давай сразу готовые ответы — дай наводящую подсказку.";

    try {
      const reply = await callVisionAI(promptText);
      hwSession.messages = [
        { role: "user", content: promptText },
        { role: "assistant", content: reply }
      ];
      hwSession.analyzed = true;
      hwSession.revealed = false;
      appendTutorMsg("system", "ARASAKA SENSEI // РАЗБОР И ПЕРВАЯ ПОДСКАЗКА", reply, extractGermanChips(reply));
      setTutorControlsEnabled(true);
      playSfx("ok");
    } catch (err) {
      appendTutorMsg(
        "system",
        "ОШИБКА ПОДКЛЮЧЕНИЯ ИИ",
        `Не удалось связаться с **${state.aiConfig.provider}**: ${err.message}\n\nПроверь, что локальный сервер Ollama/LM Studio запущен (или выбери встроенные оффлайн-примеры слева).`
      );
      playSfx("bad");
    } finally {
      laser.classList.add("hidden");
    }
  }

  function extractGermanChips(text) {
    const found = new Set();
    const backtickMatches = text.match(/`([^`]{2,28})`/g) || [];
    backtickMatches.forEach((m) => {
      const inner = m.slice(1, -1).trim();
      const words = inner.split(/\s+/);
      words.forEach((w) => {
        const clean = w.replace(/[.,!?;:()]/g, "");
        if (clean.length >= 2 && /^[A-Za-zÄÖÜäöüß]+$/.test(clean)) {
          if (window.VOCAB_DB[clean.toLowerCase()]) {
            found.add(window.VOCAB_DB[clean.toLowerCase()].word);
          }
        }
      });
    });
    return Array.from(found).slice(0, 10);
  }

  async function requestMoreHint() {
    if (hwSession.sampleId && !hwSession.imageDataUrl) {
      const sample = window.HOMEWORK_SAMPLES.find((s) => s.id === hwSession.sampleId);
      if (!sample) return;
      appendTutorMsg("system", "ПОДСКАЗКА", sample.analysis.secondHint, []);
      playSfx("word");
      return;
    }

    const laser = document.getElementById("hw-scan-laser");
    laser.classList.remove("hidden");
    try {
      const prompt = "Дай ещё одну более конкретную подсказку по этому заданию, но всё ещё не раскрывай весь готовый ответ целиком.";
      const reply = await callVisionAI(prompt);
      hwSession.messages.push({ role: "user", content: prompt }, { role: "assistant", content: reply });
      appendTutorMsg("system", "ДОПОЛНИТЕЛЬНАЯ ПОДСКАЗКА", reply, extractGermanChips(reply));
      playSfx("word");
    } catch (err) {
      appendTutorMsg("system", "ОШИБКА", err.message);
    } finally {
      laser.classList.add("hidden");
    }
  }

  async function requestFullReveal() {
    if (hwSession.sampleId && !hwSession.imageDataUrl) {
      const sample = window.HOMEWORK_SAMPLES.find((s) => s.id === hwSession.sampleId);
      if (!sample) return;
      appendTutorMsg("solution", "ПОКАЗЫВАЮ КАК НАДО БЫЛО // ЭТАЛОН", sample.analysis.fullSolution, sample.analysis.keyWords);
      playSfx("reveal");
      return;
    }

    const laser = document.getElementById("hw-scan-laser");
    laser.classList.remove("hidden");
    try {
      const prompt = "Ученик нажал кнопку «Покажи как надо было». Теперь покажи полный правильный разбор каждого пункта задания с кратким объяснением почему так.";
      const reply = await callVisionAI(prompt);
      hwSession.messages.push({ role: "user", content: prompt }, { role: "assistant", content: reply });
      hwSession.revealed = true;
      appendTutorMsg("solution", "ПОКАЗЫВАЮ КАК НАДО БЫЛО // ЭТАЛОН", reply, extractGermanChips(reply));
      playSfx("reveal");
    } catch (err) {
      appendTutorMsg("system", "ОШИБКА", err.message);
    } finally {
      laser.classList.add("hidden");
    }
  }

  async function handleTutorReply(text) {
    if (!text.trim()) return;
    appendTutorMsg("user", "ТВОЙ ОТВЕТ", text);

    if (hwSession.sampleId && !hwSession.imageDataUrl) {
      const sample = window.HOMEWORK_SAMPLES.find((s) => s.id === hwSession.sampleId);
      const low = text.toLowerCase();
      if (sample.id === "sample_time_fv") {
        if (low.includes("halb elf") || low.includes("acht uhr") || low.includes("frau")) {
          appendTutorMsg("system", "ПРОВЕРКА // ОТЛИЧНО", "Верно уловил! Не забудь, что **Viertel** и **Uhr** пишутся с заглавной буквы. Попробуй остальные пункты или нажми **«Покажи как надо было»**, чтобы свериться полностью.");
          playSfx("ok");
        } else if (low.includes("halb zehn")) {
          appendTutorMsg("system", "ПОЧТИ! ПОДСКАЗКА", "Внимание: `10:30` по-немецки НЕ `halb zehn`, а **половина одиннадцатого** (`halb elf`), потому что считают полчаса до следующего часа!");
          playSfx("bad");
        } else {
          appendTutorMsg("system", "ARASAKA SENSEI", "Хорошая попытка! Обрати внимание на правило `halb + следующий час` и заглавные буквы у существительных (`Frau`, `Uhr`, `Viertel`). Если хочешь увидеть все ответы — жми **«Покажи как надо было»**.");
        }
        return;
      }
      if (sample.id === "sample_nomen") {
        if (low.includes("salat") || low.includes("die tasche") || low.includes("die uhr")) {
          appendTutorMsg("system", "ПРОВЕРКА // ВЕРНО", "Точно! `der Salat` как раз был пропущен, а `die Tasche` и `die Uhr` женского рода (`die`). Можешь сверить весь список кнопкой **«Покажи как надо было»**.");
          playSfx("ok");
        } else {
          appendTutorMsg("system", "ARASAKA SENSEI", "Проверяй каждое слово вопросом *кто? что?* и ставь перед ним `der / die / das`. Нажми «Ещё подсказка» или «Покажи как надо было», если готов свериться.");
        }
        return;
      }
      appendTutorMsg("system", "ARASAKA SENSEI", "Отлично, сверить всё можно кнопкой **«Покажи как надо было»**.");
      return;
    }

    const laser = document.getElementById("hw-scan-laser");
    laser.classList.remove("hidden");
    try {
      const prompt = `Ответ или вопрос ученика: "${text}". Проверь, подскажи что верно и что поправить, не раскрывая всё задание если он просит только проверить шаг.`;
      const reply = await callVisionAI(prompt);
      hwSession.messages.push({ role: "user", content: prompt }, { role: "assistant", content: reply });
      appendTutorMsg("system", "ARASAKA SENSEI // ПРОВЕРКА", reply, extractGermanChips(reply));
    } catch (err) {
      appendTutorMsg("system", "ОШИБКА", err.message);
    } finally {
      laser.classList.add("hidden");
    }
  }

  // ==================== ОБЩАЯ ИНИЦИАЛИЗАЦИЯ ====================
  function switchTab(tabId) {
    state.activeTab = tabId;
    saveState();
    document.querySelectorAll(".nav-tab").forEach((b) => {
      const active = b.getAttribute("data-tab") === tabId;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.classList.toggle("active", p.id === `tab-${tabId}`);
    });
    if (tabId === "dict") renderDictionary();
    if (tabId === "learn") renderLearnTab();
  }

  function applyTheme() {
    const theme = state.theme === "classic" ? "classic" : "calm";
    document.body.setAttribute("data-theme", theme);
  }

  function syncSettingsUI() {
    applyTheme();
    document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-theme-choice") === state.theme);
    });
    document.querySelectorAll("[data-lang-choice]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang-choice") === state.langMode);
    });
    document.querySelectorAll("[data-phonetic-choice]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-phonetic-choice") === state.phoneticMode);
    });
    document.querySelectorAll("[data-rate-choice]").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.getAttribute("data-rate-choice")) === Number(state.ttsRate || 0.88));
    });
    const sfxBtn = document.getElementById("settings-sfx-btn");
    if (sfxBtn) {
      sfxBtn.textContent = state.sfxEnabled ? "Звуки SFX: ВКЛ" : "Звуки SFX: ВЫКЛ";
      sfxBtn.classList.toggle("active", !!state.sfxEnabled);
    }
    const fsActive = !!document.fullscreenElement;
    const fsTop = document.getElementById("fullscreen-btn");
    const fsSet = document.getElementById("settings-fullscreen-btn");
    if (fsTop) fsTop.textContent = fsActive ? "⛶ Выход" : "⛶ Экран";
    if (fsSet) {
      fsSet.textContent = fsActive ? "⛶ Выйти из полного экрана" : "⛶ Во весь экран";
      fsSet.classList.toggle("active", fsActive);
    }
    const splashBtn = document.getElementById("settings-splash-btn");
    if (splashBtn) {
      splashBtn.textContent = state.showSplashOnStart !== false ? "Заставка: ВКЛ" : "Заставка: ВЫКЛ";
      splashBtn.classList.toggle("active", state.showSplashOnStart !== false);
    }
  }

  let splashRaf = null;
  let splashClosing = false;

  function runStartupSplash() {
    const overlay = document.getElementById("startup-splash");
    const fill = document.getElementById("splash-progress-fill");
    const pctEl = document.getElementById("splash-percent-text");
    const statusEl = document.getElementById("splash-status-text");
    if (!overlay || !fill || !pctEl || !statusEl) return;

    if (splashRaf) cancelAnimationFrame(splashRaf);
    splashClosing = false;
    overlay.classList.remove("hidden", "is-closing", "is-visible");
    fill.style.width = "0%";
    pctEl.textContent = "0%";

    const stages = [
      [0.00, "> ЗАГРУЗКА ПРОФИЛЯ: JOPSIS НЕМЕЦКИЙ..."],
      [0.25, `> ПОДКЛЮЧЕНИЕ СЛОВАРЯ И ${window.CHAPTERS_DATA.length} ГЛАВ КУРСА...`],
      [0.55, "> ИНИЦИАЛИЗАЦИЯ ГОЛОСА DE-DE И ТРАНСКРИПЦИИ..."],
      [0.80, "> КАЛИБРОВКА СКАНЕРА ДЗ И ЛОКАЛЬНОГО ИИ..."],
      [0.95, "> СИСТЕМА ГОТОВА. WILLKOMMEN!"]
    ];

    requestAnimationFrame(() => overlay.classList.add("is-visible"));

    const started = performance.now();
    let smooth = 0;

    const finishSplash = () => {
      if (splashClosing) return;
      splashClosing = true;
      if (splashRaf) cancelAnimationFrame(splashRaf);
      overlay.classList.add("is-closing");
      overlay.classList.remove("is-visible");
      setTimeout(() => {
        overlay.classList.add("hidden");
        overlay.classList.remove("is-closing");
      }, 290);
    };

    overlay.onclick = finishSplash;

    function tick(now) {
      if (splashClosing) return;
      const elapsed = (now - started) / 1000;
      const raw = Math.min(1, elapsed / 1.85);
      const eased = 1 - Math.pow(1 - raw, 2.4);
      smooth += (eased - smooth) * 0.22;
      if (eased >= 0.999 && smooth > 0.992) smooth = 1;

      fill.style.width = `${(smooth * 100).toFixed(1)}%`;
      pctEl.textContent = `${Math.round(smooth * 100)}%`;

      let msg = stages[0][1];
      for (const [at, txt] of stages) {
        if (smooth >= at) msg = txt;
      }
      statusEl.textContent = msg;

      if (smooth >= 1) {
        setTimeout(finishSplash, 140);
      } else {
        splashRaf = requestAnimationFrame(tick);
      }
    }

    splashRaf = requestAnimationFrame(tick);
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  function updateTopControls() {
    syncSettingsUI();
  }

  function renderAll() {
    updateTopControls();
    updateDictBadge();
    switchTab(state.activeTab || "learn");
    renderHomeworkSamples();

    const provSel = document.getElementById("ai-provider-select");
    provSel.value = state.aiConfig.provider || "ollama";
    document.getElementById("ai-model-input").value = state.aiConfig.model || "qwen3-vl:4b";
    document.getElementById("ai-key-input").value = state.aiConfig.apiKey || "";
    syncAiInputVisibility();
    probeAiStatus();
  }

  function syncAiInputVisibility() {
    const prov = state.aiConfig.provider;
    document.getElementById("ai-endpoint-group").classList.toggle("hidden", prov === "offline");
    document.getElementById("ai-key-group").classList.toggle("hidden", prov !== "gemini" && prov !== "openai");
  }

  function bindEvents() {
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
    });

    document.querySelectorAll(".subtopic-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeSubtopic = btn.getAttribute("data-subtopic");
        saveState();
        renderLearnTab();
        const sc = document.getElementById("subtopic-content");
        if (sc) sc.scrollTop = 0;
      });
    });

    document.getElementById("skip-chapter-btn").addEventListener("click", () => {
      const chId = state.activeChapterId;
      if (state.skippedChapters[chId]) {
        delete state.skippedChapters[chId];
        showToast("ГЛАВА ВОЗОБНОВЛЕНА", "Глава снова учитывается в обычном порядке.");
      } else {
        state.skippedChapters[chId] = true;
        // Переходим к следующей не пропущенной главе
        const idx = window.CHAPTERS_DATA.findIndex((c) => c.id === chId);
        if (idx >= 0 && idx + 1 < window.CHAPTERS_DATA.length) {
          state.activeChapterId = window.CHAPTERS_DATA[idx + 1].id;
          state.activeSubtopic = "theory";
        }
        showToast("ГЛАВА ПРОПУЩЕНА (SKIPPED)", "Ты всегда можешь вернуться к ней в списке слева.");
      }
      saveState();
      renderLearnTab();
    });

    document.getElementById("fullscreen-btn").addEventListener("click", toggleFullscreen);
    document.getElementById("settings-fullscreen-btn").addEventListener("click", toggleFullscreen);
    document.addEventListener("fullscreenchange", syncSettingsUI);
    document.getElementById("close-app-btn").addEventListener("click", () => {
      saveState();
      if (IS_SERVER && navigator.sendBeacon) {
        navigator.sendBeacon("/api/shutdown");
      }
      window.close();
      showToast("ЗАКРЫТИЕ ОКНА", "Если окно не закрылось автоматически, нажми Alt+F4 или F11.");
    });

    document.getElementById("settings-open-btn").addEventListener("click", () => {
      syncSettingsUI();
      document.getElementById("settings-modal").classList.remove("hidden");
    });
    document.getElementById("settings-close-btn").addEventListener("click", () => {
      document.getElementById("settings-modal").classList.add("hidden");
    });
    document.getElementById("settings-modal").addEventListener("click", (e) => {
      if (e.target.id === "settings-modal") {
        document.getElementById("settings-modal").classList.add("hidden");
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.getElementById("settings-modal").classList.add("hidden");
        document.getElementById("flashcard-modal").classList.add("hidden");
      }
    });

    document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.theme = btn.getAttribute("data-theme-choice");
        saveState();
        syncSettingsUI();
        showToast(
          "ТЕМА ПРИМЕНЕНА",
          state.theme === "calm" ? "Шаблон 2 · Спокойный Дзен" : "Шаблон 1 · Арасака Классик"
        );
      });
    });

    document.querySelectorAll("[data-lang-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.langMode = btn.getAttribute("data-lang-choice");
        saveState();
        syncSettingsUI();
        if (state.activeTab === "dict") renderDictionary();
      });
    });

    document.querySelectorAll("[data-phonetic-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.phoneticMode = btn.getAttribute("data-phonetic-choice");
        saveState();
        syncSettingsUI();
        if (state.activeTab === "dict") renderDictionary();
      });
    });

    document.querySelectorAll("[data-rate-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.ttsRate = Number(btn.getAttribute("data-rate-choice"));
        saveState();
        syncSettingsUI();
        speakGerman("Guten Tag");
      });
    });

    document.getElementById("settings-sfx-btn").addEventListener("click", () => {
      state.sfxEnabled = !state.sfxEnabled;
      saveState();
      syncSettingsUI();
      if (state.sfxEnabled) playSfx("ok");
    });

    document.getElementById("settings-splash-btn").addEventListener("click", () => {
      state.showSplashOnStart = state.showSplashOnStart === false;
      saveState();
      syncSettingsUI();
    });

    document.getElementById("settings-replay-splash-btn").addEventListener("click", () => {
      document.getElementById("settings-modal").classList.add("hidden");
      runStartupSplash();
    });

    // Словарь
    document.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.phoneticMode = btn.getAttribute("data-phonetic");
        saveState();
        renderDictionary();
      });
    });

    document.getElementById("dict-search-input").addEventListener("input", renderDictionary);
    document.getElementById("toggle-bank-btn").addEventListener("click", () => {
      document.getElementById("quick-word-bank").classList.toggle("hidden");
    });

    document.getElementById("add-word-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const wEl = document.getElementById("new-word-de");
      const trEl = document.getElementById("new-word-tr");
      const ruEl = document.getElementById("new-word-ru");
      const ukEl = document.getElementById("new-word-uk");

      const word = wEl.value.trim();
      const ru = ruEl.value.trim();
      const uk = ukEl.value.trim() || ru;
      if (!word || !ru) return;

      const autoTr = window.transcribeGerman(word);
      const customTr = trEl.value.trim();
      const formattedCustom = customTr
        ? (customTr.startsWith("[") ? customTr : `[${customTr}]`)
        : autoTr.ruPhonetic;

      state.dictionary.unshift({
        id: "w_" + Date.now(),
        key: word.toLowerCase(),
        word,
        ipa: autoTr.ipa,
        ruPhonetic: formattedCustom,
        ru,
        uk,
        pos: "личное",
        mastered: false
      });
      saveState();
      flyToDictionary(e.submitter || wEl, word);
      playSfx("word");
      wEl.value = "";
      trEl.value = "";
      ruEl.value = "";
      ukEl.value = "";
      renderDictionary();
    });

    document.getElementById("flashcard-open-btn").addEventListener("click", openFlashcards);
    document.getElementById("flashcard-close-btn").addEventListener("click", () => {
      document.getElementById("flashcard-modal").classList.add("hidden");
      if (state.activeTab === "dict") renderDictionary();
    });
    document.getElementById("flashcard-modal").addEventListener("click", (e) => {
      if (e.target.id === "flashcard-modal") {
        document.getElementById("flashcard-modal").classList.add("hidden");
        if (state.activeTab === "dict") renderDictionary();
      }
    });
    document.querySelectorAll("[data-wk-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        wkState.mode = btn.getAttribute("data-wk-mode");
        wkState.flipped = false;
        wkState.answered = false;
        wkState.currentOptionsFor = null;
        wkState.typeHintChars = 0;
        renderFlashcardStage();
      });
    });
    document.getElementById("wk-deck-select").addEventListener("change", (e) => {
      wkState.deckId = e.target.value;
      startWortKartenDeck(false);
    });
    document.getElementById("wk-dir-btn").addEventListener("click", () => {
      wkState.direction = wkState.direction === "de_ru" ? "ru_de" : "de_ru";
      wkState.answered = false;
      wkState.flipped = false;
      wkState.currentOptionsFor = null;
      renderFlashcardStage();
    });
    document.getElementById("wk-autoaudio-btn").addEventListener("click", () => {
      wkState.autoAudio = !wkState.autoAudio;
      syncWortKartenToolbar();
    });
    document.getElementById("wk-shuffle-btn").addEventListener("click", () => startWortKartenDeck(false));

    // Вкладка 3: Загрузка фото ДЗ
    const dropzone = document.getElementById("hw-dropzone");
    const fileInput = document.getElementById("hw-file-input");

    dropzone.addEventListener("click", (e) => {
      if (e.target.id === "hw-clear-img-btn") return;
      fileInput.click();
    });
    fileInput.addEventListener("change", () => {
      if (fileInput.files && fileInput.files[0]) {
        handleImageSelected(fileInput.files[0]);
      }
    });
    dropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropzone.classList.add("dragover");
    });
    dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
    dropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropzone.classList.remove("dragover");
      const file = e.dataTransfer?.files?.[0];
      if (file && file.type.startsWith("image/")) {
        handleImageSelected(file);
      }
    });
    document.addEventListener("paste", (e) => {
      if (state.activeTab !== "homework") return;
      const items = e.clipboardData?.items || [];
      for (const item of items) {
        if (item.type.startsWith("image/")) {
          const blob = item.getAsFile();
          if (blob) handleImageSelected(blob);
          break;
        }
      }
    });
    document.getElementById("hw-clear-img-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      clearHomeworkImage();
    });

    document.getElementById("hw-analyze-btn").addEventListener("click", runHomeworkAnalyze);
    document.getElementById("hw-hint-btn").addEventListener("click", requestMoreHint);
    document.getElementById("hw-reveal-btn").addEventListener("click", requestFullReveal);
    document.getElementById("hw-reply-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const inp = document.getElementById("hw-reply-input");
      const val = inp.value.trim();
      if (!val) return;
      inp.value = "";
      handleTutorReply(val);
    });

    // Настройки ИИ
    document.getElementById("ai-provider-select").addEventListener("change", (e) => {
      state.aiConfig.provider = e.target.value;
      if (state.aiConfig.provider === "gemini" && state.aiConfig.model.includes("qwen")) {
        state.aiConfig.model = "gemini-2.5-flash";
        document.getElementById("ai-model-input").value = state.aiConfig.model;
      } else if (state.aiConfig.provider === "ollama" && state.aiConfig.model.includes("gemini")) {
        state.aiConfig.model = "qwen3-vl:4b";
        document.getElementById("ai-model-input").value = state.aiConfig.model;
      }
      saveState();
      syncAiInputVisibility();
      probeAiStatus();
    });
    document.getElementById("ai-model-input").addEventListener("input", (e) => {
      state.aiConfig.model = e.target.value;
      saveState();
    });
    document.getElementById("ai-key-input").addEventListener("input", (e) => {
      state.aiConfig.apiKey = e.target.value;
      saveState();
      probeAiStatus();
    });
    document.getElementById("ai-probe-btn").addEventListener("click", probeAiStatus);

    // Обновления и ZIP
    document.getElementById("update-save-url-btn").addEventListener("click", async () => {
      const url = (document.getElementById("update-url-input").value || "").trim();
      const statusEl = document.getElementById("update-status-msg");
      if (!IS_SERVER) {
        showToast("НУЖЕН ЛАУНЧЕР", "Запусти через Start-ArasakaDeutsch.bat для сохранения настроек обновлений.", "crimson");
        return;
      }
      try {
        await fetch("/api/update-config", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ manifestUrl: url })
        });
        if (statusEl) statusEl.textContent = url ? "Ссылка сохранена. Проверяю..." : "Ссылка очищена.";
        if (url) checkForUpdates(false);
      } catch (err) {
        if (statusEl) statusEl.textContent = `Ошибка: ${err.message}`;
      }
    });
    document.getElementById("update-check-btn").addEventListener("click", () => checkForUpdates(false));
    const zipInp = document.getElementById("update-zip-input");
    document.getElementById("update-zip-btn").addEventListener("click", () => zipInp.click());
    zipInp.addEventListener("change", () => {
      if (zipInp.files && zipInp.files[0]) {
        installZipUpdate(zipInp.files[0]);
        zipInp.value = "";
      }
    });
  }

  bindEvents();
  initSeenChaptersNotice();
  renderAll();
  hydrateFromServer();
  loadUpdateConfig();
  setTimeout(() => checkForUpdates(true), 1200);
  if (state.showSplashOnStart !== false) {
    runStartupSplash();
  }
})();
