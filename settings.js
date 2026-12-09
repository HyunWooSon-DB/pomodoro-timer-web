const STORAGE_KEY = "pomodoro-minutes";
const DEFAULT_MINUTES = 25;
const MIN_MINUTES = 1;
const MAX_MINUTES = 60;

const form = document.querySelector(".settings-form");
const input = document.querySelector("#timer-minutes");
const saveBtn = document.querySelector(".btn-save");

function loadMinutes() {
  try {
    const saved = Number(localStorage.getItem(STORAGE_KEY));
    if (Number.isInteger(saved) && saved >= MIN_MINUTES && saved <= MAX_MINUTES) {
      return saved;
    }
  } catch {
    // 저장소 접근 불가 시 기본값 사용
  }
  return DEFAULT_MINUTES;
}

function updateSaveButton() {
  // 비어 있으면 저장 버튼 비활성화
  saveBtn.disabled = input.value.trim() === "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const minutes = Number(input.value);
  if (!Number.isInteger(minutes) || minutes < MIN_MINUTES || minutes > MAX_MINUTES) {
    input.setCustomValidity(`${MIN_MINUTES}분 이상 ${MAX_MINUTES}분 이하의 정수로 입력해 주세요.`);
    input.reportValidity();
    return;
  }

  try {
    localStorage.setItem(STORAGE_KEY, String(minutes));
  } catch {
    alert("설정을 저장할 수 없습니다.");
    return;
  }

  window.location.href = "index.html";
});

input.addEventListener("input", () => {
  input.setCustomValidity("");
  updateSaveButton();
});

input.value = loadMinutes();
updateSaveButton();
