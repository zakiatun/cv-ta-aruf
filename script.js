function toggleExperienceRow(button) {
  const row = button.closest(".experience-item");
  if (!row) return;

  const panelId = button.getAttribute("aria-controls");
  const panel = panelId ? document.getElementById(panelId) : null;
  if (!panel) return;

  const isExpanded = button.getAttribute("aria-expanded") === "true";

  // Collapse other rows for clean accordion behavior
  document.querySelectorAll(".experience-item").forEach((otherRow) => {
    if (otherRow === row) return;
    const otherBtn = otherRow.querySelector(".experience-trigger");
    const otherPanelId = otherBtn?.getAttribute("aria-controls");
    const otherPanel = otherPanelId
      ? document.getElementById(otherPanelId)
      : null;

    if (otherBtn && otherPanel) {
      otherBtn.setAttribute("aria-expanded", "false");
      otherPanel.hidden = true;
      otherPanel.classList.add("hidden");
      setRowPillStyle(otherRow, false);
    }
  });

  const nextExpanded = !isExpanded;
  button.setAttribute("aria-expanded", String(nextExpanded));
  panel.hidden = !nextExpanded;
  panel.classList.toggle("hidden", !nextExpanded);
  setRowPillStyle(row, nextExpanded);
}

function setRowPillStyle(row, isActive) {
  const pills = row.querySelectorAll(".exp-pill");
  pills.forEach((pill) => {
    if (isActive) {
      pill.classList.remove("bg-[#EDEDED]", "text-[#222222]");
      pill.classList.add("bg-[#222222]", "text-[#FFFFFF]");
    } else {
      pill.classList.remove("bg-[#222222]", "text-[#FFFFFF]");
      pill.classList.add("bg-[#EDEDED]", "text-[#222222]");
    }
  });
}
