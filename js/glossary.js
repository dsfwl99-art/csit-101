/* Full glossary page: all terms A–Z, search (English + Arabic), filter by lesson. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    if (document.body.getAttribute("data-page") !== "glossary") return;
    var esc = App.esc;
    var search = document.getElementById("gSearch");
    var filter = document.getElementById("gFilter");
    var list = document.getElementById("gList");
    var count = document.getElementById("gCount");

    filter.innerHTML = '<option value="all">All lessons</option>' + COURSE.lessons.map(function (l) {
      return '<option value="' + l.id + '">Lesson ' + l.id + ": " + esc(l.title) + "</option>";
    }).join("");

    var all = [];
    COURSE.lessons.forEach(function (l) {
      l.glossary.forEach(function (g) {
        all.push({
          lessonId: l.id, term: g.term, def: g.def, ar: g.ar, arNote: g.arNote || "",
          hay: App.normalize([g.term, g.def, g.ar, g.arNote || ""].join(" "))
        });
      });
    });
    all.sort(function (a, b) { return a.term.localeCompare(b.term, "en", { sensitivity: "base" }); });

    function draw() {
      var q = App.normalize(search.value.trim());
      var f = filter.value;
      var items = all.filter(function (t) {
        return (f === "all" || String(t.lessonId) === f) && (!q || t.hay.indexOf(q) !== -1);
      });
      count.textContent = items.length + (items.length === 1 ? " term" : " terms");
      if (!items.length) {
        list.innerHTML = '<p class="empty-state">No terms found. Try another word, or choose "All lessons".</p>';
        return;
      }
      var groups = {};
      var order = [];
      items.forEach(function (t) {
        var letter = t.term.charAt(0).toUpperCase();
        if (!/[A-Z]/.test(letter)) letter = "#";
        if (!groups[letter]) { groups[letter] = []; order.push(letter); }
        groups[letter].push(t);
      });
      list.innerHTML = order.map(function (letter) {
        return '<section class="letter-group" aria-labelledby="letter-' + letter + '">' +
          '<h2 class="letter-heading" id="letter-' + letter + '">' + letter + "</h2>" +
          '<ul class="term-list two-col">' + groups[letter].map(function (t) {
            return '<li class="term"><div class="term-head"><h3>' + esc(t.term) + "</h3>" +
              '<a class="chip chip-accent" href="' + App.lessonUrl(t.lessonId, "terms") + '" aria-label="Go to lesson ' + t.lessonId + '">Lesson ' + t.lessonId + "</a></div>" +
              '<p class="def">' + esc(t.def) + "</p>" +
              '<p class="ar-line" dir="rtl" lang="ar">' + esc(t.ar) + "</p>" +
              (t.arNote ? '<p class="ar-note" dir="rtl" lang="ar">' + esc(t.arNote) + "</p>" : "") +
              "</li>";
          }).join("") + "</ul></section>";
      }).join("");
    }

    search.addEventListener("input", draw);
    filter.addEventListener("change", draw);
    var startLesson = App.param("lesson");
    if (startLesson && App.lesson(startLesson)) filter.value = String(startLesson);
    draw();
  });
})();
