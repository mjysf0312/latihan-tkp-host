/**
 * KONFIGURASI APLIKASI CAT TKP HOTS
 * Edit nilai di bawah ini langsung di GitHub bila diperlukan.
 */
const CONFIG = {
  EXAM_DURATION_MINUTES: 60,
  PASSING_GRADE: 166,
  STORAGE_KEY: "cat_tkp_hots_state_v2",
  // Tempelkan URL Web App Google Apps Script di sini:
  // Contoh: "https://script.google.com/macros/s/AKfycbxxxxxxxxxxxx/exec"
  GOOGLE_SHEET_WEBAPP_URL: "https://script.google.com/macros/s/AKfycbxD_GzVA2HJvlwwN3DO5jw7sIBXoEKRthG14EsWfBicylZmuGh7gMcUqy9YirahFgjyXQ/exec"
};

let state = {
  participant: { nama: "", kontak: "", instansi: "" },
  currentIndex: 0,
  answers: {},
  doubts: {},
  remainingSeconds: CONFIG.EXAM_DURATION_MINUTES * 60,
  finished: false
};

let timerId = null;
let latestResult = null;

const screens = {
  start: document.getElementById("start-screen"),
  exam: document.getElementById("exam-screen"),
  result: document.getElementById("result-screen")
};

const dom = {
  form: document.getElementById("participant-form"),
  inputNama: document.getElementById("input-nama"),
  inputKontak: document.getElementById("input-kontak"),
  inputInstansi: document.getElementById("input-instansi"),
  headerParticipant: document.getElementById("header-participant"),
  progressText: document.getElementById("progress-text"),
  progressPct: document.getElementById("progress-pct"),
  progressBarFill: document.getElementById("progress-bar-fill"),
  timerBox: document.getElementById("timer-box"),
  qNumberBadge: document.getElementById("q-number-badge"),
  qAspekBadge: document.getElementById("q-aspek-badge"),
  questionText: document.getElementById("question-text"),
  optionsContainer: document.getElementById("options-container"),
  questionGrid: document.getElementById("question-grid"),
  doubtCounter: document.getElementById("doubt-counter"),
  btnPrev: document.getElementById("btn-prev"),
  btnNext: document.getElementById("btn-next"),
  btnDoubt: document.getElementById("btn-doubt"),
  btnFinishTop: document.getElementById("btn-finish-top"),
  btnFinishSide: document.getElementById("btn-finish-side"),
  modal: document.getElementById("confirm-modal"),
  confirmMessage: document.getElementById("confirm-message"),
  btnCancelFinish: document.getElementById("btn-cancel-finish"),
  btnConfirmFinish: document.getElementById("btn-confirm-finish"),
  resNama: document.getElementById("res-nama"),
  resMeta: document.getElementById("res-meta"),
  resScore: document.getElementById("res-score"),
  resStatusBadge: document.getElementById("res-status-badge"),
  sheetSyncStatus: document.getElementById("sheet-sync-status"),
  aspekBreakdown: document.getElementById("aspek-breakdown"),
  reviewList: document.getElementById("review-list"),
  filterAspek: document.getElementById("filter-aspek"),
  btnDownloadPdf: document.getElementById("btn-download-pdf"),
  btnRetry: document.getElementById("btn-retry")
};

function switchScreen(name) {
  Object.values(screens).forEach((el) => el.classList.remove("active"));
  screens[name].classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function persistState() {
  localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(state));
}

function boot() {
  const raw = localStorage.getItem(CONFIG.STORAGE_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && !parsed.finished && parsed.participant?.nama) {
        state = parsed;
        enterExam();
        return;
      }
    } catch (_) {
      localStorage.removeItem(CONFIG.STORAGE_KEY);
    }
  }
  switchScreen("start");
}

const startErrorBox = document.getElementById("start-error-box");

function showStartError(msg) {
  if (!startErrorBox) {
    alert(msg);
    return;
  }
  startErrorBox.textContent = msg;
  startErrorBox.classList.remove("hidden");
}

function clearStartError() {
  if (startErrorBox) {
    startErrorBox.textContent = "";
    startErrorBox.classList.add("hidden");
  }
}

