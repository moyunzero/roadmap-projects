import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.min.css";
import { DateTime } from "luxon";

const form = document.getElementById("age-form");
const birthInput = document.getElementById("birth");
const errorEl = document.getElementById("error");
const resultEl = document.getElementById("result");

const picker = flatpickr(birthInput, {
    dateFormat: "d/m/Y", // 显示成 21/11/2002
    maxDate: "today", // 不能选未来
    disableMobile: true, // 手机上也不要换成原生日期控件
});

function clearMessages() {
    errorEl.textContent = "";
    resultEl.textContent = "";
    birthInput.removeAttribute("aria-invalid");
}

function showError(message) {
    errorEl.textContent = message;
    resultEl.textContent = "";
    birthInput.setAttribute("aria-invalid", "true");
}

function plural(n, word) {
    return `${n} ${word}${n === 1 ? "" : "s"}`;
}

form.addEventListener("submit", (event) => {
    event.preventDefault(); // 禁止整页刷新
    clearMessages();

    const selected = picker.selectedDates[0];

    if (!selected) {
        showError("Please select your birth date.");
        return;
    }

    const birth = DateTime.fromJSDate(selected).startOf("day");
    const today = DateTime.now().startOf("day");

    if (!birth.isValid) {
        showError("That birth date is not valid.");
        return;
    }

    if (birth > today) {
        showError("Birth date cannot be in the future.");
        return;
    }

    // Luxon：一次拆成年、月、日
    const diff = today.diff(birth, ["years", "months", "days"]).toObject();
    const years = Math.floor(diff.years);
    const months = Math.floor(diff.months);
    const days = Math.floor(diff.days);

    resultEl.innerHTML = `You are <strong>${plural(years, "year")} ${plural(
        months,
        "month"
    )} and ${plural(days, "day")}</strong> old`;
});