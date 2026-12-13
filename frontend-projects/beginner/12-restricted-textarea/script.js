const MAX = 250;
const textarea = document.getElementById("message");
const count = document.getElementById("count");

function updateCount() {
  let len = textarea.value.length;

  // 兜底：万一没有 maxlength 或粘贴异常
  if (len > MAX) {
    textarea.value = textarea.value.slice(0, MAX);
    len = MAX;
  }

  count.textContent = `${len} / ${MAX}`;

  const atLimit = len >= MAX;
  textarea.classList.toggle("is-limit", atLimit);
  count.classList.toggle("is-limit", atLimit);
  textarea.setAttribute("aria-invalid", atLimit ? "true" : "false");
}

textarea.addEventListener("input", updateCount);
updateCount();