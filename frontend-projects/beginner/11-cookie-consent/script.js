const STORAGE_KEY = "cookieConsent";

const dialog = document.querySelector(".dialog");
const dialogClose = document.querySelector(".dialog-close");
const dialogAccept = document.querySelector(".dialog-accept");

function hideBanner() {
  dialog.classList.add("hidden");
}

function acceptConsent() {
  localStorage.setItem(STORAGE_KEY, "accepted");
  hideBanner();
}

function rejectConsent() {
  localStorage.setItem(STORAGE_KEY, "rejected");
  hideBanner();
}

// 进页：已经同意过 → 直接藏起来
if (localStorage.getItem(STORAGE_KEY) === "accepted") {
  hideBanner();
} else {
  dialogAccept.focus();
}

dialogAccept.addEventListener("click", acceptConsent);
dialogClose.addEventListener("click", rejectConsent);