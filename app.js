const STORAGE_KEY = "nhatt07_language_hub_v1";

const DEFAULT_LESSONS = [
  { id: 1, title: "Bài 1: Xin chào", hanzi: "你好", date: "T7 26/12/2026", focus: "Thanh mẫu, vận mẫu & 4 thanh điệu" },
  { id: 2, title: "Bài 2: Tiếng Hán không khó lắm", hanzi: "汉语不太难", date: "T3 29/12/2026", focus: "Thanh nhẹ, biến điệu thanh 3" },
  { id: 3, title: "Bài 3: Ngày mai gặp", hanzi: "明天见", date: "T7 02/01/2027", focus: "Phát âm nhóm j, q, x" },
  { id: 4, title: "Bài 4: Bạn đi đâu đấy?", hanzi: "你去哪儿", date: "T3 05/01/2027", focus: "Phát âm nhóm z, c, s" },
  { id: 5, title: "Bài 5: Đây là thầy Vương", hanzi: "这是王老师", date: "T7 09/01/2027", focus: "Phát âm nhóm zh, ch, sh, r" },
  { id: 6, title: "Bài 6: Tôi học tiếng Hán", hanzi: "我学习汉语", date: "T3 12/01/2027", focus: "Giới thiệu tên, quốc tịch" },
  { id: 7, title: "Bài 7: Bạn ăn gì?", hanzi: "你吃什么", date: "T7 16/01/2027", focus: "Gọi món ăn, đồ uống" },
  { id: 8, title: "Bài 8: Một cân táo bao nhiêu tiền?", hanzi: "苹果一斤多少钱", date: "T3 19/01/2027", focus: "Số đếm, tiền tệ, mua bán" },
  { id: 9, title: "Bài 9: Tôi đổi nhân dân tệ", hanzi: "我换人民币", date: "T7 23/01/2027", focus: "Giao dịch cơ bản" },
  { id: 10, title: "Bài 10: Ông ấy sống ở đâu?", hanzi: "他住哪儿", date: "T3 16/02/2027", focus: "Địa chỉ, số điện thoại" },
  { id: 11, title: "Bài 11: Chúng tôi đều là lưu học sinh", hanzi: "我们都是留学生", date: "T7 20/02/2027", focus: "Phó từ 都 / 也" },
  { id: 12, title: "Bài 12: Bạn học ở đâu?", hanzi: "你在哪儿学习", date: "T3 23/02/2027", focus: "Giới từ 在, câu hỏi 呢" },
  { id: 13, title: "Bài 13: Đây không phải thuốc Đông y", hanzi: "这不是中药", date: "T7 27/02/2027", focus: "Câu định ngữ với 的" },
  { id: 14, title: "Bài 14: Xe của bạn mới hay cũ?", hanzi: "你的车是新的还是旧的", date: "T3 09/03/2027", focus: "Câu hỏi lựa chọn 还是" },
  { id: 15, title: "Bài 15: Công ty bạn có bao nhiêu NV?", hanzi: "你们公司有多少职员", date: "T7 13/03/2027", focus: "Lượng từ, chữ 有" },
  { id: 16, title: "Tổng ôn Hán Ngữ Q1 + Đề HSK 1", hanzi: "总复习", date: "T3 16/03/2027", focus: "Ôn toàn bộ 15 bài & làm thử 1 đề HSK 1" }
];

