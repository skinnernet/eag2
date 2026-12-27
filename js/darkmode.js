document.addEventListener("DOMContentLoaded", function () {
  const checkbox = document.getElementById("darkModeCheckbox");
  if (!checkbox) return;
  let saved = false;
  try { saved = localStorage.getItem("darkModeOn") === "true"; } catch (e) {}
  checkbox.checked = saved;
  document.body.classList.toggle("dark-mode", saved);
  checkbox.addEventListener("change", function () {
    document.body.classList.toggle("dark-mode", checkbox.checked);
    try {
      if (checkbox.checked) localStorage.setItem("darkModeOn", "true");
      else localStorage.removeItem("darkModeOn");
    } catch (e) {}
  });
});
