const STORAGE_KEY = "pomodoro-minutes";
const DEFAULT_MINUTES = 25;
const MIN_MINUTES = 1;
const MAX_MINUTES = 60;

const display = document.querySelector(".timer-display");
const startBtn = document.querySelector(".btn-start");
const stopBtn = document.querySelector(".btn-stop");
const resetBtn = document.querySelector(".btn-reset");

function loadDurationSeconds() {
  try {
    const saved = Number(localStorage.getItem(STORAGE_KEY));
    if (Number.isInteger(saved) && saved >= MIN_MINUTES && saved <= MAX_MINUTES) {
      return saved * 60;
    }
  } catch {
    // 저장소 접근 불가 시 기본값 사용
  }
  return DEFAULT_MINUTES * 60;
}

let durationSeconds = loadDurationSeconds();
let remainingSeconds = durationSeconds;
let intervalId = null;
let endTime = null;

function formatTime(totalSeconds) {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function render() {
  const time = formatTime(remainingSeconds);
  display.textContent = time;
  display.setAttribute("datetime", `PT${remainingSeconds}S`);
  document.title = intervalId ? `${time} - Pomodoro` : "Pomodoro";
}

function tick() {
  // 실제 종료 시각 기준으로 계산해서 탭이 백그라운드여도 시간이 밀리지 않게 함
  remainingSeconds = Math.max(0, Math.round((endTime - Date.now()) / 1000));
  if (remainingSeconds === 0) {
    stopTimer();
  }
  render();
}

function startTimer() {
  if (intervalId || remainingSeconds === 0) return;
  endTime = Date.now() + remainingSeconds * 1000;
  intervalId = setInterval(tick, 250);
  render();
}

function stopTimer() {
  if (!intervalId) return;
  clearInterval(intervalId);
  intervalId = null;
  render();
}

function resetTimer() {
  stopTimer();
  remainingSeconds = durationSeconds;
  render();
}

// 설정이 바뀌었을 때 반영 (실행 중이면 다음 초기화 때 적용)
function applySavedDuration() {
  durationSeconds = loadDurationSeconds();
  if (!intervalId) {
    remainingSeconds = durationSeconds;
    render();
  }
}

startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);

// 다른 탭에서 설정을 저장한 경우
window.addEventListener("storage", (event) => {
  if (event.key === STORAGE_KEY) applySavedDuration();
});

// 뒤로가기로 캐시된 페이지가 복원된 경우
window.addEventListener("pageshow", (event) => {
  if (event.persisted) applySavedDuration();
});

render();

// 현재 시간 표시
const clockDisplay = document.querySelector(".clock-display");

function renderClock() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const ss = String(now.getSeconds()).padStart(2, "0");
  clockDisplay.textContent = `${hh}:${mm}:${ss}`;
  clockDisplay.setAttribute("datetime", now.toISOString());
}

renderClock();
setInterval(renderClock, 1000);
