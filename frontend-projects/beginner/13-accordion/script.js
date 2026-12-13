const items = document.querySelectorAll(".accordion-item");

items.forEach((item) => {
    const trigger = item.querySelector(".accordion-trigger");

    trigger.addEventListener("click", () => {
        const isOpen = item.classList.contains("is-open");

        // 1. 先全部收起（互斥：同时只开一个）
        items.forEach((other) => {
            other.classList.remove("is-open");
            other.querySelector(".accordion-trigger").setAttribute("aria-expanded", "false");
        });

        // 2. 若点的是原本收起的项 → 打开它；若点的是已打开的 → 保持全关（再点一次可关闭）
        if (!isOpen) {
            item.classList.add("is-open");
            trigger.setAttribute("aria-expanded", "true");
        }
    });
});