dom.form.addEventListener("submit", (e) => {
  e.preventDefault();
  clearStartError();

  if (typeof TKP_QUESTIONS === "undefined" || !Array.isArray(TKP_QUESTIONS) || TKP_QUESTIONS.length === 0) {
    showStartError(
      "Bank soal (questions.js) belum terbaca oleh browser. Pastikan file questions.js sudah ter-upload di folder utama GitHub dan lakukan Hard Refresh (Ctrl+F5 / Cmd+Shift+R)."
    );
    return;
  }

  try {
    state = {
      participant: {
        nama: dom.inputNama.value.trim(),
        kontak: dom.inputKontak.value.trim(),
        instansi: dom.inputInstansi.value.trim() || "-"
      },
      currentIndex: 0,
      answers: {},
      doubts: {},
      remainingSeconds: CONFIG.EXAM_DURATION_MINUTES * 60,
      finished: false
    };
    persistState();
    enterExam();
  } catch (err) {
    showStartError("Terjadi kendala saat memulai ujian: " + (err && err.message ? err.message : String(err)));
  }
});

function enterExam() {
  dom.headerParticipant.textContent = state.participant.nama;
  switchScreen("exam");
  buildGrid();
  renderQuestion();
  refreshProgress();
  runTimer();
}

function runTimer() {
  clearInterval(timerId);
  paintTimer();
  timerId = setInterval(() => {
    state.remainingSeconds -= 1;
    if (state.remainingSeconds <= 0) {
      state.remainingSeconds = 0;
      paintTimer();
      clearInterval(timerId);
      completeExam(true);
      return;
    }
    paintTimer();
    if (state.remainingSeconds % 5 === 0) persistState();
  }, 1000);
}

function paintTimer() {
  const m = Math.floor(state.remainingSeconds / 60);
  const s = state.remainingSeconds % 60;
  dom.timerBox.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  dom.timerBox.classList.toggle("is-critical", state.remainingSeconds <= 300);
}

function selectOption(questionId, label) {
  state.answers[questionId] = label;
  persistState();
  renderQuestion();
  refreshProgress();
}

function renderQuestion() {
  const q = TKP_QUESTIONS[state.currentIndex];
  dom.qNumberBadge.textContent = `Soal ${state.currentIndex + 1} / ${TKP_QUESTIONS.length}`;
  dom.qAspekBadge.textContent = q.aspek;
  dom.questionText.textContent = q.soal;

  const picked = state.answers[q.id] || null;
  dom.optionsContainer.innerHTML = "";

  q.opsi.forEach((opt) => {
    const row = document.createElement("div");
    row.className = "opt-row" + (picked === opt.label ? " is-selected" : "");
    row.setAttribute("role", "radio");
    row.setAttribute("aria-checked", String(picked === opt.label));
    row.tabIndex = 0;

    row.innerHTML = `
      <span class="opt-key">${opt.label}</span>
      <span class="opt-copy">${opt.text}</span>
    `;
    const choose = () => selectOption(q.id, opt.label);
    row.addEventListener("click", choose);
    row.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        choose();
      }
    });
    dom.optionsContainer.appendChild(row);
  });

  const isDoubt = Boolean(state.doubts[q.id]);
  dom.btnDoubt.classList.toggle("is-active", isDoubt);
  dom.btnDoubt.textContent = isDoubt ? "Ragu-ragu (Aktif)" : "Ragu-ragu";

  dom.btnPrev.disabled = state.currentIndex === 0;
  dom.btnNext.textContent = state.currentIndex === TKP_QUESTIONS.length - 1 ? "Selesai ✓" : "Selanjutnya →";
  syncGridStates();
}

function buildGrid() {
  dom.questionGrid.innerHTML = "";
  TKP_QUESTIONS.forEach((_, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "num-btn";
    btn.textContent = idx + 1;
    btn.addEventListener("click", () => {
      state.currentIndex = idx;
      persistState();
      renderQuestion();
    });
    dom.questionGrid.appendChild(btn);
  });
  syncGridStates();
}

function syncGridStates() {
  const btns = dom.questionGrid.querySelectorAll(".num-btn");
  btns.forEach((btn, idx) => {
    const q = TKP_QUESTIONS[idx];
    btn.className = "num-btn";
    if (state.doubts[q.id]) btn.classList.add("is-doubt");
    else if (state.answers[q.id]) btn.classList.add("is-answered");
    if (idx === state.currentIndex) btn.classList.add("is-current");
  });
  dom.doubtCounter.textContent = `${Object.keys(state.doubts).length} ragu`;
}

