import { activityHeaders, visitorId } from "./identity.js";

// 예측 서버(Modal) 주소
const API = "https://kuaxislab--afford2hap-fastapi-app.modal.run";

// 브라우저별 하루 예측 횟수
const DAILY_LIMIT = 20;

const CHANNELS = [
  ["vibration", "Vibration", "v"],
  ["impact", "Impact", "i"],
  ["wind", "Airflow", "w"],
  ["thermal", "Thermal", "t"],
];
const STAGES = { match: 0, predict: 1, refine: 2, result: 3 };

const $ = (selector) => document.querySelector(selector);
const hold = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const failure = (message, status) => Object.assign(new Error(message), { rejected: status === 422 });

let modelReady = false;
let initializing = false;
let inputRevision = 0;
let seedRequest = 0;

// 서버가 켜지는 중에는 첫 요청이 실패할 수 있어 한 번 더 시도한다.
async function request(path, options) {
  try {
    const response = await fetch(API + path, options);
    if (![502, 503, 504].includes(response.status)) return response;
  } catch {}
  await hold(500);
  return fetch(API + path, options);
}

async function requestPrediction(payload) {
  const start = await request("/predict_start", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-A2H-Input-Notice": "1", ...activityHeaders() },
    body: JSON.stringify(payload),
  });
  const { job_id: jobId, detail } = await start.json().catch(() => ({}));
  if (!start.ok) {
    const reason = Array.isArray(detail) ? detail.map((item) => item.msg).filter(Boolean).join(" ") : detail;
    throw failure(reason || `HTTP ${start.status}`, start.status);
  }
  if (!jobId) throw failure("Prediction did not start.");

  const deadline = Date.now() + 300000;
  let cursor = 0;
  while (Date.now() < deadline) {
    const poll = await fetch(`${API}/predict_event/${jobId}/${cursor}`, { cache: "no-store" });
    if (!poll.ok) throw failure(`Could not read prediction progress (HTTP ${poll.status}).`);
    const { event, next } = await poll.json();
    cursor = next;
    if (!event) await hold(250);
    else if (event.result) return event.result;
    else if (event.error) throw failure(event.error.detail || "Prediction failed.", event.error.status);
    else if (event.stage in STAGES) {
      setStatus();
      setStages(STAGES[event.stage]);
    }
  }
  throw failure("Prediction timed out.");
}

function setStatus(title = "", text = "", { error = false, retry = false } = {}) {
  $("#request-status").hidden = !title;
  $("#request-status").classList.toggle("is-error", error);
  $("#request-status-title").textContent = title;
  $("#request-status-text").textContent = text;
  $("#retry-startup").hidden = !retry;
}

function setLoading(on) {
  for (const id of ["#obj", "#aff", "#shuffle"]) $(id).disabled = on;
  $("#run").disabled = on || !modelReady;
  $("#run").innerHTML = on ? `<span class="spinner"></span>Predicting…` : "Predict";
  if (on) $("#shuffle").textContent = "Shuffle";
  $("#gen").setAttribute("aria-busy", String(on));
}

function setStages(active) {
  document.querySelectorAll("#stages li").forEach((li, i) => {
    li.className = i < active ? "done" : i > active ? "" : i === STAGES.result ? "live end" : "live";
  });
}

function showMessage(className, text) {
  const p = document.createElement("p");
  p.className = className;
  p.textContent = text;
  $("#channels").replaceChildren(p);
  $("#detail").hidden = false;
}

function showResult(row) {
  $("#channels").innerHTML = `<div class="chhead"><span>Modality</span><span>Probability</span></div>`
    + CHANNELS.map(([key, label, color]) => {
      const p = row.probability[key];
      const direction = key === "thermal" && row.thermal_direction
        ? `<em>${row.thermal_direction.toUpperCase()}</em>` : "";
      return `<div class="ch ${row.on[key] ? `on ${color}` : ""}">
        <span class="nm">${label}${direction}</span>
        <span class="bar"><i style="width:${(p * 100).toFixed(0)}%"></i></span>
        <span class="p">${p.toFixed(3)}</span></div>`;
    }).join("");
  $("#detail").hidden = false;
}

function usage() {
  const visitor = visitorId();
  const date = new Date().toDateString();
  try {
    const saved = JSON.parse(localStorage.getItem("a2h_usage") || "{}");
    if (saved.date === date && (!saved.visitor || saved.visitor === visitor)) return { ...saved, visitor };
  } catch {}
  return { visitor, date, count: 0 };
}