const DEFAULT_FLASHCARDS = [
  { id: "c1", hanzi: "你好", pinyin: "nǐ hǎo", meaning: "Xin chào", lesson: "Bài 1", note: "Biến điệu 2 thanh 3 → ní hǎo", known: false },
  { id: "c2", hanzi: "好", pinyin: "hǎo", meaning: "Tốt, khỏe, ngon", lesson: "Bài 1", note: "Bộ Nữ (女) + Tử (子)", known: false },
  { id: "c3", hanzi: "忙", pinyin: "máng", meaning: "Bận rộn", lesson: "Bài 2", note: "Thanh 2 (đi lên)", known: false },
  { id: "c4", hanzi: "汉语", pinyin: "Hànyǔ", meaning: "Tiếng Hán", lesson: "Bài 2", note: "Hàn (thanh 4) + yǔ (thanh 3)", known: false },
  { id: "c5", hanzi: "难", pinyin: "nán", meaning: "Khó", lesson: "Bài 2", note: "不太难 = không khó lắm", known: false },
  { id: "c6", hanzi: "明天见", pinyin: "míngtiān jiàn", meaning: "Ngày mai gặp lại", lesson: "Bài 3", note: "明天 (ngày mai) + 见 (gặp)", known: false },
  { id: "c7", hanzi: "谢谢", pinyin: "xièxie", meaning: "Cảm ơn", lesson: "Bài 3", note: "Âm thứ 2 đọc thanh nhẹ", known: false },
  { id: "c8", hanzi: "学习", pinyin: "xuéxí", meaning: "Học tập", lesson: "Bài 6", note: "我学习汉语 = Tôi học tiếng Hán", known: false }
];

const DEFAULT_EN_VOCAB = [
  { id: "e1", term: "namespace", meaning: "Không gian tên cô lập tài nguyên trong Linux kernel", example: "Containers use Linux namespaces to isolate processes and networks." },
  { id: "e2", term: "cgroup (control group)", meaning: "Cơ chế giới hạn CPU, RAM, I/O cho nhóm tiến trình", example: "Kubernetes relies on cgroups to enforce pod resource limits." },
  { id: "e3", term: "socket", meaning: "Điểm cuối (endpoint) giao tiếp mạng giữa 2 tiến trình", example: "Use `ss -tulnp` to inspect listening TCP/UDP sockets." }
];

const WEEK_SCHEDULE = [
  { dayIdx: 1, label: "Thứ 2", slots: ["19:00–19:35 · Trung (35p): Pinyin & Flashcard"] },
  { dayIdx: 2, label: "Thứ 3", slots: ["15:25–17:55 · Trung (Ca 4): Học bài mới"] },
  { dayIdx: 3, label: "Thứ 4", slots: ["19:00–19:35 · Trung (35p): Pinyin & Viết chữ"] },
  { dayIdx: 4, label: "Thứ 5", slots: ["15:25–17:55 · Tiếng Anh IT/Net", "19:15–19:50 · Trung (35p)"] },
  { dayIdx: 5, label: "Thứ 6", slots: ["19:00–19:35 · Trung (35p): Nghe & Flashcard"] },
  { dayIdx: 6, label: "Thứ 7", slots: ["15:25–17:55 · Trung (Ca 4): Học bài mới"] },
  { dayIdx: 0, label: "Chủ nhật", slots: ["14:00–15:15 · Tổng ôn Tiếng Trung tuần"] }
];

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        progress: parsed.progress || {},
        notes: parsed.notes || {},
        flashcards: Array.isArray(parsed.flashcards) && parsed.flashcards.length ? parsed.flashcards : DEFAULT_FLASHCARDS,
        enVocab: Array.isArray(parsed.enVocab) ? parsed.enVocab : DEFAULT_EN_VOCAB,
        dark: Boolean(parsed.dark)
      };
    }
  } catch (e) {
    console.warn("Could not load saved state:", e);
  }
  return {
    progress: {},
    notes: {},
    flashcards: DEFAULT_FLASHCARDS,
    enVocab: DEFAULT_EN_VOCAB,
    dark: false
  };
}

let state = loadState();
let currentFilter = "all";
let currentCardIdx = 0;
let activeNoteLessonId = null;

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function isLessonDone(id) {
  const p = state.progress[id];
  return Boolean(p && p.video && p.vocab && p.practice);
}

/* ---------- Navigation & Theme ---------- */
document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

function applyTheme() {
  document.body.classList.toggle("dark", state.dark);
  document.getElementById("themeToggle").textContent = state.dark ? "☀️ Chế độ sáng" : "🌙 Chế độ tối";
}

document.getElementById("themeToggle").addEventListener("click", () => {
  state.dark = !state.dark;
  saveState();
  applyTheme();
});

