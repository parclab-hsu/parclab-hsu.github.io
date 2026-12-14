/* Image lightbox: a link that wraps an <img> and points to an image file opens
 * the image in an overlay on the same page instead of a new tab.
 * Close: 닫기 button, Esc, click on the backdrop, or the browser/phone back button
 * (opening pushes one history entry). Ctrl/Cmd/Shift/middle click keeps the
 * browser default (new tab). */
(function () {
  "use strict";
  var IMG_RE = /\.(webp|png|jpe?g|gif|svg|avif)(\?.*)?$/i;
  var en = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0 ||
           /\/en\//.test(location.pathname);
  var T = en
    ? { close: "Close", open: "Open original", hint: "Esc or Back to close · click the image to zoom",
        hintTouch: "Close or Back to return · tap the image to zoom",
        dialog: "Enlarged image" }
    : { close: "닫기", open: "원본 새 탭", hint: "Esc·뒤로 가기로 닫기 · 그림을 누르면 확대/축소",
        hintTouch: "닫기·뒤로 가기로 돌아가기 · 그림을 누르면 확대/축소",
        dialog: "확대한 그림" };

  var css =
    ".lb-ov{position:fixed;inset:0;z-index:10000;background:rgba(10,14,24,.97);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);display:flex;flex-direction:column}" +
    ".lb-bar{display:flex;align-items:center;gap:.5rem;padding:.5rem .75rem;color:#e8ecf3;font-size:.8rem;flex:0 0 auto}" +
    ".lb-cap{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;opacity:.85}" +
    ".lb-btn{flex:0 0 auto;display:inline-flex;align-items:center;gap:.3rem;border:1px solid rgba(255,255,255,.35);" +
    "border-radius:.4rem;background:rgba(255,255,255,.08);color:#fff!important;padding:.45rem .8rem;font:inherit;" +
    "font-size:.8rem;cursor:pointer;text-decoration:none!important;line-height:1}" +
    ".lb-btn:hover,.lb-btn:focus-visible{background:rgba(255,255,255,.2);outline:2px solid #ff9a3c;outline-offset:1px}" +
    ".lb-close{background:#ff7a1a;border-color:#ff7a1a;font-weight:700}" +
    ".lb-close:hover,.lb-close:focus-visible{background:#ff8f3d}" +
    ".lb-x{font-size:1.05rem;line-height:.8}" +
    ".lb-wrap{flex:1 1 auto;overflow:auto;display:flex;align-items:center;justify-content:center;padding:0 .75rem;" +
    "-webkit-overflow-scrolling:touch;overscroll-behavior:contain}" +
    ".lb-wrap img{max-width:100%;max-height:100%;object-fit:contain;cursor:zoom-in;background:#fff;border-radius:.25rem;" +
    "box-shadow:0 6px 30px rgba(0,0,0,.5)}" +
    ".lb-wrap.lb-zoom{display:block}" +
    ".lb-wrap.lb-zoom img{max-width:none;max-height:none;cursor:zoom-out;margin:auto}" +
    ".lb-hint{flex:0 0 auto;text-align:center;color:#aeb6c4;font-size:.7rem;padding:.4rem .75rem .6rem}" +
    "body.lb-lock{overflow:hidden}" +
    "@media (max-width:700px){.lb-open-t{display:none}.lb-cap{font-size:.72rem}}";

  var ov = null, imgEl, capEl, openEl, wrapEl, closeEl, lastFocus = null, pushed = false;

  function build() {
    var st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);
    ov = document.createElement("div");
    ov.className = "lb-ov";
    ov.hidden = true;
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-modal", "true");
    ov.setAttribute("aria-label", T.dialog);
    ov.innerHTML =
      '<div class="lb-bar"><span class="lb-cap"></span>' +
      '<a class="lb-btn lb-open" target="_blank" rel="noopener">↗<span class="lb-open-t"> ' + T.open + '</span></a>' +
      '<button type="button" class="lb-btn lb-close"><span class="lb-x" aria-hidden="true">✕</span> ' + T.close + '</button></div>' +
      '<div class="lb-wrap"><img alt=""></div>' +
      '<div class="lb-hint">' + (window.matchMedia && matchMedia("(pointer:coarse)").matches ? T.hintTouch : T.hint) + '</div>';
    document.body.appendChild(ov);
    imgEl = ov.querySelector(".lb-wrap img");
    capEl = ov.querySelector(".lb-cap");
    openEl = ov.querySelector(".lb-open");
    wrapEl = ov.querySelector(".lb-wrap");
    closeEl = ov.querySelector(".lb-close");

    closeEl.addEventListener("click", requestClose);
    // Click on the dark area (not the image or the toolbar buttons) closes.
    ov.addEventListener("click", function (e) {
      if (e.target === ov || e.target === wrapEl || e.target.classList.contains("lb-bar") ||
          e.target.classList.contains("lb-hint")) requestClose();
    });
    imgEl.addEventListener("click", function () {
      wrapEl.classList.toggle("lb-zoom");
    });
    document.addEventListener("keydown", function (e) {
      if (ov.hidden) return;
      if (e.key === "Escape") { e.preventDefault(); requestClose(); }
      else if (e.key === "Tab") {           // keep focus inside the dialog
        var f = [openEl, closeEl];
        var i = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus();
      }
    });
    window.addEventListener("popstate", function () {
      if (!ov.hidden) { pushed = false; hide(); }
    });
  }

  function show(href, alt, from) {
    if (!ov) build();
    lastFocus = from;
    imgEl.src = href;
    imgEl.alt = alt || "";
    capEl.textContent = alt || "";
    openEl.href = href;
    wrapEl.classList.remove("lb-zoom");
    ov.hidden = false;
    document.body.classList.add("lb-lock");
    try { history.pushState({ lightbox: 1 }, "", location.href); pushed = true; } catch (e) { pushed = false; }
    closeEl.focus();
  }

  function hide() {
    ov.hidden = true;
    document.body.classList.remove("lb-lock");
    imgEl.removeAttribute("src");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  // Close via button/Esc/backdrop: step back over the entry we pushed so the
  // Back button is not "used up"; popstate then hides the overlay.
  function requestClose() {
    if (ov.hidden) return;
    if (pushed) { pushed = false; history.back(); setTimeout(function () { if (!ov.hidden) hide(); }, 400); }
    else hide();
  }

  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || !a.querySelector("img")) return;
    var href = a.getAttribute("href");
    if (!IMG_RE.test(href)) return;
    if (a.closest(".lb-ov")) return;
    e.preventDefault();
    var img = a.querySelector("img");
    show(a.href, img.getAttribute("alt"), a);
  });
})();
