document.addEventListener("DOMContentLoaded", function () {
  const search = document.getElementById("search-bar");
  const showModded = document.getElementById("showModded");
  const moddedGroup = document.getElementById("moddedButtons");
  const groups = Array.from(document.querySelectorAll(".client-group"));
  const noResults = document.getElementById("no-results");

  function filterClients() {
    const query = (search.value || "").trim().toLowerCase();
    let visibleCount = 0;
    groups.forEach(function (group) {
      const isModded = group === moddedGroup;
      const allowed = !isModded || showModded.checked;
      let groupCount = 0;
      group.querySelectorAll(".client-link").forEach(function (link) {
        const matches = allowed && link.textContent.toLowerCase().includes(query);
        link.hidden = !matches;
        if (matches) groupCount++;
      });
      group.hidden = groupCount === 0;
      visibleCount += groupCount;
    });
    noResults.hidden = visibleCount !== 0;
  }

  search.addEventListener("input", filterClients);
  showModded.addEventListener("change", filterClients);
  filterClients();

  const modal = document.getElementById("clr-data-model");
  document.getElementById("open-clear-modal").addEventListener("click", function () {
    modal.hidden = false;
  });
  function closeModal() { modal.hidden = true; }
  document.getElementById("cancel-clear").addEventListener("click", closeModal);
  modal.addEventListener("click", function (event) {
    if (event.target === modal) closeModal();
  });
  document.getElementById("confirm-clear").addEventListener("click", function () {
    try { localStorage.clear(); } catch (e) {}
    location.reload();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });

  document.getElementById("devtools-button").addEventListener("click", function () {
    if (window.eruda) { window.eruda.show(); return; }
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/eruda";
    script.onload = function () { window.eruda && window.eruda.init(); };
    document.head.appendChild(script);
  });
});
