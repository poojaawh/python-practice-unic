let EXAM_CONFIG = {};
let QUESTIONS = [];
let currentTestFile = "";
let currentIdx = 0;
let answers = {};
let flagged = {};
let secondsLeft = 45 * 60;
let timerInterval = null;
let timerVisible = true;
let pendingResumeData = null;

const editor = document.getElementById("codeEditor");
const lineNumbers = document.getElementById("lineNumbers");

const FALLBACK_TESTS = [
  {
    id: "grade7_python_lists",
    label: "Grade 7 Python — Lists Worksheet (10 Questions)",
    file: "questions_grade7_python_lists.js"
  },
  {
    id: "icse_2024_t24_861",
    label: "ICSE 2024 Computer Applications (T24 861 — Full Paper)",
    file: "questions_icse_2024.js"
  },
  {
    id: "apcsa_frqs",
    label: "AP CSA — ArrayList & Object Pairing FRQs (10 Questions)",
    file: "questions_apcsa_frqs.js"
  },
  {
    id: "grade7_basics",
    label: "Grade 7 — Class Design, Types & Methods (6 Questions)",
    file: "questions_grade7.js"
  }
];

function getTestCatalog() {
  if (typeof AVAILABLE_TESTS !== "undefined" && Array.isArray(AVAILABLE_TESTS) && AVAILABLE_TESTS.length > 0) {
    return AVAILABLE_TESTS;
  }
  return FALLBACK_TESTS;
}

function initApp() {
  const catalog = getTestCatalog();
  const selector = document.getElementById("testSelector");
  selector.innerHTML = "";

  catalog.forEach((test) => {
    const opt = document.createElement("option");
    opt.value = test.file;
    opt.textContent = test.label;
    selector.appendChild(opt);
  });

  const urlParams = new URLSearchParams(window.location.search);
  const requestedTest = urlParams.get("test");
  const initialFile = catalog.some(t => t.file === requestedTest)
    ? requestedTest
    : catalog[0].file;

  selector.value = initialFile;
  switchTestSet(initialFile, true);
}

function switchTestSet(scriptFile, allowLegacyFallback = false) {
  currentTestFile = scriptFile;

  const oldScript = document.getElementById("dynamicQuestionScript");
  if (oldScript) oldScript.remove();

  window.EXAM_CONFIG = undefined;
  window.QUESTIONS = undefined;

  const script = document.createElement("script");
  script.id = "dynamicQuestionScript";
  script.src = scriptFile;
  script.onload = () => {
    if (!window.QUESTIONS || !Array.isArray(window.QUESTIONS)) {
      document.getElementById("questionContent").innerHTML =
        `<h2 style="color:#b91c1c;">Syntax or Format Error in ${escapeHtml(scriptFile)}</h2>
         <p>The file <strong>${escapeHtml(scriptFile)}</strong> loaded, but <code>window.QUESTIONS</code> was not found.</p>`;
      return;
    }
    EXAM_CONFIG = window.EXAM_CONFIG || { title: "Assessment Practice", durationMinutes: 45 };
    QUESTIONS = window.QUESTIONS;
    setupLoadedExam();
  };
  script.onerror = () => {
    if (allowLegacyFallback && scriptFile !== "questions.js") {
      switchTestSet("questions.js", false);
      return;
    }
    document.getElementById("questionContent").innerHTML =
      `<h2 style="color:#b91c1c;">Question File Not Found: ${escapeHtml(scriptFile)}</h2>
       <p>Make sure <strong>${escapeHtml(scriptFile)}</strong> is uploaded in the exact same GitHub folder as <code>index.html</code>.</p>`;
  };
  document.body.appendChild(script);
}

