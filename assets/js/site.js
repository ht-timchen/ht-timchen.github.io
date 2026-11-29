(function () {
  var toggle = document.querySelector(".site-nav__toggle");
  var panel = document.querySelector(".site-nav__panel");
  if (!toggle || !panel) return;

  function setMenuOpen(open) {
    document.body.classList.toggle("site-nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  toggle.addEventListener("click", function () {
    setMenuOpen(toggle.getAttribute("aria-expanded") === "false");
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      toggle.focus();
    }
  });

  panel.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setMenuOpen(false);
    });
  });
})();

(function () {
  var btn = document.getElementById("back-to-top");
  if (!btn) return;

  var shown = false;
  window.addEventListener("scroll", function () {
    var shouldShow = window.scrollY > 400;
    if (shouldShow !== shown) {
      shown = shouldShow;
      btn.classList.toggle("is-visible", shown);
    }
  }, { passive: true });

  btn.addEventListener("click", function () {
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });
})();