function refreshProgress() {
  const ans = Object.keys(state.answers).length;
  const total = TKP_QUESTIONS.length;
  const pct = Math.round((ans / total) * 100);
  dom.progressText.textContent = `${ans} / ${total} Terjawab`;
  dom.progressPct.textContent = `${pct}%`;
  dom.progressBarFill.style.width = `${pct}%`;
}

// Pintasan keyboard saat di layar ujian
document.addEventListener("keydown", (e) => {
  if (!screens.exam.classList.contains("active")) return;
  if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;

  const q = TKP_QUESTIONS[state.currentIndex];
  const keyMap = { a: "A", b: "B", c: "C", d: "D", e: "E", "1": "A", "2": "B", "3": "C", "4": "D", "5": "E" };
  const mapped = keyMap[e.key.toLowerCase()];
  if (mapped && q) {
    selectOption(q.id, mapped);
  } else if (e.key === "ArrowRight" && state.currentIndex < TKP_QUESTIONS.length - 1) {
    state.currentIndex += 1;
    persistState();
    renderQuestion();
  } else if (e.key === "ArrowLeft" && state.currentIndex > 0) {
    state.currentIndex -= 1;
    persistState();
    renderQuestion();
  }
});

dom.btnPrev.addEventListener("click", () => {
  if (state.currentIndex > 0) {
    state.currentIndex -= 1;
    persistState();
    renderQuestion();
  }
});

dom.btnNext.addEventListener("click", () => {
  if (state.currentIndex < TKP_QUESTIONS.length - 1) {
    state.currentIndex += 1;
    persistState();
    renderQuestion();
  } else {
    showFinishModal();
  }
});

dom.btnDoubt.addEventListener("click", () => {
  const q = TKP_QUESTIONS[state.currentIndex];
  if (state.doubts[q.id]) delete state.doubts[q.id];
  else state.doubts[q.id] = true;
  persistState();
  renderQuestion();
});

function showFinishModal() {
  const answered = Object.keys(state.answers).length;
  const kosong = TKP_QUESTIONS.length - answered;
  const ragu = Object.keys(state.doubts).length;
  let text = `Terjawab ${answered} dari ${TKP_QUESTIONS.length} soal.`;
  if (kosong > 0) text += ` ${kosong} soal kosong (skor 0).`;
  if (ragu > 0) text += ` ${ragu} soal masih ditandai ragu-ragu.`;
  text += " Yakin ingin mengumpulkan jawaban?";
  dom.confirmMessage.textContent = text;
  dom.modal.classList.remove("hidden");
}

dom.btnFinishTop.addEventListener("click", showFinishModal);
dom.btnFinishSide.addEventListener("click", showFinishModal);
dom.btnCancelFinish.addEventListener("click", () => dom.modal.classList.add("hidden"));
dom.btnConfirmFinish.addEventListener("click", () => {
  dom.modal.classList.add("hidden");
  completeExam(false);
});

function completeExam(autoSubmitted) {
  clearInterval(timerId);
  state.finished = true;
  localStorage.removeItem(CONFIG.STORAGE_KEY);

  const elapsed = CONFIG.EXAM_DURATION_MINUTES * 60 - state.remainingSeconds;
  const durasi = `${Math.floor(elapsed / 60)}m ${elapsed % 60}d`;

  let totalScore = 0;
  let answeredCount = 0;
  const aspekStats = {};

  const details = TKP_QUESTIONS.map((q) => {
    if (!aspekStats[q.aspek]) aspekStats[q.aspek] = { score: 0, maxScore: 0, count: 0 };
    aspekStats[q.aspek].maxScore += 5;
    aspekStats[q.aspek].count += 1;

    const userLabel = state.answers[q.id] || null;
    const userOpt = q.opsi.find((o) => o.label === userLabel) || null;
    const bestOpt = q.opsi.find((o) => o.skor === 5);
    const earned = userOpt ? userOpt.skor : 0;

    if (userOpt) answeredCount += 1;
    totalScore += earned;
    aspekStats[q.aspek].score += earned;

    return { ...q, userLabel, userOpt, bestOpt, earned };
  });

  const passed = totalScore >= CONFIG.PASSING_GRADE;
  latestResult = {
    participant: state.participant,
    totalScore,
    maxScore: TKP_QUESTIONS.length * 5,
    passed,
    statusText: passed ? "MEMENUHI PASSING GRADE" : "BELUM MEMENUHI PASSING GRADE",
    answeredCount,
    durasi,
    timestamp: new Date().toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" }),
    autoSubmitted,
    aspekStats,
    details
  };

  renderResult(latestResult);
  pushToGoogleSheet(latestResult);
}

