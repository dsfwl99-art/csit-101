/* Theme: light / dark. Loaded in <head> so the page never flashes the wrong theme.
   Default = the system setting. When the student picks a theme, we remember it. */
(function () {
  var KEY = "csit101-theme";
  var root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function saved() {
    try { var v = localStorage.getItem(KEY); return v === "light" || v === "dark" ? v : null; }
    catch (e) { return null; }
  }
  function system() { return media && media.matches ? "dark" : "light"; }
  function apply(t) { root.setAttribute("data-theme", t); }

  apply(saved() || system());

  if (media) {
    var onChange = function () { if (!saved()) apply(system()); };
    if (media.addEventListener) media.addEventListener("change", onChange);
    else if (media.addListener) media.addListener(onChange);
  }

  window.Theme = {
    get: function () { return root.getAttribute("data-theme"); },
    set: function (t) {
      apply(t);
      try { localStorage.setItem(KEY, t); } catch (e) { /* storage not available */ }
    },
    toggle: function () { this.set(this.get() === "dark" ? "light" : "dark"); },
    useSystem: function () {
      try { localStorage.removeItem(KEY); } catch (e) {}
      apply(system());
    },
    isSystem: function () { return !saved(); }
  };
})();
