(function () {
  function all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  all("[data-widget=places]").forEach(function (box) {
    var s;
    function reset() { s = { folder: ["Draft title"], history: ["Draft title"], online: ["Draft title"], seen: false, n: 0, m: 0 }; }
    function has(list, x) { return list.indexOf(x) !== -1; }
    function missing(a, b) { return a.filter(function (x) { return !has(b, x); }); }
    function draw(say) {
      ["folder", "history", "online"].forEach(function (k) {
        var ul = box.querySelector("[data-p=" + k + "]"); ul.textContent = "";
        s[k].forEach(function (x) { var li = document.createElement("li"); li.textContent = x; ul.appendChild(li); });
      });
      box.querySelector(".say").textContent = say;
    }
    var act = {
      save: function () { s.n++; s.folder.push("Your line " + s.n); return "Saved. Only your folder changed. Desktop now lists it in Changes."; },
      commit: function () { var add = missing(s.folder, s.history); if (!add.length) return "Nothing to commit. Save a line first."; s.history = s.history.concat(add); return "Committed. History has it, GitHub.com does not."; },
      push: function () {
        if (missing(s.online, s.history).length) return "Push is rejected: the online copy has a commit you don't have. Fetch, then pull.";
        var add = missing(s.history, s.online); if (!add.length) return "Nothing to push. Commit first."; s.online = s.online.concat(add); return "Pushed. Your coauthor can read it now.";
      },
      coauthor: function () { s.m++; s.online.push("Coauthor line " + s.m); s.seen = false; return "Your coauthor changed the online copy. Your folder has not changed."; },
      fetch: function () { s.seen = true; return missing(s.online, s.history).length ? "Fetch found something new. Your files are still unchanged." : "Fetch found nothing new."; },
      pull: function () {
        var add = missing(s.online, s.history); if (!add.length) return "Nothing to pull.";
        if (!s.seen) return "Fetch first, so you know what is coming.";
        s.history = s.history.concat(add); s.folder = s.folder.concat(add); return "Pulled. The coauthor's line is now in your folder and History.";
      },
      reset: function () { reset(); return "All three places match."; }
    };
    reset();
    all("[data-a]", box).forEach(function (b) { b.addEventListener("click", function () { draw(act[b.getAttribute("data-a")]()); }); });
  });
  all("[data-widget=recover]").forEach(function (box) {
    var range = box.querySelector("input"), items = all("li[data-i]", box), stops = all(".stops span", box);
    function show() {
      items.forEach(function (li, i) { li.hidden = i !== +range.value; });
      stops.forEach(function (x, i) { x.classList.toggle("on", i === +range.value); });
      range.setAttribute("aria-valuetext", stops[+range.value].textContent);
    }
    range.addEventListener("input", show); show();
  });
  all("[data-widget=spot]").forEach(function (box) {
    var say = { yes: "That one only adds the unit, which you asked for. Look again.", no: "Found it. “Associated with” became “raises”: a causal claim nobody asked for.", same: "This line did not change." };
    all("[data-ok]", box).forEach(function (b) {
      b.addEventListener("click", function () {
        all("[data-ok]", box).forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
        box.querySelector(".say").textContent = say[b.getAttribute("data-ok")];
      });
    });
  });
  all("[data-widget=conflict]").forEach(function (box) {
    var code = box.querySelector("code"), start = code.textContent;
    var pick = {
      main: ["Unemployment fell from 5.0% to 4.5% in 2025.", "No markers left, but the percentage-point wording is gone."],
      branch: ["Unemployment fell 0.5 percentage points (5.0% to 4.5%).", "No markers left, but the year is gone."],
      both: ["In 2025, unemployment fell 0.5 percentage points (5.0% to 4.5%).", "One sentence keeps the year and the unit. Save, then click Continue merge."],
      reset: [start, "Five lines: two versions and three markers."]
    };
    all("[data-a]", box).forEach(function (b) { b.addEventListener("click", function () { var p = pick[b.getAttribute("data-a")]; code.textContent = p[0]; box.querySelector(".say").textContent = p[1]; }); });
  });
})();