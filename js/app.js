/* Shared code: helpers, header, footer, settings, and the home page. */
(function () {
  var COURSE = window.COURSE;

  /* ---------------- Helpers ---------------- */
  var App = (window.App = {});

  App.esc = function (s) {
    return String(s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  };

  App.shuffle = function (arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  };

  App.lesson = function (id) {
    id = Number(id);
    for (var i = 0; i < COURSE.lessons.length; i++) if (COURSE.lessons[i].id === id) return COURSE.lessons[i];
    return null;
  };

  App.param = function (name) {
    try { return new URLSearchParams(window.location.search).get(name); } catch (e) { return null; }
  };

  App.lessonUrl = function (id, tab) { return "lesson.html?id=" + id + (tab ? "#" + tab : ""); };

  /* ---------------- Chapters ---------------- */
  // Every lesson gets a chapter (default 1) and a number inside its chapter (num).
  if (!Array.isArray(COURSE.chapters) || !COURSE.chapters.length) COURSE.chapters = [{ id: 1, title: COURSE.name, short: "" }];
  (function () {
    var counter = {};
    COURSE.lessons.forEach(function (l) {
      l.chapter = Number(l.chapter) || 1;
      counter[l.chapter] = (counter[l.chapter] || 0) + 1;
      l.num = counter[l.chapter];
    });
  })();

  App.chapter = function (id) {
    id = Number(id);
    for (var i = 0; i < COURSE.chapters.length; i++) if (COURSE.chapters[i].id === id) return COURSE.chapters[i];
    return null;
  };
  App.chapterLessons = function (id) {
    id = Number(id);
    return COURSE.lessons.filter(function (l) { return l.chapter === id; });
  };
  /* "1.3" = Chapter 1, Lesson 3 */
  App.lessonCode = function (l) { return l.chapter + "." + l.num; };
  App.lessonLabel = function (l) { return "Lesson " + App.lessonCode(l); };
  App.examUrl = function (chapterId) { return "exam.html?chapter=" + chapterId; };
  App.examTotal = function (chapterId) {
    var plan = (window.EXAM_PLANS || {})[chapterId] || {};
    return Object.keys(plan).reduce(function (a, k) { return a + plan[k]; }, 0);
  };

  /* Filter menus (glossary, flashcards): "all", "ch1", "ch2", or a lesson id. */
  App.filterOptionsHtml = function () {
    var html = '<option value="all">All chapters</option>';
    COURSE.chapters.forEach(function (c) {
      html += '<optgroup label="Chapter ' + c.id + ": " + App.esc(c.title) + '">' +
        '<option value="ch' + c.id + '">All of Chapter ' + c.id + "</option>" +
        App.chapterLessons(c.id).map(function (l) {
          return '<option value="' + l.id + '">' + App.lessonLabel(l) + ": " + App.esc(l.title) + "</option>";
        }).join("") + "</optgroup>";
    });
    return html;
  };
  App.lessonsForFilter = function (v) {
    v = String(v || "all");
    if (v === "all") return COURSE.lessons.slice();
    var m = /^ch(\d+)$/.exec(v);
    if (m) return App.chapterLessons(m[1]);
    var l = App.lesson(v);
    return l ? [l] : [];
  };
  /* Read ?lesson=3 or ?chapter=2 from the address bar and return a filter value, or null. */
  App.filterFromUrl = function () {
    var l = App.param("lesson");
    if (l && App.lesson(l)) return String(Number(l));
    var c = App.param("chapter");
    if (c && App.chapter(c)) return "ch" + Number(c);
    return null;
  };

  /* Arabic-friendly search normalisation: remove diacritics and unify letter forms. */
  App.normalize = function (s) {
    return String(s || "")
      .toLowerCase()
      .replace(/[ً-ْٰـ]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه");
  };

  /* ---------------- Icons ---------------- */
  var ICONS = {
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    moon: '<svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    sun: '<svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>'
  };
  App.ICONS = ICONS;

  /* ---------------- Header ---------------- */
  function renderHeader() {
    var header = document.getElementById("siteHeader");
    if (!header) return;
    var page = document.body.getAttribute("data-page");
    var currentLesson = page === "lesson" ? Number(App.param("id")) : null;

    function navLink(href, label, key) {
      return '<li><a href="' + href + '"' + (page === key ? ' aria-current="page"' : "") + ">" + label + "</a></li>";
    }
    var lessonLinks = COURSE.chapters.map(function (c) {
      return '<p class="nav-lessons-title">Chapter ' + c.id + ": " + App.esc(c.title) + "</p>" +
        '<ul class="nav-lessons">' + App.chapterLessons(c.id).map(function (l) {
          return '<li><a href="' + App.lessonUrl(l.id) + '"' + (currentLesson === l.id ? ' aria-current="page"' : "") + ">" +
            App.lessonCode(l) + " " + App.esc(l.title) + "</a></li>";
        }).join("") + "</ul>";
    }).join("");

    header.innerHTML =
      '<div class="container header-inner">' +
        '<a class="brand" href="index.html"><span class="brand-mark" aria-hidden="true">AI</span>' +
          '<span class="brand-text">CSIT-101<span class="brand-sub">Intro to AI</span></span></a>' +
        '<nav class="main-nav" id="mainNav" aria-label="Main">' +
          '<ul class="nav-main">' +
            navLink("index.html", "Home", "home") +
            navLink("glossary.html", "Glossary", "glossary") +
            navLink("flashcards.html", "All Flashcards", "flashcards") +
            navLink("exam.html", "Exams", "exam") +
          "</ul>" +
          lessonLinks +
        "</nav>" +
        '<button type="button" class="icon-btn theme-toggle" id="themeToggle" aria-label="Switch to dark mode">' + ICONS.moon + ICONS.sun + "</button>" +
        '<button type="button" class="icon-btn" id="settingsBtn" aria-label="Settings" aria-haspopup="dialog">' + ICONS.gear + "</button>" +
        '<button type="button" class="icon-btn menu-toggle" id="menuToggle" aria-label="Open menu" aria-expanded="false" aria-controls="mainNav">' + ICONS.menu + "</button>" +
      "</div>";

    // Theme toggle
    var themeBtn = document.getElementById("themeToggle");
    function syncThemeLabel() {
      var dark = window.Theme && Theme.get() === "dark";
      themeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
      themeBtn.setAttribute("title", dark ? "Light mode" : "Dark mode");
    }
    syncThemeLabel();
    themeBtn.addEventListener("click", function () { Theme.toggle(); syncThemeLabel(); });

    // Mobile menu
    var menuBtn = document.getElementById("menuToggle");
    var nav = document.getElementById("mainNav");
    function setMenu(open) {
      nav.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menuBtn.innerHTML = open ? ICONS.close : ICONS.menu;
    }
    menuBtn.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
    });
    document.addEventListener("click", function (e) {
      if (!nav.classList.contains("open")) return;
      // composedPath() still lists the header even if the clicked icon was just replaced.
      var path = e.composedPath ? e.composedPath() : [];
      if (path.indexOf(header) !== -1 || header.contains(e.target)) return;
      setMenu(false);
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });

    document.getElementById("settingsBtn").addEventListener("click", openSettings);
  }

  /* ---------------- Settings dialog ---------------- */
  var dialog;
  function buildSettings() {
    dialog = document.createElement("dialog");
    dialog.id = "settingsDialog";
    dialog.setAttribute("aria-labelledby", "settingsTitle");
    dialog.innerHTML =
      '<div class="dialog-body">' +
        '<h2 id="settingsTitle">Settings <button type="button" class="icon-btn" data-close aria-label="Close settings">' + ICONS.close + "</button></h2>" +
        '<div class="dialog-section">' +
          "<h3>Theme</h3>" +
          '<div class="btn-row" role="group" aria-label="Theme">' +
            '<button type="button" class="btn btn-small" data-theme-choice="light">Light</button>' +
            '<button type="button" class="btn btn-small" data-theme-choice="dark">Dark</button>' +
            '<button type="button" class="btn btn-small" data-theme-choice="system">Same as device</button>' +
          "</div>" +
        "</div>" +
        '<div class="dialog-section">' +
          "<h3>Progress</h3>" +
          '<p class="muted">Your progress is saved only in this browser, on this device.</p>' +
          '<button type="button" class="btn btn-danger" id="resetStart">Reset progress</button>' +
          '<div class="confirm-box" id="resetConfirm" hidden>' +
            "<p><strong>Are you sure?</strong> This deletes all your progress: completed lessons, quiz scores, and known flashcards. You cannot undo this.</p>" +
            '<div class="btn-row"><button type="button" class="btn btn-danger" id="resetYes">Yes, reset everything</button>' +
            '<button type="button" class="btn" id="resetNo">Cancel</button></div>' +
          "</div>" +
          '<p class="muted" id="resetDone" role="status" hidden>Progress has been reset.</p>' +
        "</div>" +
      "</div>";
    document.body.appendChild(dialog);

    dialog.querySelector("[data-close]").addEventListener("click", closeSettings);
    dialog.addEventListener("click", function (e) { if (e.target === dialog) closeSettings(); });

    dialog.querySelectorAll("[data-theme-choice]").forEach(function (b) {
      b.addEventListener("click", function () {
        var v = b.getAttribute("data-theme-choice");
        if (v === "system") Theme.useSystem(); else Theme.set(v);
        syncThemeButtons();
        var tb = document.getElementById("themeToggle");
        if (tb) tb.setAttribute("aria-label", Theme.get() === "dark" ? "Switch to light mode" : "Switch to dark mode");
      });
    });

    var start = dialog.querySelector("#resetStart");
    var box = dialog.querySelector("#resetConfirm");
    var done = dialog.querySelector("#resetDone");
    start.addEventListener("click", function () { box.hidden = false; done.hidden = true; dialog.querySelector("#resetNo").focus(); });
    dialog.querySelector("#resetNo").addEventListener("click", function () { box.hidden = true; start.focus(); });
    dialog.querySelector("#resetYes").addEventListener("click", function () {
      Progress.reset();
      box.hidden = true; done.hidden = false; start.focus();
    });
  }
  function syncThemeButtons() {
    if (!dialog) return;
    var current = Theme.isSystem() ? "system" : Theme.get();
    dialog.querySelectorAll("[data-theme-choice]").forEach(function (b) {
      var on = b.getAttribute("data-theme-choice") === current;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", String(on));
    });
  }
  var lastFocus = null;
  function openSettings() {
    if (!dialog) buildSettings();
    lastFocus = document.activeElement;
    syncThemeButtons();
    dialog.querySelector("#resetConfirm").hidden = true;
    dialog.querySelector("#resetDone").hidden = true;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }
  function closeSettings() {
    if (typeof dialog.close === "function") dialog.close(); else dialog.removeAttribute("open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------------- Footer ---------------- */
  function renderFooter() {
    var f = document.getElementById("siteFooter");
    if (!f) return;
    f.innerHTML = '<div class="container"><p>CSIT-101 · Introduction to Artificial Intelligence. ' +
      "A study site based only on the course slides. Always check the official slides before your exam.</p></div>";
  }

  /* ---------------- Home page ---------------- */
  function renderHome() {
    var overallBar = document.getElementById("overallBar");
    var overallPct = document.getElementById("overallPct");
    var overallInfo = document.getElementById("overallInfo");
    var list = document.getElementById("chapterList");
    if (!list) return;

    function lessonCard(l) {
      var p = Progress.get(l.id);
      var lp = Progress.lessonPercent(l);
      var known = Progress.knownCount(l.id, l.glossary);
      var chips = "";
      if (p.done) chips += '<span class="chip chip-done">✓ Completed</span>';
      chips += '<span class="chip">' + (p.best !== null ? "Best quiz: " + p.best + "%" : "Quiz: not taken") + "</span>";
      chips += '<span class="chip">Cards: ' + known + "/" + l.glossary.length + "</span>";
      return '<li><a class="card lesson-card" href="' + App.lessonUrl(l.id) + '">' +
        '<span class="num">' + App.lessonLabel(l) + "</span>" +
        "<h3>" + App.esc(l.title) + "</h3>" +
        "<p>" + App.esc(l.short) + "</p>" +
        '<div class="progress progress-sm" role="progressbar" aria-label="' + App.lessonLabel(l) + ' progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + lp + '"><span style="width:' + lp + '%"></span></div>' +
        '<div class="lesson-meta">' + chips + "</div>" +
        "</a></li>";
    }

    function draw() {
      var pct = Progress.overallPercent(COURSE.lessons);
      overallBar.style.width = pct + "%";
      overallPct.textContent = pct + "%";
      document.getElementById("overallProgress").setAttribute("aria-valuenow", pct);
      var done = COURSE.lessons.filter(function (l) { return Progress.get(l.id).done; }).length;
      overallInfo.textContent = done + " of " + COURSE.lessons.length + " lessons completed in " +
        COURSE.chapters.length + " chapter" + (COURSE.chapters.length === 1 ? "" : "s");

      list.innerHTML = COURSE.chapters.map(function (c) {
        var lessons = App.chapterLessons(c.id);
        var cp = Progress.overallPercent(lessons);
        var cDone = lessons.filter(function (l) { return Progress.get(l.id).done; }).length;
        var exam = Progress.examBest(c.id);
        var titleId = "chapter-" + c.id + "-title";
        return '<section class="chapter-block" aria-labelledby="' + titleId + '">' +
          '<div class="chapter-head">' +
            '<p class="eyebrow">Chapter ' + c.id + "</p>" +
            '<h2 id="' + titleId + '">' + App.esc(c.title) + "</h2>" +
            (c.short ? '<p class="chapter-short">' + App.esc(c.short) + "</p>" : "") +
            '<div class="chapter-progress"><div class="progress" role="progressbar" aria-label="Chapter ' + c.id + ' progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + cp + '"><span style="width:' + cp + '%"></span></div><strong>' + cp + "%</strong></div>" +
            '<p class="muted chapter-info">' + cDone + " of " + lessons.length + " lessons completed" +
              (exam !== null ? " · Chapter exam best score: " + exam + "%" : "") + "</p>" +
            '<div class="chapter-links">' +
              '<a class="btn btn-primary btn-small" href="' + App.examUrl(c.id) + '">📝 Chapter ' + c.id + " exam</a>" +
              '<a class="btn btn-small" href="flashcards.html?chapter=' + c.id + '">🃏 Chapter ' + c.id + " flashcards</a>" +
              '<a class="btn btn-small" href="glossary.html?chapter=' + c.id + '">📖 Chapter ' + c.id + " terms</a>" +
            "</div>" +
          "</div>" +
          '<ul class="lesson-grid">' + lessons.map(lessonCard).join("") + "</ul>" +
        "</section>";
      }).join("");
    }
    draw();
    document.addEventListener("progresschange", draw);
  }

  /* ---------------- Boot ---------------- */
  document.addEventListener("DOMContentLoaded", function () {
    renderHeader();
    renderFooter();
    if (document.body.getAttribute("data-page") === "home") renderHome();
  });
})();
