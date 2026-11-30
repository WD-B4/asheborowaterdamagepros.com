(function () {
  var nav = document.getElementById("sitenav");
  var btn = document.getElementById("menu-toggle");
  if (!nav || !btn) return;
  var BREAKPOINT = 900;
  function setOpen(open) {
    nav.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.documentElement.style.overflow = open ? "hidden" : "";
  }
  btn.addEventListener("click", function () { setOpen(!nav.classList.contains("open")); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
  window.addEventListener("resize", function () { if (window.innerWidth > BREAKPOINT) setOpen(false); });
  nav.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("#mobile-menu a")) setOpen(false); });
})();