function setupLoadedExam() {
  document.getElementById("examBadge").textContent = EXAM_CONFIG.badgeText || "PRACTICE";
  document.title = EXAM_CONFIG.title || "Assessment";

  answers = {};
  flagged = {};
  currentIdx = 0;
  secondsLeft = (EXAM_CONFIG.durationMinutes || 45) * 60;

  if (pendingResumeData) {
    answers = pendingResumeData.answers || {};
    flagged = pendingResumeData.flagged || {};
    if (typeof pendingResumeData.secondsLeft === "number") {
      secondsLeft = pendingResumeData.secondsLeft;
    }
    if (pendingResumeData.studentName) {
      document.getElementById("studentName").value = pendingResumeData.studentName;
    }
    currentIdx = pendingResumeData.currentIdx || 0;
    pendingResumeData = null;
    saveState();
  } else {
    loadState();
  }

  updateTimerDisplay();
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    if (secondsLeft > 0) {
      secondsLeft--;
      updateTimerDisplay();
      if (secondsLeft % 10 === 0) saveState(true);
    }
  }, 1000);

  renderPills();
  loadQuestion(currentIdx < QUESTIONS.length ? currentIdx : 0);
}

function loadQuestion(index) {
  currentIdx = index;
  const q = QUESTIONS[index];

  document.getElementById("qLabel").textContent = `Question ${index + 1} of ${QUESTIONS.length}`;
  document.getElementById("qMarksBadge").textContent = q.marks ? `${q.marks} Marks` : "";
  document.getElementById("questionContent").innerHTML = `<h2>${q.title}</h2>${q.body}`;

  const flagBtn = document.getElementById("flagBtn");
  if (flagged[q.id]) {
    flagBtn.classList.add("flagged");
    flagBtn.textContent = "⚑ Marked for Review";
  } else {
    flagBtn.classList.remove("flagged");
    flagBtn.textContent = "⚑ Mark for Review";
  }

  const runPyBtn = document.getElementById("runPythonBtn");
  const pyConsole = document.getElementById("pythonConsole");

  if (q.type === "mcq") {
    document.getElementById("editorHeaderTitle").textContent = "Select One Answer";
    document.getElementById("codeActions").style.display = "none";
    document.getElementById("codeContainer").style.display = "none";
    pyConsole.style.display = "none";
    const mcqBox = document.getElementById("mcqContainer");
    mcqBox.style.display = "flex";
    mcqBox.innerHTML = "";

    const letters = ["A", "B", "C", "D"];
    q.options.forEach((opt, i) => {
      const div = document.createElement("div");
      div.className = "mcq-option" + (answers[q.id] === letters[i] ? " selected" : "");
      div.innerHTML = `<div class="option-letter">${letters[i]}</div><code>${escapeHtml(opt)}</code>`;
      div.onclick = () => {
        answers[q.id] = letters[i];
        saveState();
        loadQuestion(currentIdx);
        renderPills();
      };
      mcqBox.appendChild(div);
    });
  } else {
    const fileName = q.fileName || "Solution.java";
    const isPython = fileName.toLowerCase().endsWith(".py") || q.language === "python";

    document.getElementById("editorHeaderTitle").textContent = fileName;
    document.getElementById("codeActions").style.display = "flex";
    document.getElementById("mcqContainer").style.display = "none";
    document.getElementById("codeContainer").style.display = "flex";

    if (isPython) {
      runPyBtn.style.display = "flex";
      pyConsole.style.display = "flex";
      clearPythonConsole();
    } else {
      runPyBtn.style.display = "none";
      pyConsole.style.display = "none";
    }

    editor.value = answers[q.id] !== undefined ? answers[q.id] : (q.starterCode || "");
    updateLineNumbers();
  }

  document.getElementById("prevBtn").disabled = index === 0;
  document.getElementById("nextBtn").disabled = index === QUESTIONS.length - 1;
  renderPills();
}

function changeQuestion(step) {
  const next = currentIdx + step;
  if (next >= 0 && next < QUESTIONS.length) loadQuestion(next);
}

