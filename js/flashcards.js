/* Flashcards: flip, "I know it" / "I don't know it yet", shuffle, review mode, swipe, keyboard. */
window.Flashcards = (function () {
  var esc = function (s) { return App.esc(s); };
  var decks = []; // all mounted decks (for keyboard handling)

  /* cards: [{ lessonId, term, def, ar }] ; opts.showLesson: show lesson label on cards */
  function mount(root, cards, opts) {
    opts = opts || {};
    var state = { queue: [], known: [], learning: [], flipped: false, mode: "all" };
    var deck = { root: root, handleKey: handleKey };
    decks = decks.filter(function (d) { return document.body.contains(d.root) && d.root !== root; });
    decks.push(deck);

    function key(c) { return c.lessonId + "|" + c.term; }
    function savedKnown(c) { return Progress.isKnown(c.lessonId, c.term); }

    function startSession(mode, shuffle) {
      state.mode = mode;
      var list = mode === "review" ? cards.filter(function (c) { return !savedKnown(c); }) : cards.slice();
      state.queue = shuffle ? App.shuffle(list) : list;
      state.known = []; state.learning = []; state.flipped = false;
      render();
    }

    function counts() {
      var total = state.queue.length + state.known.length; // queue still holds learning cards
      return {
        known: state.known.length,
        learning: state.learning.length,
        remaining: Math.max(0, total - state.known.length - state.learning.length)
      };
    }

    function render() {
      var c = counts();
      var current = state.queue[0];
      var reviewCount = cards.filter(function (x) { return !savedKnown(x); }).length;

      var html =
        '<div class="deck">' +
          '<div class="deck-stats" aria-live="polite">' +
            '<div class="stat stat-known"><b>' + c.known + "</b><span>Known</span></div>" +
            '<div class="stat stat-learning"><b>' + c.learning + "</b><span>Still learning</span></div>" +
            '<div class="stat"><b>' + c.remaining + "</b><span>Remaining</span></div>" +
          "</div>" +
          '<div class="deck-tools">' +
            '<button type="button" class="btn btn-small" data-shuffle>🔀 Shuffle</button>' +
            '<button type="button" class="btn btn-small' + (state.mode === "review" ? " is-on" : "") + '" data-review aria-pressed="' + (state.mode === "review") + '">' +
              "Review only the cards I don't know (" + reviewCount + ")</button>" +
            (state.mode === "review" ? '<button type="button" class="btn btn-small" data-all>Show all cards</button>' : "") +
          "</div>";

      if (current) {
        html +=
          '<div class="card-stage">' +
            '<button type="button" class="flashcard' + (state.flipped ? " is-flipped" : "") + '" data-card aria-label="' +
              (state.flipped ? "Card back: " + esc(current.term) + ". " + esc(current.def) + ". Press to see the front." : "Card front: " + esc(current.term) + ". Press to see the meaning.") + '">' +
              '<span class="flashcard-inner">' +
                '<span class="face face-front" aria-hidden="' + state.flipped + '">' +
                  (opts.showLesson ? '<span class="card-lesson">Lesson ' + current.lessonId + "</span>" : "") +
                  '<span class="term-big">' + esc(current.term) + "</span>" +
                  '<span class="flip-hint">Tap to see the meaning</span>' +
                "</span>" +
                '<span class="face face-back" aria-hidden="' + !state.flipped + '">' +
                  '<span class="back-def">' + esc(current.def) + "</span>" +
                  '<span class="back-ar" dir="rtl" lang="ar">' + esc(current.ar) + "</span>" +
                "</span>" +
              "</span>" +
            "</button>" +
          "</div>" +
          '<div class="deck-actions">' +
            '<button type="button" class="btn btn-dont" data-dont>✗ I don\'t know it yet</button>' +
            '<button type="button" class="btn btn-know" data-know>✓ I know it</button>' +
          "</div>" +
          '<p class="deck-hint">Tap the card or press <kbd>Space</kbd> to flip. Swipe right or press <kbd>→</kbd> for "I know it". Swipe left or press <kbd>←</kbd> for "I don\'t know it yet".</p>';
      } else {
        var none = state.mode === "review" && state.known.length === 0 && state.learning.length === 0;
        html +=
          '<div class="card deck-done">' +
            '<p class="big" aria-hidden="true">🎉</p>' +
            "<h3>" + (none ? "You know all the cards in this set!" : "Well done! You finished this set.") + "</h3>" +
            "<p>" + (none ? "There are no cards marked \"don't know\"." : "You know " + state.known.length + " card" + (state.known.length === 1 ? "" : "s") + ".") + "</p>" +
            '<div class="btn-row" style="justify-content:center"><button type="button" class="btn btn-primary" data-restart>Study all cards again</button></div>' +
          "</div>";
      }
      html += "</div>";
      root.innerHTML = html;
      bind();
    }

    function bind() {
      var q = function (s) { return root.querySelector(s); };
      q("[data-shuffle]").addEventListener("click", function () {
        var head = state.queue.slice();
        state.queue = App.shuffle(head); state.flipped = false; render();
        focusCard();
      });
      q("[data-review]").addEventListener("click", function () { startSession("review", false); });
      var all = q("[data-all]");
      if (all) all.addEventListener("click", function () { startSession("all", false); });
      var restart = q("[data-restart]");
      if (restart) restart.addEventListener("click", function () { startSession("all", false); focusCard(); });

      var card = q("[data-card]");
      if (!card) return;
      card.addEventListener("click", function () {
        if (swiped) { swiped = false; return; }
        flip();
      });
      q("[data-know]").addEventListener("click", function () { mark(true); });
      q("[data-dont]").addEventListener("click", function () { mark(false); });

      // Swipe
      var stage = q(".card-stage"), sx = 0, sy = 0, swiped = false, tracking = false;
      stage.addEventListener("touchstart", function (e) {
        var t = e.changedTouches[0]; sx = t.clientX; sy = t.clientY; tracking = true;
      }, { passive: true });
      stage.addEventListener("touchend", function (e) {
        if (!tracking) return; tracking = false;
        var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
          swiped = true;
          setTimeout(function () { swiped = false; }, 400);
          mark(dx > 0);
        }
      }, { passive: true });
    }

    function focusCard() {
      var c = root.querySelector("[data-card]");
      if (c) c.focus({ preventScroll: true });
    }

    function flip() {
      state.flipped = !state.flipped;
      var card = root.querySelector("[data-card]");
      if (!card) return;
      // Update in place so the flip animates.
      var current = state.queue[0];
      card.classList.toggle("is-flipped", state.flipped);
      card.setAttribute("aria-label", state.flipped
        ? "Card back: " + current.term + ". " + current.def + ". Press to see the front."
        : "Card front: " + current.term + ". Press to see the meaning.");
      card.querySelector(".face-front").setAttribute("aria-hidden", String(state.flipped));
      card.querySelector(".face-back").setAttribute("aria-hidden", String(!state.flipped));
    }

    function mark(knows) {
      var c = state.queue.shift();
      if (!c) return;
      var k = key(c);
      var li = state.learning.indexOf(k);
      if (knows) {
        if (li !== -1) state.learning.splice(li, 1);
        if (state.known.indexOf(k) === -1) state.known.push(k);
        Progress.setKnown(c.lessonId, c.term, true);
      } else {
        if (li === -1) state.learning.push(k);
        Progress.setKnown(c.lessonId, c.term, false);
        // Bring the card back a little later in this session.
        state.queue.splice(Math.min(3, state.queue.length), 0, c);
      }
      state.flipped = false;
      render();
      focusCard();
      if (!state.queue.length) {
        var b = root.querySelector("[data-restart]");
        if (b) b.focus({ preventScroll: true });
      }
    }

    function handleKey(e) {
      if (!root.querySelector("[data-card]")) return false;
      var tag = (e.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "select" || tag === "textarea") return false;
      if (e.key === " " || e.key === "Spacebar") {
        // Buttons and links (including the card itself) handle Space natively.
        if (tag === "button" || tag === "a") return false;
        e.preventDefault();
        flip(); return true;
      }
      if (e.key === "ArrowRight") { e.preventDefault(); mark(true); return true; }
      if (e.key === "ArrowLeft") { e.preventDefault(); mark(false); return true; }
      return false;
    }

    startSession("all", false);
    return { restart: function () { startSession("all", false); } };
  }

  /* Keyboard: only the visible deck reacts. */
  document.addEventListener("keydown", function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (document.querySelector("dialog[open]")) return;
    for (var i = 0; i < decks.length; i++) {
      var d = decks[i];
      if (document.body.contains(d.root) && d.root.offsetParent !== null) {
        if (d.handleKey(e)) return;
      }
    }
  });

  /* ---------------- All Flashcards page ---------------- */
  document.addEventListener("DOMContentLoaded", function () {
    if (document.body.getAttribute("data-page") !== "flashcards") return;
    var select = document.getElementById("fcFilter");
    var root = document.getElementById("fcRoot");
    select.innerHTML = '<option value="all">All lessons</option>' + COURSE.lessons.map(function (l) {
      return '<option value="' + l.id + '">Lesson ' + l.id + ": " + App.esc(l.title) + "</option>";
    }).join("");
    var start = App.param("lesson");
    if (start && App.lesson(start)) select.value = String(start);

    function cardsFor(v) {
      var ls = v === "all" ? COURSE.lessons : [App.lesson(v)];
      var out = [];
      ls.forEach(function (l) { l.glossary.forEach(function (g) { out.push({ lessonId: l.id, term: g.term, def: g.def, ar: g.ar }); }); });
      return out;
    }
    function draw() {
      var cards = cardsFor(select.value);
      document.getElementById("fcCount").textContent = cards.length + " cards";
      mount(root, cards, { showLesson: true });
    }
    select.addEventListener("change", draw);
    draw();
  });

  return { mount: mount };
})();