/* ---------- Dashboard ---------- */
function renderDashboard() {
  const today = new Date();
  const dayIdx = today.getDay();
  const todayObj = WEEK_SCHEDULE.find((d) => d.dayIdx === dayIdx);
  document.getElementById("todaySubtitle").textContent =
    `${todayObj ? todayObj.label : "Hôm nay"} (${today.toLocaleDateString("vi-VN")}) — ${todayObj ? todayObj.slots.join(" · ") : ""}`;

  const doneCount = DEFAULT_LESSONS.filter((l) => isLessonDone(l.id)).length;
  const pct = Math.round((doneCount / DEFAULT_LESSONS.length) * 100);
  document.getElementById("zhDoneCount").textContent = `${doneCount} / ${DEFAULT_LESSONS.length} buổi`;
  document.getElementById("zhPercent").textContent = `${pct}%`;
  document.getElementById("zhProgressBar").style.width = `${pct}%`;

  const next = DEFAULT_LESSONS.find((l) => !isLessonDone(l.id));
  document.getElementById("zhNextLesson").textContent = next
    ? `Tiếp theo: ${next.title} (${next.hanzi}) · ${next.date}`
    : "Chúc mừng! Bạn đã hoàn thành toàn bộ Hán Ngữ Quyển 1 🎉";

  document.getElementById("enVocabCount").textContent = `${state.enVocab.length} thuật ngữ`;
  document.getElementById("enCountBadge").textContent = `${state.enVocab.length} từ`;

  const knownCount = state.flashcards.filter((c) => c.known).length;
  const fcPct = state.flashcards.length ? Math.round((knownCount / state.flashcards.length) * 100) : 0;
  document.getElementById("fcCount").textContent = `${state.flashcards.length} thẻ`;
  document.getElementById("fcMasteredPct").textContent = `${fcPct}% thuộc`;

  const weekGrid = document.getElementById("weekGrid");
  weekGrid.innerHTML = WEEK_SCHEDULE.map((d) => `
    <div class="day-card ${d.dayIdx === dayIdx ? "today" : ""}">
      <div class="day-name">${d.label}${d.dayIdx === dayIdx ? " · Hôm nay" : ""}</div>
      ${d.slots.map((s) => `<div class="day-slot">${s}</div>`).join("")}
    </div>
  `).join("");
}

/* ---------- Chinese Lessons ---------- */
function renderLessons() {
  const list = document.getElementById("lessonList");
  const filtered = DEFAULT_LESSONS.filter((l) => {
    const done = isLessonDone(l.id);
    if (currentFilter === "done") return done;
    if (currentFilter === "todo") return !done;
    return true;
  });

  if (!filtered.length) {
    list.innerHTML = `<div class="card muted">Không có bài học nào trong bộ lọc này.</div>`;
    return;
  }

  list.innerHTML = filtered.map((l) => {
    const p = state.progress[l.id] || { video: false, vocab: false, practice: false };
    const done = p.video && p.vocab && p.practice;
    const hasNote = Boolean(state.notes[l.id] && state.notes[l.id].trim());
    return `
      <div class="lesson-card ${done ? "completed" : ""}">
        <div class="lesson-info">
          <div class="lesson-title">
            <span>${l.title}</span>
            <span class="lesson-hanzi">${l.hanzi}</span>
            ${done ? '<span class="tag tag-ok">Xong</span>' : ""}
          </div>
          <div class="lesson-meta">${l.date} · ${l.focus}</div>
        </div>
        <div class="lesson-checks">
          <label class="check-item"><input type="checkbox" data-id="${l.id}" data-key="video" ${p.video ? "checked" : ""}/> Video</label>
          <label class="check-item"><input type="checkbox" data-id="${l.id}" data-key="vocab" ${p.vocab ? "checked" : ""}/> Từ vựng & Viết</label>
          <label class="check-item"><input type="checkbox" data-id="${l.id}" data-key="practice" ${p.practice ? "checked" : ""}/> Bài tập & Nghe</label>
          <button class="btn btn-outline btn-xs" data-note-id="${l.id}">${hasNote ? "📝 Xem ghi chú" : "+ Ghi chú"}</button>
        </div>
      </div>
    `;
  }).join("");

  list.querySelectorAll("input[type='checkbox']").forEach((cb) => {
    cb.addEventListener("change", () => {
      const id = Number(cb.dataset.id);
      const key = cb.dataset.key;
      if (!state.progress[id]) state.progress[id] = { video: false, vocab: false, practice: false };
      state.progress[id][key] = cb.checked;
      saveState();
      renderLessons();
      renderDashboard();
    });
  });

  list.querySelectorAll("[data-note-id]").forEach((btn) => {
    btn.addEventListener("click", () => openNoteModal(Number(btn.dataset.noteId)));
  });
}

