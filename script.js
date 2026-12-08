const TAB_SECTIONS = {
  all: ["sec-biodata", "sec-karakter", "sec-visi"],
  biodata: ["sec-biodata"],
  karakter: ["sec-karakter"],
  visi: ["sec-visi"],
};

const ACTIVE_TAB_CLASSES = ["bg-[#494d7e]", "text-[#fbf5ef]", "shadow-xs"];
const INACTIVE_TAB_CLASSES = [
  "text-[#272744]",
  "hover:bg-[#fbf5ef]/75",
  "hover:text-[#494d7e]",
];

function switchTab(tabId) {
  const visibleIds = TAB_SECTIONS[tabId] || TAB_SECTIONS.all;
  const sections = document.querySelectorAll(".section-block");
  const buttons = document.querySelectorAll(".tab-btn");

  buttons.forEach((btn) => {
    const isActive = btn.id === `btn-${tabId}`;
    btn.setAttribute("aria-selected", String(isActive));
    btn.tabIndex = isActive ? 0 : -1;

    if (isActive) {
      btn.classList.remove(...INACTIVE_TAB_CLASSES);
      btn.classList.add(...ACTIVE_TAB_CLASSES);
    } else {
      btn.classList.remove(...ACTIVE_TAB_CLASSES);
      btn.classList.add(...INACTIVE_TAB_CLASSES);
    }
  });

  sections.forEach((sec) => {
    const shouldShow = visibleIds.includes(sec.id);
    sec.classList.toggle("hidden", !shouldShow);
    sec.hidden = !shouldShow;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const tabButtons = Array.from(document.querySelectorAll('.tab-btn[role="tab"]'));

  tabButtons.forEach((btn, index) => {
    btn.addEventListener("keydown", (event) => {
      let nextIndex = null;

      if (event.key === "ArrowRight") {
        nextIndex = (index + 1) % tabButtons.length;
      } else if (event.key === "ArrowLeft") {
        nextIndex = (index - 1 + tabButtons.length) % tabButtons.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = tabButtons.length - 1;
      }

      if (nextIndex !== null) {
        event.preventDefault();
        const targetBtn = tabButtons[nextIndex];
        const tabId = targetBtn.id.replace("btn-", "");
        switchTab(tabId);
        targetBtn.focus();
      }
    });
  });
});
