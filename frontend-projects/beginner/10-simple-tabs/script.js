const tabButtons = Array.from(document.querySelectorAll('[role="tab"]'));
const tabPanels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

function activateTab(tabId, { focus = false } = {}) {
  tabButtons.forEach((btn) => {
    const selected = btn.dataset.tab === tabId;
    btn.classList.toggle("active", selected);
    btn.setAttribute("aria-selected", selected ? "true" : "false");
    btn.tabIndex = selected ? 0 : -1;
    if (selected && focus) btn.focus();
  });

  tabPanels.forEach((panel) => {
    const selected = panel.dataset.tab === tabId;
    panel.classList.toggle("active", selected);
    if (selected) {
      panel.removeAttribute("hidden");
    } else {
      panel.setAttribute("hidden", "");
    }
  });
}

// 点击切换
tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activateTab(btn.dataset.tab);
  });
});

// 方向键：在 tablist 上监听（焦点在某个 tab 上时也能收到，若焦点在 button 上则绑在每个 button）
tabButtons.forEach((btn) => {
  btn.addEventListener("keydown", (event) => {
    const currentIndex = tabButtons.indexOf(btn);
    let nextIndex = null;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = (currentIndex + 1) % tabButtons.length; // 到头回到第一个
        break;
      case "ArrowLeft":
        nextIndex =
          (currentIndex - 1 + tabButtons.length) % tabButtons.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = tabButtons.length - 1;
        break;
      default:
        return; // 其它键不管
    }

    event.preventDefault(); // 避免页面滚动等默认行为
    const nextTabId = tabButtons[nextIndex].dataset.tab;
    activateTab(nextTabId, { focus: true }); // 切换并焦点跟上
  });
});