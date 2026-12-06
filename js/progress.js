/* Progress tracking, saved in localStorage.
   If storage is blocked (private mode, etc.), progress is kept in memory for this visit only. */
window.Progress = (function () {
  var KEY = "csit101-progress-v1";
  var data = null;

  function blank() { return { lessons: {}, examBest: null, exams: {} }; }

  function load() {
    if (data) return data;
    try {
      var raw = localStorage.getItem(KEY);
      data = raw ? JSON.parse(raw) : blank();
    } catch (e) {
      data = blank();
    }
    if (!data || typeof data !== "object") data = blank();
    if (!data.lessons || typeof data.lessons !== "object") data.lessons = {};
    return data;
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* storage not available */ }
    try { document.dispatchEvent(new CustomEvent("progresschange")); } catch (e) {}
  }

  function lesson(id) {
    var d = load();
    var l = d.lessons[id];
    if (!l) l = d.lessons[id] = { done: false, best: null, known: [] };
    if (!Array.isArray(l.known)) l.known = [];
    return l;
  }

  function slug(text) {
    return String(text).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  return {
    slug: slug,
    get: lesson,

    setDone: function (id, value) { lesson(id).done = !!value; save(); },

    recordQuiz: function (id, pct) {
      var l = lesson(id);
      if (l.best === null || pct > l.best) l.best = pct;
      save();
    },

    /* Chapter exams. Chapter 1 keeps the old "examBest" field so saved scores still work. */
    recordExam: function (pct, chapter) {
      var d = load();
      chapter = Number(chapter) || 1;
      if (chapter === 1) {
        if (d.examBest === null || d.examBest === undefined || pct > d.examBest) d.examBest = pct;
      } else {
        if (!d.exams || typeof d.exams !== "object") d.exams = {};
        var b = d.exams[chapter];
        if (b === null || b === undefined || pct > b) d.exams[chapter] = pct;
      }
      save();
    },
    examBest: function (chapter) {
      var d = load();
      chapter = Number(chapter) || 1;
      var b = chapter === 1 ? d.examBest : (d.exams && typeof d.exams === "object" ? d.exams[chapter] : null);
      return b === undefined ? null : b;
    },

    isKnown: function (id, term) { return lesson(id).known.indexOf(slug(term)) !== -1; },
    setKnown: function (id, term, known) {
      var l = lesson(id), s = slug(term), i = l.known.indexOf(s);
      if (known && i === -1) l.known.push(s);
      if (!known && i !== -1) l.known.splice(i, 1);
      save();
    },
    /* Count only terms that are still in the glossary. */
    knownCount: function (id, glossary) {
      var l = lesson(id);
      return glossary.filter(function (g) { return l.known.indexOf(slug(g.term)) !== -1; }).length;
    },

    /* Lesson progress (0–100): completed 40% + best quiz 40% + flashcards known 20%. */
    lessonPercent: function (les) {
      var l = lesson(les.id);
      var total = les.glossary.length;
      var known = this.knownCount(les.id, les.glossary);
      var p = (l.done ? 40 : 0) + (l.best || 0) * 0.4 + (total ? (known / total) * 20 : 0);
      return Math.round(p);
    },
    overallPercent: function (lessons) {
      var self = this;
      if (!lessons.length) return 0;
      var sum = lessons.reduce(function (a, les) { return a + self.lessonPercent(les); }, 0);
      return Math.round(sum / lessons.length);
    },

    reset: function () {
      data = blank();
      try { localStorage.removeItem(KEY); } catch (e) {}
      try { document.dispatchEvent(new CustomEvent("progresschange")); } catch (e) {}
    }
  };
})();