function renderPills() {
  const container = document.getElementById("qPills");
  container.innerHTML = "";
  QUESTIONS.forEach((q, idx) => {
    const btn = document.createElement("button");
    btn.className = "q-pill";
    btn.textContent = idx + 1;
    if (idx === currentIdx) btn.classList.add("active");
    if (isAnswered(q)) btn.classList.add("answered");
    if (flagged[q.id]) btn.classList.add("flagged");
    btn.onclick = () => loadQuestion(idx);
    container.appendChild(btn);
  });
}

function isAnswered(q) {
  const val = answers[q.id];
  if (!val) return false;
  if (q.type === "mcq") return true;
  return val.trim() !== "" && val.trim() !== (q.starterCode || "").trim();
}

function toggleFlag() {
  const qId = QUESTIONS[currentIdx].id;
  flagged[qId] = !flagged[qId];
  saveState();
  loadQuestion(currentIdx);
}

function resetStarterCode() {
  const q = QUESTIONS[currentIdx];
  if (confirm("Reset this editor back to the original starter code?")) {
    answers[q.id] = q.starterCode || "";
    editor.value = answers[q.id];
    updateLineNumbers();
    saveState();
    renderPills();
    clearPythonConsole();
  }
}

function clearAllForNewStudent() {
  if (confirm("Clear all saved answers on this screen and start fresh?")) {
    const prefix = EXAM_CONFIG.storageKeyPrefix || "java_test";
    localStorage.removeItem(`${prefix}_answers`);
    localStorage.removeItem(`${prefix}_flagged`);
    localStorage.removeItem(`${prefix}_time`);
    document.getElementById("studentName").value = "";
    document.getElementById("studentPin").value = "";
    answers = {};
    flagged = {};
    secondsLeft = (EXAM_CONFIG.durationMinutes || 45) * 60;
    updateTimerDisplay();
    loadQuestion(0);
  }
}

editor.addEventListener("input", () => {
  answers[QUESTIONS[currentIdx].id] = editor.value;
  updateLineNumbers();
  saveState();
  renderPills();
});

editor.addEventListener("scroll", () => {
  lineNumbers.scrollTop = editor.scrollTop;
});

editor.addEventListener("keydown", (e) => {
  if (e.key === "Tab") {
    e.preventDefault();
    const start = editor.selectionStart;
    const end = editor.selectionEnd;
    editor.value = editor.value.substring(0, start) + "    " + editor.value.substring(end);
    editor.selectionStart = editor.selectionEnd = start + 4;
    editor.dispatchEvent(new Event("input"));
  }
});

function updateLineNumbers() {
  const lines = editor.value.split("\n").length;
  lineNumbers.innerHTML = Array.from({ length: lines }, (_, i) => i + 1).join("<br>");
}

