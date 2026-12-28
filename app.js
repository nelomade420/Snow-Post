(function () {
  var root = document.documentElement;
  var themeColor = document.querySelector('meta[name="theme-color"]');
  var buttons = document.querySelectorAll("[data-set-theme]");

  var colors = {
    light: "#d7e6f2",
    deep: "#0d2138",
  };

  function currentTheme() {
    return root.getAttribute("data-theme") === "deep" ? "deep" : "light";
  }

  function applyTheme(theme) {
    var next = theme === "deep" ? "deep" : "light";
    root.setAttribute("data-theme", next);
    if (themeColor) {
      themeColor.setAttribute("content", colors[next]);
    }
    buttons.forEach(function (button) {
      var on = button.getAttribute("data-set-theme") === next;
      button.setAttribute("aria-pressed", on ? "true" : "false");
    });
    try {
      localStorage.setItem("snow-post-theme", next);
    } catch (e) {}
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyTheme(button.getAttribute("data-set-theme"));
    });
  });

  applyTheme(currentTheme());

  try {
    var params = new URLSearchParams(location.search);
    if (params.get("theme") === "deep" || params.get("theme") === "light") {
      applyTheme(params.get("theme"));
    }
  } catch (e) {}
})();
