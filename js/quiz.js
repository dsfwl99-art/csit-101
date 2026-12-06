/* Quiz engine: used by lesson quizzes and the final exam. */
window.Quiz = (function () {
  var PASS = 70; // percent needed to "pass"
  var LETTERS = ["A", "B", "C", "D"];

  function esc(s) { return App.esc(s); }

  /* Turn a bank item into a ready question with shuffled options. */
  function prepare(raw, lessonId) {
    var options;
    if (typeof raw.tf === "boolean") {
      options = [{ text: "True", correct: raw.tf === true }, { text: "False", correct: raw.tf === false }];
    } else {
      options = App.shuffle(raw.o.map(function (t, i) { return { text: t, correct: i === 0 }; }));
    }
    return { lesson: lessonId, q: raw.q, type: typeof raw.tf === "boolean" ? "tf" : "mcq", options: options, explain: raw.e };
  }

  /* Take n questions from one lesson, about 30% true/false. */
  function takeFromLesson(lessonId, n) {
    var bank = (window.QUIZ_BANK && window.QUIZ_BANK[lessonId]) || [];
    var tf = App.shuffle(bank.filter(function (b) { return typeof b.tf === "boolean"; }));
    var mcq = App.shuffle(bank.filter(function (b) { return typeof b.tf !== "boolean"; }));
    var nTf = Math.min(tf.length, Math.round(n * 0.3));
    var nMcq = Math.min(mcq.length, n - nTf);
    var picked = mcq.slice(0, nMcq).concat(tf.slice(0, nTf));
    // If one type ran short, fill from the other.
    var rest = mcq.slice(nMcq).concat(tf.slice(nTf));
    while (picked.length < n && rest.length) picked.push(rest.shift());
    return picked.map(function (raw) { return prepare(raw, lessonId); });
  }

  function drawLesson(lessonId) { return App.shuffle(takeFromLesson(lessonId, 10)); }

  function drawExam(chapterId) {
    var plan = (window.EXAM_PLANS || {})[chapterId || 1] || {};
    var all = [];
    Object.keys(plan).forEach(function (id) { all = all.concat(takeFromLesson(Number(id), plan[id])); });
    return App.shuffle(all);
  }

  function cite(lessonId) {
    var l = App.lesson(lessonId);
    return l ? App.lessonLabel(l) + ": " + l.title : "";
  }

  /*
   * mount(root, opts)
   *  opts.draw()        -> array of questions
   *  opts.title         -> heading on the start screen
   *  opts.introHtml     -> extra HTML on the start screen
   *  opts.bestScore()   -> best score so far (or null)
   *  opts.onFinish(pct) -> save the score
   *  opts.lessonId      -> for "Review this lesson" (lesson quizzes)
   *  opts.onReview()    -> called by "Review this lesson"
   */
  function mount(root, opts) {
    var questions = [], index = 0, score = 0, answers = [];

    function startScreen() {
      var best = opts.bestScore ? opts.bestScore() : null;
      root.innerHTML =
        '<div class="quiz quiz-start card">' +
          "<h2>" + esc(opts.title) + "</h2>" +
          (opts.introHtml || "") +
          (best !== null ? '<p><span class="chip chip-accent">Your best score: ' + best + "%</span></p>" : "") +
          '<button type="button" class="btn btn-primary" data-start>Start quiz</button>' +
        "</div>";
      root.querySelector("[data-start]").addEventListener("click", start);
    }

    function start() {
      questions = opts.draw();
      index = 0; score = 0; answers = [];
      showQuestion();
    }

    function showQuestion() {
      var q = questions[index];
      var total = questions.length;
      var pct = Math.round((index / total) * 100);
      root.innerHTML =
        '<div class="quiz card">' +
          '<div class="quiz-top"><span>Question ' + (index + 1) + " of " + total + "</span><span>Score: " + score + "</span></div>" +
          '<div class="progress" role="progressbar" aria-label="Quiz progress" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + index + '"><span style="width:' + pct + '%"></span></div>' +
          '<p class="q-type">' + (q.type === "tf" ? "True or False" : "Multiple choice") + "</p>" +
          '<h3 class="q-text" tabindex="-1">' + esc(q.q) + "</h3>" +
          '<div class="options" role="group" aria-label="Answer options">' +
            q.options.map(function (o, i) {
              return '<button type="button" class="option" data-i="' + i + '">' +
                '<span class="opt-letter" aria-hidden="true">' + (q.type === "tf" ? (o.text === "True" ? "T" : "F") : LETTERS[i]) + "</span>" +
                '<span class="opt-text">' + esc(o.text) + "</span>" +
                '<span class="opt-mark" aria-hidden="true"></span></button>';
            }).join("") +
          "</div>" +
          '<div class="feedback" aria-live="polite"></div>' +
          '<div class="btn-row"><button type="button" class="btn btn-primary" data-next hidden>' +
            (index + 1 < total ? "Next question →" : "See my results") + "</button></div>" +
        "</div>";

      root.querySelectorAll(".option").forEach(function (btn) {
        btn.addEventListener("click", function () { answer(Number(btn.getAttribute("data-i"))); });
      });
      root.querySelector("[data-next]").addEventListener("click", function () {
        index++;
        if (index < questions.length) showQuestion(); else results();
      });
      var h = root.querySelector(".q-text");
      if (index > 0) h.focus({ preventScroll: true });
      if (index > 0) scrollToQuiz();
    }

    function answer(i) {
      var q = questions[index];
      var chosen = q.options[i];
      var correctIdx = q.options.findIndex(function (o) { return o.correct; });
      var ok = chosen.correct;
      if (ok) score++;
      answers.push({ q: q, chosen: chosen.text, correct: q.options[correctIdx].text, ok: ok });

      root.querySelectorAll(".option").forEach(function (btn, j) {
        btn.disabled = true;
        var mark = btn.querySelector(".opt-mark");
        if (j === correctIdx) { btn.classList.add("is-correct"); mark.textContent = "✓"; btn.setAttribute("aria-label", q.options[j].text + " (correct answer)"); }
        else if (j === i) { btn.classList.add("is-wrong"); mark.textContent = "✗"; btn.setAttribute("aria-label", q.options[j].text + " (your answer, wrong)"); }
        else btn.classList.add("is-dim");
      });

      var fb = root.querySelector(".feedback");
      fb.className = "feedback " + (ok ? "ok" : "bad");
      fb.innerHTML =
        '<p class="fb-title">' + (ok ? "✓ Correct!" : "✗ Not correct. The right answer is: " + esc(q.options[correctIdx].text)) + "</p>" +
        "<p>" + esc(q.explain) + "</p>" +
        '<p class="cite">Source: ' + esc(cite(q.lesson)) + "</p>";
      root.querySelector(".quiz-top span:last-child").textContent = "Score: " + score;
      var next = root.querySelector("[data-next]");
      next.hidden = false;
      next.focus({ preventScroll: true });
    }

    function results() {
      var total = questions.length;
      var pct = Math.round((score / total) * 100);
      if (opts.onFinish) opts.onFinish(pct);
      var wrong = answers.filter(function (a) { return !a.ok; });
      var pass = pct >= PASS;

      var reviewHtml = "";
      if (opts.lessonId) {
        reviewHtml = '<button type="button" class="btn" data-review>Review this lesson</button>';
      }
      var wrongLessons = [];
      wrong.forEach(function (w) { if (wrongLessons.indexOf(w.q.lesson) === -1) wrongLessons.push(w.q.lesson); });
      wrongLessons.sort(function (a, b) { return a - b; });

      root.innerHTML =
        '<div class="quiz quiz-results card">' +
          '<h2 tabindex="-1">Your results</h2>' +
          '<p class="score-big">' + score + " / " + total + "</p>" +
          '<p class="muted">' + pct + "% correct</p>" +
          '<p class="result-msg ' + (pass ? "pass" : "review") + '">' +
            (pass ? "✓ Well done! You passed (" + PASS + "% or more)." : "Needs review. You need " + PASS + "% to pass. Read the summary again, practice the flashcards, and try again.") +
          "</p>" +
          '<div class="btn-row"><button type="button" class="btn btn-primary" data-retry>Retry</button>' + reviewHtml + "</div>" +
          (!opts.lessonId && wrongLessons.length
            ? '<h3>Review these lessons</h3><div class="review-links">' + wrongLessons.map(function (id) {
                var l = App.lesson(id);
                return '<a class="btn btn-small" href="' + App.lessonUrl(id) + '">' + (l ? App.lessonLabel(l) : "Lesson") + "</a>";
              }).join("") + "</div>"
            : "") +
          (wrong.length
            ? "<h3>Your wrong answers (" + wrong.length + ")</h3><ol class=\"wrong-list\">" + wrong.map(function (w) {
                return '<li class="wrong-item"><p><strong>' + esc(w.q.q) + "</strong></p>" +
                  '<p class="your">✗ Your answer: ' + esc(w.chosen) + "</p>" +
                  '<p class="right">✓ Correct answer: ' + esc(w.correct) + "</p>" +
                  "<p>" + esc(w.q.explain) + "</p>" +
                  '<p class="cite">Source: <a href="' + App.lessonUrl(w.q.lesson) + '">' + esc(cite(w.q.lesson)) + "</a></p></li>";
              }).join("") + "</ol>"
            : "<p>You answered every question correctly. 🎉</p>") +
        "</div>";

      root.querySelector("[data-retry]").addEventListener("click", start);
      var rv = root.querySelector("[data-review]");
      if (rv && opts.onReview) rv.addEventListener("click", opts.onReview);
      root.querySelector("h2").focus({ preventScroll: true });
      scrollToQuiz();
    }

    function scrollToQuiz() {
      var top = root.getBoundingClientRect().top + window.pageYOffset - 130;
      if (window.pageYOffset > top) window.scrollTo(0, Math.max(0, top));
    }

    startScreen();
    return { reset: startScreen };
  }

  /* ---------------- Chapter exam page: exam.html?chapter=N ---------------- */
  document.addEventListener("DOMContentLoaded", function () {
    if (document.body.getAttribute("data-page") !== "exam") return;
    var root = document.getElementById("examRoot");
    var chapter = App.chapter(App.param("chapter"));
    var withExam = COURSE.chapters.filter(function (c) { return App.examTotal(c.id) > 0; });

    // No chapter chosen: show a list of the chapter exams.
    if (!chapter || App.examTotal(chapter.id) === 0) {
      document.getElementById("examTitle").classList.remove("visually-hidden");
      root.innerHTML =
        '<p class="muted">Every chapter has its own practice exam. Choose one.</p>' +
        '<ul class="exam-choice">' + withExam.map(function (c) {
          var best = Progress.examBest(c.id);
          return '<li><div class="card">' +
            '<span class="num" style="color:var(--accent);font-weight:700;font-size:.85rem;text-transform:uppercase;letter-spacing:.05em">Chapter ' + c.id + "</span>" +
            '<h2 style="margin:0;font-size:1.2rem">' + esc(c.title) + "</h2>" +
            '<p class="muted" style="margin:0">' + App.examTotal(c.id) + " questions from " + App.chapterLessons(c.id).length + " lessons" +
              (best !== null ? " · Best score: " + best + "%" : "") + "</p>" +
            '<a class="btn btn-primary" href="' + App.examUrl(c.id) + '">Open the Chapter ' + c.id + " exam</a>" +
            "</div></li>";
        }).join("") + "</ul>";
      return;
    }

    var total = App.examTotal(chapter.id);
    var nLessons = App.chapterLessons(chapter.id).length;
    document.title = "Chapter " + chapter.id + " Exam · CSIT-101";
    document.getElementById("examTitle").textContent = "Chapter " + chapter.id + " Exam";
    var others = withExam.filter(function (c) { return c.id !== chapter.id; });
    mount(root, {
      title: "Chapter " + chapter.id + " Exam: " + chapter.title,
      introHtml:
        '<div class="exam-intro"><ul>' +
          "<li><strong>" + total + " questions</strong> from all " + nLessons + " lessons of Chapter " + chapter.id + ".</li>" +
          "<li>Multiple choice and True/False.</li>" +
          "<li>Questions are chosen at random, so every attempt is a little different.</li>" +
          "<li>No timer. Take your time.</li>" +
          "<li>You need <strong>" + PASS + "%</strong> to pass.</li>" +
        "</ul></div>" +
        (others.length ? '<p class="muted">Other exams: ' + others.map(function (c) {
          return '<a href="' + App.examUrl(c.id) + '">Chapter ' + c.id + "</a>";
        }).join(" · ") + "</p>" : ""),
      bestScore: function () { return Progress.examBest(chapter.id); },
      draw: function () { return drawExam(chapter.id); },
      onFinish: function (pct) { Progress.recordExam(pct, chapter.id); }
    });
  });

  return { mount: mount, drawLesson: drawLesson, drawExam: drawExam, PASS: PASS };
})();