function updateTimerDisplay() {
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  document.getElementById("timerDisplay").textContent =
    `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function toggleTimer() {
  timerVisible = !timerVisible;
  document.getElementById("timerDisplay").style.visibility = timerVisible ? "visible" : "hidden";
  document.getElementById("timerToggleBtn").textContent = timerVisible ? "Hide" : "Show";
}

function getSheetUrl() {
  return EXAM_CONFIG.googleSheetWebAppUrl
    || (typeof GLOBAL_GOOGLE_SHEET_URL !== "undefined" ? GLOBAL_GOOGLE_SHEET_URL : "https://script.google.com/macros/s/AKfycbxG-jULp4DHSwdXGwrbuBR8XAvpzBkqIGXI2ZymjzsUYmTijS72CHNO6fP8o87Hj_f85w/exec");
}

// =========================================================================
// IN-BROWSER PYTHON EXECUTION (SKULPT)
// =========================================================================
function clearPythonConsole() {
  const outEl = document.getElementById("pythonOutput");
  if (outEl) {
    outEl.className = "console-output";
    outEl.textContent = 'Click "▶ Run Python" to test your program...';
  }
}

function builtinPythonRead(x) {
  if (Sk.builtinFiles === undefined || Sk.builtinFiles["files"][x] === undefined) {
    throw "File not found: '" + x + "'";
  }
  return Sk.builtinFiles["files"][x];
}

function runPythonCode() {
  const code = editor.value;
  const outEl = document.getElementById("pythonOutput");
  const runBtn = document.getElementById("runPythonBtn");

  if (typeof Sk === "undefined") {
    outEl.className = "console-output error";
    outEl.textContent = "Python runner is still loading or blocked offline. Check your internet connection and refresh.";
    return;
  }

  outEl.className = "console-output";
  outEl.textContent = "";
  runBtn.disabled = true;
  runBtn.textContent = "Running...";

  let hasOutput = false;

  Sk.configure({
    output: function(text) {
      hasOutput = true;
      outEl.textContent += text;
      outEl.scrollTop = outEl.scrollHeight;
    },
    read: builtinPythonRead,
    inputfun: function(promptText) {
      const userVal = window.prompt(promptText || "Enter input:");
      if (userVal === null) {
        throw new Error("Execution cancelled by user at input() prompt.");
      }
      hasOutput = true;
      outEl.textContent += (promptText || "") + userVal + "\n";
      return userVal;
    },
    inputfunTakesPrompt: true,
    execLimit: 5000 // 5-second safety limit against infinite loops
  });

  Sk.misceval.asyncToPromise(function() {
    return Sk.importMainWithBody("<stdin>", false, code, true);
  }).then(
    function() {
      if (!hasOutput) {
        outEl.textContent = "(Program finished with no printed output.)";
      }
      runBtn.disabled = false;
      runBtn.textContent = "▶ Run Python";
    },
    function(err) {
      outEl.className = "console-output error";
      outEl.textContent += (outEl.textContent ? "\n" : "") + err.toString();
      runBtn.disabled = false;
      runBtn.textContent = "▶ Run Python";
    }
  );
}

// =========================================================================
// LOCAL BROWSER AUTO-SAVE
// =========================================================================
function saveState(silent = false) {
  const prefix = EXAM_CONFIG.storageKeyPrefix || "java_test";
  localStorage.setItem(`${prefix}_answers`, JSON.stringify(answers));
  localStorage.setItem(`${prefix}_flagged`, JSON.stringify(flagged));
  localStorage.setItem(`${prefix}_time`, String(secondsLeft));
  localStorage.setItem("java_global_student", document.getElementById("studentName").value);
  localStorage.setItem("java_global_pin", document.getElementById("studentPin").value);

  if (!silent) {
    const statusEl = document.getElementById("saveStatus");
    if (statusEl) {
      statusEl.textContent = "✓ Local Saved";
      setTimeout(() => { statusEl.textContent = "✓ Auto-saved"; }, 1200);
    }
  }
}

function loadState() {
  try {
    const prefix = EXAM_CONFIG.storageKeyPrefix || "java_test";
    const savedAns = localStorage.getItem(`${prefix}_answers`);
    const savedFlag = localStorage.getItem(`${prefix}_flagged`);
    const savedTime = localStorage.getItem(`${prefix}_time`);
    const savedName = localStorage.getItem("java_global_student");
    const savedPin = localStorage.getItem("java_global_pin");
    if (savedAns) answers = JSON.parse(savedAns);
    if (savedFlag) flagged = JSON.parse(savedFlag);
    if (savedTime !== null && !isNaN(Number(savedTime))) secondsLeft = Number(savedTime);
    if (savedName) document.getElementById("studentName").value = savedName;
    if (savedPin) document.getElementById("studentPin").value = savedPin;
  } catch (e) {}
}

// =========================================================================
// CLOUD SAVE & RESUME (SUPPORTS STUDENT PIN OR MASTER TEACHER PIN OVERRIDE)
// =========================================================================
async function saveProgressToCloud() {
  const name = document.getElementById("studentName").value.trim();
  const pin = document.getElementById("studentPin").value.trim();
  const sheetUrl = getSheetUrl();

  if (!name || !pin) {
    alert("Please enter both Student Name and a PIN in the top bar before saving to the cloud.");
    return;
  }
  if (!sheetUrl) {
    alert("Google Sheet Web App URL is not configured.");
    return;
  }

  const saveBtn = document.getElementById("cloudSaveBtn");
  saveBtn.disabled = true;
  saveBtn.textContent = "Saving...";

  const payload = {
    action: "save_progress",
    studentName: name,
    pin: pin,
    testId: EXAM_CONFIG.storageKeyPrefix || currentTestFile,
    testFile: currentTestFile,
    examTitle: EXAM_CONFIG.title,
    secondsLeft: secondsLeft,
    currentIdx: currentIdx,
    answers: answers,
    flagged: flagged
  };

  try {
    const response = await fetch(sheetUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (result.status === "saved") {
      const statusEl = document.getElementById("saveStatus");
      if (statusEl) {
        statusEl.textContent = result.teacherOverride ? "☁ Saved (Teacher Override)" : "☁ Cloud Saved!";
      }
      if (result.teacherOverride) {
        alert(`Teacher Override: Updated ${name}'s cloud draft without overwriting their student PIN!`);
      } else {
        alert(`Progress saved to the cloud for ${name}! You can resume anytime on any device using your exact Name and PIN.`);
      }
    } else {
      alert("Could not save to cloud: " + (result.message || "Unknown error"));
    }
  } catch (err) {
    alert("Could not reach the cloud (check your internet connection). Your work is still safely auto-saved in this browser.");
  } finally {
    saveBtn.disabled = false;
    saveBtn.textContent = "☁ Save Cloud";
  }
}