document.querySelectorAll("[data-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-filter]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderLessons();
  });
});

/* ---------- Lesson Notes Modal ---------- */
const noteModal = document.getElementById("noteModal");
function openNoteModal(id) {
  activeNoteLessonId = id;
  const lesson = DEFAULT_LESSONS.find((l) => l.id === id);
  document.getElementById("noteModalTitle").textContent = `${lesson.title} (${lesson.hanzi})`;
  document.getElementById("noteModalSub").textContent = `${lesson.date} · ${lesson.focus}`;
  document.getElementById("noteTextarea").value = state.notes[id] || "";
  noteModal.classList.remove("hidden");
}
function closeNoteModal() {
  noteModal.classList.add("hidden");
  activeNoteLessonId = null;
}
document.getElementById("closeNoteModal").addEventListener("click", closeNoteModal);
document.getElementById("cancelNoteBtn").addEventListener("click", closeNoteModal);
document.getElementById("saveNoteBtn").addEventListener("click", () => {
  if (activeNoteLessonId !== null) {
    state.notes[activeNoteLessonId] = document.getElementById("noteTextarea").value;
    saveState();
    renderLessons();
  }
  closeNoteModal();
});

/* ---------- Flashcards ---------- */
const flashcardEl = document.getElementById("flashcard");

function renderFlashcard() {
  if (!state.flashcards.length) return;
  if (currentCardIdx >= state.flashcards.length) currentCardIdx = 0;
  if (currentCardIdx < 0) currentCardIdx = state.flashcards.length - 1;
  const card = state.flashcards[currentCardIdx];
  flashcardEl.classList.remove("flipped");
  document.getElementById("fcLessonTag").textContent = `${card.lesson}${card.known ? " · Đã thuộc ✓" : ""}`;
  document.getElementById("fcHanzi").textContent = card.hanzi;
  document.getElementById("fcPinyin").textContent = card.pinyin;
  document.getElementById("fcMeaning").textContent = card.meaning;
  document.getElementById("fcNote").textContent = card.note || "";
  document.getElementById("fcMarkKnown").textContent = card.known ? "↺ Học lại" : "✓ Đã thuộc";
  document.getElementById("fcCounter").textContent = `Thẻ ${currentCardIdx + 1} / ${state.flashcards.length}`;
}