function renderResult(res) {
  switchScreen("result");
  dom.resNama.textContent = res.participant.nama;
  dom.resMeta.textContent = `${res.participant.kontak} • Instansi: ${res.participant.instansi} • Durasi: ${res.durasi} • ${res.timestamp}`;
  dom.resScore.textContent = res.totalScore;
  dom.resStatusBadge.textContent = `${res.statusText} (PG ${CONFIG.PASSING_GRADE})`;
  dom.resStatusBadge.className = "badge-status " + (res.passed ? "st-pass" : "st-fail");

  dom.aspekBreakdown.innerHTML = "";
  Object.entries(res.aspekStats).forEach(([aspek, st]) => {
    const pct = Math.round((st.score / st.maxScore) * 100);
    const div = document.createElement("div");
    div.className = "aspek-box";
    div.innerHTML = `
      <div class="aspek-box-top"><span>${aspek}</span><span>${st.score}/${st.maxScore} (${pct}%)</span></div>
      <div class="bar-bg"><div class="bar-val" style="width:${pct}%"></div></div>
    `;
    dom.aspekBreakdown.appendChild(div);
  });

  dom.filterAspek.value = "ALL";
  renderReview("ALL");
}

function renderReview(filter) {
  if (!latestResult) return;
  dom.reviewList.innerHTML = "";
  const list = filter === "ALL" ? latestResult.details : latestResult.details.filter((d) => d.aspek === filter);

  list.forEach((item) => {
    const pillCls = item.earned === 5 ? "pts-5" : item.earned >= 3 ? "pts-mid" : "pts-low";
    const optsHtml = item.opsi.map((opt) => {
      const cls = [
        "rev-opt",
        opt.skor === 5 ? "is-best" : "",
        item.userLabel === opt.label ? "is-picked" : ""
      ].filter(Boolean).join(" ");
      const flags = [
        item.userLabel === opt.label ? "Pilihan Anda" : "",
        opt.skor === 5 ? "Skor Maksimal" : ""
      ].filter(Boolean).join(" • ");
      return `<div class="${cls}"><strong>${opt.label} (Skor ${opt.skor})</strong>${flags ? ` — <em>${flags}</em>` : ""}<br/>${opt.text}</div>`;
    }).join("");

    const card = document.createElement("div");
    card.className = "review-card";
    card.innerHTML = `
      <div class="review-card-head">
        <div><strong>No. ${item.id}</strong> <span class="aspek-chip">${item.aspek}</span></div>
        <span class="pts-pill ${pillCls}">Skor: ${item.earned} / 5</span>
      </div>
      <p class="review-stem">${item.soal}</p>
      <div>${optsHtml}</div>
      <div class="rev-note"><strong>Pembahasan:</strong> ${item.pembahasan}</div>
    `;
    dom.reviewList.appendChild(card);
  });
}

dom.filterAspek.addEventListener("change", (e) => renderReview(e.target.value));
dom.btnRetry.addEventListener("click", () => {
  localStorage.removeItem(CONFIG.STORAGE_KEY);
  switchScreen("start");
});