async function resumeProgressFromCloud() {
  const name = document.getElementById("studentName").value.trim();
  const pin = document.getElementById("studentPin").value.trim();
  const sheetUrl = getSheetUrl();

  if (!name || !pin) {
    alert("Enter Student Name and PIN (or your Master Teacher PIN) in the top bar first, then click Resume.");
    return;
  }
  if (!sheetUrl) {
    alert("Google Sheet Web App URL is not configured.");
    return;
  }

  const resumeBtn = document.getElementById("cloudResumeBtn");
  resumeBtn.disabled = true;
  resumeBtn.textContent = "Loading...";

  const queryUrl = `${sheetUrl}?action=load_progress&studentName=${encodeURIComponent(name)}&pin=${encodeURIComponent(pin)}&testId=${encodeURIComponent(EXAM_CONFIG.storageKeyPrefix || currentTestFile)}`;

  try {
    const response = await fetch(queryUrl);
    const result = await response.json();

    if (result.status === "found" && result.data) {
      pendingResumeData = result.data;
      const catalog = getTestCatalog();
      const selector = document.getElementById("testSelector");
      if (result.data.testFile && catalog.some(t => t.file === result.data.testFile)) {
        selector.value = result.data.testFile;
        switchTestSet(result.data.testFile);
      } else {
        setupLoadedExam();
      }

      if (result.teacherOverride) {
        alert(`Teacher Override Active: Loaded ${result.data.studentName}'s saved draft (Student PIN: ${result.studentPin || "N/A"}).`);
      } else {
        alert(`Welcome back, ${name}! Your saved answers and timer have been restored.`);
      }
    } else {
      alert(result.message || "No saved cloud progress found for that Name and PIN on this test.");
    }
  } catch (err) {
    alert("Could not connect to the cloud to load progress. Check your internet connection and verify your Google Apps Script was re-deployed.");
  } finally {
    resumeBtn.disabled = false;
    resumeBtn.textContent = "☁ Resume";
  }
}

