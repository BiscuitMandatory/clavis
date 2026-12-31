// Runs before first paint (classic, render-blocking, tiny): applies a stored theme choice and marks JS as available.
(function () {
  var root = document.documentElement;
  root.classList.add("js");
  try {
    var stored = window.localStorage.getItem("clavis-theme");
    if (stored === "light" || stored === "dark") {
      root.setAttribute("data-theme", stored);
    }
  } catch (error) {
    // Storage can be blocked (private mode, policy). The OS preference still applies through CSS.
  }
})();