function countUsage() {
  const used = usage();
  used.count += 1;
  try { localStorage.setItem("a2h_usage", JSON.stringify(used)); } catch {}
}

function showQuota() {
  const left = Math.max(0, DAILY_LIMIT - usage().count);
  $("#quota").textContent = `${left} / ${DAILY_LIMIT} left today`;
  $("#quota").classList.toggle("out", left === 0);
}

async function initialize() {
  if (initializing || modelReady) return;
  initializing = true;
  $("#run").disabled = $("#shuffle").disabled = true;
  setStatus("Preparing the model", "Starting the prediction model. The first visit may take a moment.");
  try {
    const response = await request("/ready");
    if (!response.ok || !(await response.json()).ready) throw failure("Model startup failed.");
    if (inputRevision === 0 && !$("#obj").value && !$("#aff").value) await seed(true);
    else setStatus();
    modelReady = true;
    $("#run").disabled = $("#shuffle").disabled = false;
  } catch {
    setStatus("Model unavailable", "The model could not be prepared. Try loading it again.",
      { error: true, retry: true });
  } finally {
    initializing = false;
  }
}

async function seed(initial = false) {
  const ticket = ++seedRequest;
  const revision = inputRevision;
  const previous = `${$("#obj").value}\0${$("#aff").value}`;
  $("#shuffle").disabled = true;
  $("#shuffle").textContent = initial ? "Shuffle" : "Shuffling…";
  if (initial) {
    setStatus("Preparing the model",
      "Starting the prediction model and loading an example. The first visit may take a moment.");
  } else {
    setStatus("Loading example", "Choosing another example…");
  }
  try {
    let pair;
    for (let attempt = 0; attempt < (initial ? 1 : 3); attempt += 1) {
      const response = await request("/seed");
      if (!response.ok) throw failure(`HTTP ${response.status}`);
      pair = await response.json();
      if (`${pair.object}\0${pair.affordance}` !== previous) break;
    }
    if (ticket !== seedRequest) return;
    if (revision === inputRevision && !(initial && ($("#obj").value || $("#aff").value))) {
      $("#obj").value = pair.object || "";
      $("#aff").value = pair.affordance || "";
    }
    setStatus();
  } catch {
    if (ticket !== seedRequest) return;
    if (revision !== inputRevision) setStatus();
    else setStatus("Example unavailable", "Could not load an example. Press Shuffle to try again.", { error: true });
  } finally {
    if (ticket === seedRequest) {
      $("#shuffle").disabled = false;
      $("#shuffle").textContent = "Shuffle";
    }
  }
}

async function run() {
  if (!modelReady) return;
  if (usage().count >= DAILY_LIMIT) {
    showMessage("err", `Daily limit reached (${DAILY_LIMIT} predictions). Try again tomorrow.`);
    return;
  }
  if (!$("#obj").value.trim() && !$("#aff").value.trim()) {
    for (const id of ["#obj", "#aff"]) $(id).value = $(id).placeholder;
    inputRevision += 1;
  }
  const object = $("#obj").value.trim();
  const affordance = $("#aff").value.trim() || null;
  if (!object) { $("#obj").focus(); return; }

  seedRequest += 1;
  setLoading(true);
  setStatus("Preparing prediction", "Preparing this interaction before matching. This may take a moment.");
  $("#detail").hidden = true;
  setStages(-1);
  try {
    const row = await requestPrediction({ object, affordance });
    countUsage();
    showQuota();
    setStages(STAGES.result);
    showResult(row);
  } catch (error) {
    setStages(-1);
    if (error.rejected) showMessage("reject", error.message);
    else showMessage("err", `Request failed: ${error.message}`);
  } finally {
    setStatus();
    setLoading(false);
  }
}

setLoading(false);
showQuota();
fetch(`${API}/visit`, {
  method: "POST", headers: activityHeaders(), keepalive: true, referrerPolicy: "no-referrer",
}).catch(() => {});
initialize();

$("#shuffle").addEventListener("click", () => seed());
$("#retry-startup").addEventListener("click", initialize);
$("#run").addEventListener("click", run);
for (const id of ["#obj", "#aff"]) {
  $(id).addEventListener("input", () => { inputRevision += 1; });
  $(id).addEventListener("keydown", (event) => { if (event.key === "Enter") run(); });
}