flashcardEl.addEventListener("click", () => flashcardEl.classList.toggle("flipped"));
document.getElementById("fcPrev").addEventListener("click", () => { currentCardIdx--; renderFlashcard(); });
document.getElementById("fcNext").addEventListener("click", () => { currentCardIdx++; renderFlashcard(); });
document.getElementById("fcMarkKnown").addEventListener("click", () => {
  const card = state.flashcards[currentCardIdx];
  if (!card) return;
  card.known = !card.known;
  saveState();
  renderFlashcard();
  renderDashboard();
});
document.getElementById("fcSpeak").addEventListener("click", () => {
  const card = state.flashcards[currentCardIdx];
  if (!card || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(card.hanzi);
  utter.lang = "zh-CN";
  utter.rate = 0.85;
  window.speechSynthesis.speak(utter);
});

const addCardBox = document.getElementById("addCardBox");
document.getElementById("openAddCardBtn").addEventListener("click", () => addCardBox.classList.toggle("hidden"));
document.getElementById("cancelAddCard").addEventListener("click", () => addCardBox.classList.add("hidden"));
document.getElementById("addCardForm").addEventListener("submit", (e) => {
  e.preventDefault();
  state.flashcards.push({
    id: "c_" + Date.now(),
    hanzi: document.getElementById("newHanzi").value.trim(),
    pinyin: document.getElementById("newPinyin").value.trim(),
    meaning: document.getElementById("newMeaning").value.trim(),
    lesson: document.getElementById("newLesson").value.trim() || "Tự thêm",
    note: document.getElementById("newNote").value.trim(),
    known: false
  });
  saveState();
  e.target.reset();
  addCardBox.classList.add("hidden");
  currentCardIdx = state.flashcards.length - 1;
  renderFlashcard();
  renderDashboard();
});

/* ---------- English IT Vocab ---------- */
function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

function renderEnglish(query = "") {
  const q = query.trim().toLowerCase();
  const items = state.enVocab.filter(
    (v) => !q || v.term.toLowerCase().includes(q) || v.meaning.toLowerCase().includes(q)
  );
  const el = document.getElementById("enList");
  if (!items.length) {
    el.innerHTML = `<p class="muted small">Chưa có thuật ngữ phù hợp.</p>`;
    return;
  }
  el.innerHTML = items.map((v) => `
    <div class="en-item">
      <div>
        <div class="en-term">${escapeHtml(v.term)}</div>
        <div>${escapeHtml(v.meaning)}</div>
        ${v.example ? `<div class="muted small"><em>${escapeHtml(v.example)}</em></div>` : ""}
      </div>
      <button class="btn btn-ghost btn-xs" data-del-en="${v.id}" title="Xóa">✕</button>
    </div>
  `).join("");

  el.querySelectorAll("[data-del-en]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.enVocab = state.enVocab.filter((x) => x.id !== btn.dataset.delEn);
      saveState();
      renderEnglish(document.getElementById("enSearch").value);
      renderDashboard();
    });
  });
}

document.getElementById("enForm").addEventListener("submit", (e) => {
  e.preventDefault();
  state.enVocab.unshift({
    id: "e_" + Date.now(),
    term: document.getElementById("enTerm").value.trim(),
    meaning: document.getElementById("enMeaning").value.trim(),
    example: document.getElementById("enExample").value.trim()
  });
  saveState();
  e.target.reset();
  renderEnglish(document.getElementById("enSearch").value);
  renderDashboard();
});
document.getElementById("enSearch").addEventListener("input", (e) => renderEnglish(e.target.value));

/* ---------- Study Timer ---------- */
let timerSeconds = 35 * 60;
let timerInterval = null;

function renderTimer() {
  const m = String(Math.floor(timerSeconds / 60)).padStart(2, "0");
  const s = String(timerSeconds % 60).padStart(2, "0");
  document.getElementById("timerDisplay").textContent = `${m}:${s}`;
}
document.querySelectorAll(".timer-presets .chip-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
    document.getElementById("timerToggle").textContent = "Bắt đầu";
    timerSeconds = Number(btn.dataset.min) * 60;
    renderTimer();
  });
});
document.getElementById("timerToggle").addEventListener("click", (e) => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    e.target.textContent = "Tiếp tục";
  } else {
    e.target.textContent = "Tạm dừng";
    timerInterval = setInterval(() => {
      if (timerSeconds > 0) {
        timerSeconds--;
        renderTimer();
      } else {
        clearInterval(timerInterval);
        timerInterval = null;
        e.target.textContent = "Bắt đầu";
        alert("Hết giờ học rồi! Nghỉ ngơi chút nhé 🎉");
      }
    }, 1000);
  }
});
document.getElementById("timerReset").addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
  timerSeconds = 35 * 60;
  document.getElementById("timerToggle").textContent = "Bắt đầu";
  renderTimer();
});

/* ---------- Export / Import JSON ---------- */
document.getElementById("exportBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `language-hub-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
});
document.getElementById("importInput").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      state = { ...state, ...parsed };
      saveState();
      applyTheme();
      renderAll();
      alert("Đã nhập dữ liệu sao lưu thành công!");
    } catch {
      alert("File JSON không hợp lệ.");
    }
  };
  reader.readAsText(file);
});

function renderAll() {
  renderDashboard();
  renderLessons();
  renderFlashcard();
  renderEnglish();
  renderTimer();
}

applyTheme();
renderAll();
