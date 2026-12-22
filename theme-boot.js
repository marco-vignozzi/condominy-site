// Applies the saved theme before the first paint (an external file: the CSP forbids inline scripts).
// Keep the key and the default in step with src/theme.ts.
(function () {
  var t = null;
  try { t = JSON.parse(localStorage.getItem("rk-theme")); } catch (e) {}
  var styles = ["registro", "notte", "cortile"];
  if (!t || styles.indexOf(t.style) < 0) t = { style: "registro", mode: "light" };
  var d = document.documentElement.dataset;
  d.themeStyle = t.style;
  d.themeMode = t.mode;
})();