// =========================================================================
// FINAL SUBMISSION (GOOGLE SHEET + PDF EXPORT)
// =========================================================================
async function exportSubmission() {
  const name = document.getElementById("studentName").value.trim() || "Unnamed Student";
  const date = new Date().toLocaleString();
  const submitBtn = document.getElementById("submitBtn");

  let mcqEarned = 0;
  let mcqTotal = 0;
  let mcqCorrectCount = 0;
  let mcqQuestionCount = 0;
  let plainTextSummary = "";

  QUESTIONS.forEach((q) => {
    const ans = answers[q.id] || "(No Answer)";
    plainTextSummary += `--- ${q.title} ---\n${ans}\n\n`;
    if (q.type === "mcq") {
      mcqQuestionCount++;
      const m = q.marks || 1;
      mcqTotal += m;
      if (ans === q.correctAnswer) {
        mcqEarned += m;
        mcqCorrectCount++;
      }
    }
  });

  const sheetUrl = getSheetUrl();
  if (sheetUrl) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting...";
    try {
      await fetch(sheetUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "submit_final",
          timestamp: date,
          examTitle: EXAM_CONFIG.title,
          studentName: name,
          mcqScore: mcqQuestionCount > 0 ? `${mcqEarned} / ${mcqTotal}` : "N/A (Coding Only)",
          mcqCorrect: mcqQuestionCount > 0 ? `${mcqCorrectCount} / ${mcqQuestionCount}` : "N/A",
          fullSubmission: plainTextSummary
        })
      });
    } catch (err) {
      console.warn("Offline or network error submitting to Google Sheet; proceeding to PDF.");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Finish & Submit";
    }
  }

  let html = `
    <h1 style="margin-bottom:4px;">${escapeHtml(EXAM_CONFIG.title)} — Submission</h1>
    <p style="margin-bottom:14px; color:#374151;"><strong>Student Name:</strong> ${escapeHtml(name)} &nbsp;&nbsp;|&nbsp;&nbsp; <strong>Date:</strong> ${escapeHtml(date)}</p>
  `;

  if (mcqQuestionCount > 0) {
    html += `
      <div style="background:#eff6ff; border:1px solid #93c5fd; padding:12px 16px; border-radius:6px; margin-bottom:20px;">
        <strong>Auto-Graded MCQ Score:</strong> ${mcqEarned} / ${mcqTotal} Marks (${mcqCorrectCount} of ${mcqQuestionCount} correct)
        &nbsp;&nbsp;|&nbsp;&nbsp; <strong>Coding Score:</strong> ______ &nbsp;&nbsp;|&nbsp;&nbsp; <strong>Total:</strong> ______
      </div>
    `;
  }

  QUESTIONS.forEach((q) => {
    const ans = answers[q.id] || "(No Answer Provided)";
    html += `<div style="margin-bottom:22px; page-break-inside:avoid;">
      <h3 style="margin-bottom:6px;">${escapeHtml(q.title)}</h3>`;

    if (q.type === "mcq") {
      const letters = ["A", "B", "C", "D"];
      const idx = letters.indexOf(ans);
      const selectedText = idx >= 0 ? `${ans}) ${q.options[idx]}` : ans;
      const isRight = ans === q.correctAnswer;
      const badge = isRight
        ? `<span style="color:#059669; font-weight:bold;">✓ CORRECT</span>`
        : `<span style="color:#dc2626; font-weight:bold;">✗ INCORRECT (Correct: ${q.correctAnswer})</span>`;
      html += `<p style="background:#f3f4f6; padding:10px; border-radius:4px;"><strong>Selected:</strong> ${escapeHtml(selectedText)} &nbsp; ${badge}</p>`;
    } else {
      html += `<pre style="background:#f8fafc; border:1px solid #cbd5e1; padding:12px; border-radius:6px; font-family:Consolas, monospace; font-size:12.5px; white-space:pre-wrap;">${escapeHtml(ans)}</pre>`;
    }
    html += `</div>`;
  });

  document.getElementById("printReport").innerHTML = html;
  window.print();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

initApp();
