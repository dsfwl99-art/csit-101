/* Lesson page: lesson.html?id=N (N = the lesson's unique id in data/lessons*.js) */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    if (document.body.getAttribute("data-page") !== "lesson") return;
    var esc = App.esc;
    var root = document.getElementById("lessonRoot");
    var lesson = App.lesson(App.param("id"));

    if (!lesson) {
      root.innerHTML = '<div class="card"><h1>Lesson not found</h1><p>This lesson does not exist.</p>' +
        '<a class="btn btn-primary" href="index.html">Go to the home page</a></div>';
      return;
    }

    var label = App.lessonLabel(lesson);
    var chapter = App.chapter(lesson.chapter);
    var chapterLessons = App.chapterLessons(lesson.chapter);
    document.title = label + ": " + lesson.title + " · CSIT-101";
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", label + " of CSIT-101 (Chapter " + lesson.chapter + "): " + lesson.short);

    // Previous / next follow the order of COURSE.lessons, across chapters.
    var pos = COURSE.lessons.indexOf(lesson);
    var prev = COURSE.lessons[pos - 1] || null;
    var next = COURSE.lessons[pos + 1] || null;
    var lastOfChapter = !next || next.chapter !== lesson.chapter;
    function pagerTitle(l) { return App.lessonCode(l) + " " + esc(l.title); }
    var TABS = [
      { id: "summary", label: "Summary" },
      { id: "terms", label: "Key Terms" },
      { id: "flashcards", label: "Flashcards" },
      { id: "quiz", label: "Quiz" }
    ];

    root.innerHTML =
      '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="index.html">Home</a> › <a href="index.html#chapter-' + lesson.chapter + '-title">Chapter ' + lesson.chapter + "</a> › " + label + "</nav>" +
      '<header class="lesson-header">' +
        '<p class="eyebrow">Chapter ' + lesson.chapter + " · Lesson " + lesson.num + " of " + chapterLessons.length + " · " + esc(lesson.slides) + "</p>" +
        "<h1>" + esc(lesson.title) + "</h1>" +
        '<div class="chips" id="lessonChips"></div>' +
      "</header>" +
      '<div class="tabs" role="tablist" aria-label="Lesson sections">' +
        TABS.map(function (t, i) {
          return '<button type="button" role="tab" class="tab" id="tab-' + t.id + '" aria-controls="panel-' + t.id + '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">' + t.label + "</button>";
        }).join("") +
      "</div>" +
      '<section class="prose" role="tabpanel" id="panel-summary" aria-labelledby="tab-summary" tabindex="0">' +
        '<h2 class="visually-hidden">Summary</h2>' + lesson.summary +
      "</section>" +
      '<section role="tabpanel" id="panel-terms" aria-labelledby="tab-terms" tabindex="0" hidden>' +
        "<h2>Key terms</h2>" +
        '<p class="muted">Every key term in this lesson, with a simple definition and the Arabic translation. All these terms are also in the flashcards.</p>' +
        '<ul class="term-list two-col">' + lesson.glossary.map(termHtml).join("") + "</ul>" +
      "</section>" +
      '<section role="tabpanel" id="panel-flashcards" aria-labelledby="tab-flashcards" tabindex="-1" hidden>' +
        '<h2 class="visually-hidden">Flashcards</h2><div id="lessonDeck"></div>' +
      "</section>" +
      '<section role="tabpanel" id="panel-quiz" aria-labelledby="tab-quiz" tabindex="-1" hidden>' +
        '<h2 class="visually-hidden">Quiz</h2><div id="lessonQuiz"></div>' +
      "</section>" +
      '<footer class="lesson-footer">' +
        '<div class="complete-row"><button type="button" class="btn" id="completeBtn"></button><span class="muted" id="completeNote"></span></div>' +
        '<nav class="pager" aria-label="Lessons">' +
          (prev ? '<a class="prev" href="' + App.lessonUrl(prev.id) + '"><span class="dir">← Previous lesson</span><span class="ttl">' + pagerTitle(prev) + "</span></a>" : "") +
          (!lastOfChapter
            ? '<a class="next" href="' + App.lessonUrl(next.id) + '"><span class="dir">Next lesson →</span><span class="ttl">' + pagerTitle(next) + "</span></a>"
            : '<a class="next" href="' + App.examUrl(lesson.chapter) + '"><span class="dir">Finished Chapter ' + lesson.chapter + "? →</span><span class=\"ttl\">Take the Chapter " + lesson.chapter + " Exam</span></a>") +
        "</nav>" +
        (lastOfChapter && next
          ? '<p class="muted" style="text-align:center;margin-top:14px">Or start the next chapter: <a href="' + App.lessonUrl(next.id) + '">' + App.lessonLabel(next) + ": " + esc(next.title) + "</a></p>"
          : "") +
      "</footer>";

    function termHtml(g) {
      return '<li class="term"><h3>' + esc(g.term) + "</h3>" +
        '<p class="def">' + esc(g.def) + "</p>" +
        '<p class="ar-line" dir="rtl" lang="ar">' + esc(g.ar) + "</p>" +
        (g.arNote ? '<p class="ar-note" dir="rtl" lang="ar">' + esc(g.arNote) + "</p>" : "") +
        "</li>";
    }

    /* ---- chips + complete button ---- */
    var completeBtn = document.getElementById("completeBtn");
    function drawStatus() {
      var p = Progress.get(lesson.id);
      var known = Progress.knownCount(lesson.id, lesson.glossary);
      document.getElementById("lessonChips").innerHTML =
        (p.done ? '<span class="chip chip-done">✓ Completed</span>' : "") +
        '<span class="chip">' + (p.best !== null ? "Best quiz: " + p.best + "%" : "Quiz: not taken") + "</span>" +
        '<span class="chip">Flashcards known: ' + known + "/" + lesson.glossary.length + "</span>";
      completeBtn.textContent = p.done ? "✓ Lesson completed (tap to undo)" : "Mark lesson as complete";
      completeBtn.className = "btn " + (p.done ? "btn-know" : "btn-primary");
      completeBtn.setAttribute("aria-pressed", String(p.done));
    }
    completeBtn.addEventListener("click", function () {
      var p = Progress.get(lesson.id);
      Progress.setDone(lesson.id, !p.done);
      document.getElementById("completeNote").textContent = !p.done ? "Saved. Good work!" : "";
    });
    document.addEventListener("progresschange", drawStatus);
    drawStatus();

    /* ---- tabs ---- */
    var mounted = {};
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    function show(id, focusTab) {
      if (!TABS.some(function (t) { return t.id === id; })) id = "summary";
      tabs.forEach(function (tab) {
        var on = tab.id === "tab-" + id;
        tab.setAttribute("aria-selected", String(on));
        tab.tabIndex = on ? 0 : -1;
        document.getElementById(tab.getAttribute("aria-controls")).hidden = !on;
        if (on && focusTab) tab.focus();
      });
      if (id === "flashcards" && !mounted.flashcards) {
        mounted.flashcards = true;
        Flashcards.mount(document.getElementById("lessonDeck"), lesson.glossary.map(function (g) {
          return { lessonId: lesson.id, term: g.term, def: g.def, ar: g.ar };
        }));
      }
      if (id === "quiz" && !mounted.quiz) {
        mounted.quiz = true;
        Quiz.mount(document.getElementById("lessonQuiz"), {
          title: label + " quiz",
          introHtml: "<p>10 questions about this lesson (multiple choice and True/False). No timer. After each answer you will see if it is correct and why.</p>",
          lessonId: lesson.id,
          bestScore: function () { return Progress.get(lesson.id).best; },
          draw: function () { return Quiz.drawLesson(lesson.id); },
          onFinish: function (pct) { Progress.recordQuiz(lesson.id, pct); },
          onReview: function () { setHash("summary"); show("summary", true); window.scrollTo(0, 0); }
        });
      }
    }
    /* After switching tabs further down the page, bring the start of the new panel into view. */
    var tablist = root.querySelector(".tabs");
    var headerEl = document.getElementById("siteHeader");
    function scrollToPanelTop() {
      var header = headerEl ? headerEl.offsetHeight : 0;
      var visiblePanel = root.querySelector('[role="tabpanel"]:not([hidden])');
      if (!visiblePanel) return;
      var panelTop = visiblePanel.getBoundingClientRect().top;
      var limit = header + tablist.offsetHeight;
      if (panelTop < limit) window.scrollBy(0, panelTop - limit - 8);
    }
    function setHash(id) {
      try { history.replaceState(null, "", "#" + id); } catch (e) { location.hash = id; }
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () {
        var id = tab.id.replace("tab-", "");
        setHash(id); show(id);
        scrollToPanelTop();
      });
      tab.addEventListener("keydown", function (e) {
        var n = null;
        if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
        if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
        if (e.key === "Home") n = 0;
        if (e.key === "End") n = tabs.length - 1;
        if (n !== null) {
          e.preventDefault(); e.stopPropagation();
          var id = tabs[n].id.replace("tab-", "");
          setHash(id); show(id, true);
          scrollToPanelTop();
        }
      });
    });
    window.addEventListener("hashchange", function () { show(location.hash.slice(1)); });
    show(location.hash.slice(1) || "summary");
  });
})();
