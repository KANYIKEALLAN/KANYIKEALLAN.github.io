(function () {
  var tabs = document.querySelectorAll("[data-player-tab]");
  var panels = document.querySelectorAll("[data-player-panel]");

  function showPanel(id) {
    tabs.forEach(function (tab) {
      var on = tab.getAttribute("data-player-tab") === id;
      tab.setAttribute("aria-selected", on ? "true" : "false");
    });
    panels.forEach(function (panel) {
      var on = panel.getAttribute("data-player-panel") === id;
      panel.classList.toggle("is-active", on);
      panel.hidden = !on;
      var frame = panel.querySelector("iframe[data-src]");
      if (on && frame && !frame.getAttribute("src")) {
        frame.setAttribute("src", frame.getAttribute("data-src"));
      }
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      showPanel(tab.getAttribute("data-player-tab"));
    });
  });

  if (tabs.length) {
    showPanel(tabs[0].getAttribute("data-player-tab"));
  }

  function copyText(value, statusEl, label) {
    function done(ok) {
      if (!statusEl) return;
      statusEl.textContent = ok ? (label + " copied.") : "Copy failed. Select the text and copy it yourself.";
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(function () { done(true); }).catch(function () { done(false); });
      return;
    }
    var area = document.createElement("textarea");
    area.value = value;
    document.body.appendChild(area);
    area.select();
    try { done(document.execCommand("copy")); } catch (err) { done(false); }
    document.body.removeChild(area);
  }

  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = document.querySelector(btn.getAttribute("data-copy"));
      var status = document.querySelector(btn.getAttribute("data-copy-status"));
      if (!target) return;
      var label = btn.getAttribute("data-copy-label") || "Text";
      copyText(target.textContent.trim(), status, label);
    });
  });
})();