async function pushToGoogleSheet(res) {
  if (!CONFIG.GOOGLE_SHEET_WEBAPP_URL) {
    dom.sheetSyncStatus.className = "sync-note sync-warn";
    dom.sheetSyncStatus.textContent =
      "Google Sheets belum terhubung (URL di CONFIG.GOOGLE_SHEET_WEBAPP_URL masih kosong). Pembahasan PDF tetap bisa diunduh.";
    return;
  }

  const payload = {
    timestamp: res.timestamp,
    nama: res.participant.nama,
    kontak: res.participant.kontak,
    instansi: res.participant.instansi,
    totalScore: res.totalScore,
    status: res.statusText,
    terjawab: `${res.answeredCount}/45`,
    durasi: res.durasi,
    pelayananPublik: res.aspekStats["Pelayanan Publik"]?.score ?? 0,
    jejaringKerja: res.aspekStats["Jejaring Kerja"]?.score ?? 0,
    sosialBudaya: res.aspekStats["Sosial Budaya"]?.score ?? 0,
    tik: res.aspekStats["TIK"]?.score ?? 0,
    profesionalisme: res.aspekStats["Profesionalisme"]?.score ?? 0,
    antiRadikalisme: res.aspekStats["Anti Radikalisme"]?.score ?? 0
  };

  try {
    await fetch(CONFIG.GOOGLE_SHEET_WEBAPP_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    dom.sheetSyncStatus.className = "sync-note sync-ok";
    dom.sheetSyncStatus.textContent = "Nilai berhasil dikirim dan direkap ke Google Sheets.";
  } catch (err) {
    dom.sheetSyncStatus.className = "sync-note sync-warn";
    dom.sheetSyncStatus.textContent = "Pengiriman ke Google Sheets gagal. Cek URL Web App atau koneksi internet.";
    console.error(err);
  }
}

dom.btnDownloadPdf.addEventListener("click", () => {
  if (latestResult) exportResultPdf(latestResult);
});

function exportResultPdf(res) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const w = doc.internal.pageSize.getWidth();

  doc.setFillColor(30, 64, 175);
  doc.rect(0, 0, w, 28, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("PEMBAHASAN SIMULASI CAT TKP HOTS (45 SOAL)", w / 2, 12, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.text("Ringkasan Skor 6 Aspek BKN, Bobot Opsi (1-5), & Pembahasan Lengkap", w / 2, 20, { align: "center" });

  doc.setTextColor(15, 23, 42);
  doc.autoTable({
    startY: 35,
    theme: "grid",
    styles: { fontSize: 9, cellPadding: 3 },
    headStyles: { fillColor: [241, 245, 249], textColor: [30, 64, 175], fontStyle: "bold" },
    head: [["Peserta", "Ringkasan Nilai"]],
    body: [[
      `Nama: ${res.participant.nama}
Kontak: ${res.participant.kontak}
Instansi: ${res.participant.instansi}
Waktu: ${res.timestamp}`,
      `Skor: ${res.totalScore} / ${res.maxScore}
Passing Grade: ${CONFIG.PASSING_GRADE}
Status: ${res.statusText}
Terjawab: ${res.answeredCount}/45 (${res.durasi})`
    ]]
  });

  const aspectBody = Object.entries(res.aspekStats).map(([aspek, st]) => {
    const pct = Math.round((st.score / st.maxScore) * 100);
    return [aspek, `${st.count}`, `${st.score} / ${st.maxScore}`, `${pct}%`];
  });

  doc.autoTable({
    startY: doc.lastAutoTable.finalY + 6,
    theme: "striped",
    styles: { fontSize: 8.8, cellPadding: 2.6 },
    headStyles: { fillColor: [30, 64, 175], textColor: 255, fontStyle: "bold" },
    head: [["Aspek TKP", "Soal", "Skor", "Persentase"]],
    body: aspectBody
  });

  const detailBody = res.details.map((it) => {
    const pickedStr = it.userOpt ? `${it.userOpt.label} (Skor ${it.userOpt.skor})` : "Kosong (Skor 0)";
    const opsiStr = it.opsi.map((o) => `${o.label} [${o.skor}]: ${o.text}`).join("
");
    return [
      String(it.id),
      `[${it.aspek}]
${it.soal}

Opsi & Bobot:
${opsiStr}

Jawaban Anda: ${pickedStr} | Terbaik: ${it.bestOpt.label} (Skor 5)
Pembahasan: ${it.pembahasan}`
    ];
  });

  doc.autoTable({
    startY: doc.lastAutoTable.finalY + 8,
    theme: "grid",
    styles: { fontSize: 8.3, cellPadding: 3, overflow: "linebreak", valign: "top" },
    columnStyles: { 0: { cellWidth: 11, halign: "center", fontStyle: "bold" }, 1: { cellWidth: "auto" } },
    headStyles: { fillColor: [30, 64, 175], textColor: 255, fontStyle: "bold" },
    head: [["No", "Soal, Opsi & Bobot Skor, serta Pembahasan"]],
    body: detailBody,
    didDrawPage: (data) => {
      const totalPages = doc.internal.getNumberOfPages();
      doc.setFontSize(8);
      doc.setTextColor(100);
      doc.text(`Hal. ${data.pageNumber} / ${totalPages}`, w / 2, doc.internal.pageSize.getHeight() - 7, { align: "center" });
    }
  });

  const slug = res.participant.nama.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 24) || "Peserta";
  doc.save(`Pembahasan_TKP_HOTS_${slug}.pdf`);
}

boot();
