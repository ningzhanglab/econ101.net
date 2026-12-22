// AI as Your RA: small helpers. The site works without this file.
(function () {
  // Remember ticked checklist items on this device only, by item, not position
  var key = 'airra2:' + location.pathname;
  var boxes = Array.prototype.slice.call(document.querySelectorAll('li.task input'));
  var saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(key));
    if (!Array.isArray(saved)) {
      // Ticks saved by position before items had keys
      var old = JSON.parse(localStorage.getItem('airra:' + location.pathname) || '[]');
      saved = boxes.filter(function (box) {
        return box.dataset.old !== undefined && Array.isArray(old) && old.indexOf(Number(box.dataset.old)) !== -1;
      }).map(function (box) { return box.dataset.key; });
    }
  } catch (e) {}
  if (!Array.isArray(saved)) saved = [];
  boxes.forEach(function (box) {
    box.checked = saved.indexOf(box.dataset.key) !== -1;
    box.addEventListener('change', function () {
      var on = boxes.filter(function (b) { return b.checked; }).map(function (b) { return b.dataset.key; });
      try { localStorage.setItem(key, JSON.stringify(on)); } catch (e) {}
    });
  });

  // Course search: exact error words, then titles and other names, then topics, then page text
  var finder = document.querySelector('.finder');
  if (finder) {
    var input = finder.querySelector('input');
    var list = finder.querySelector('.finder-results');
    var status = finder.querySelector('.finder-status');
    var root = finder.dataset.root;
    var norm = function (s) {
      return String(s).toLowerCase().replace(/[\u2018\u2019']/g, '').replace(/[^a-z0-9%.]+/g, ' ').trim();
    };
    var has = function (text, words) {
      var t = norm(text);
      return words.every(function (w) { return t.indexOf(w) !== -1; });
    };
    var run = function () {
      var data = window.AIRRA_SEARCH;
      var q = norm(input.value);
      list.textContent = '';
      list.hidden = true;
      status.textContent = '';
      if (!q) return;
      if (!data) { status.textContent = 'Search did not load. Use the list of entries below.'; return; }
      var words = q.split(' ');
      var hits = [];
      data.entries.forEach(function (e) {
        var rank = 9;
        if (e.literals.some(function (l) { var n = norm(l); return n && (q.indexOf(n) !== -1 || n.indexOf(q) !== -1); })) rank = 0;
        else if (has([e.title].concat(e.aliases).join(' '), words)) rank = 1;
        else if (has(e.topics.join(' ') + ' ' + e.summary, words)) rank = 2;
        if (rank < 9) hits.push({ rank: rank, path: e.path, title: e.title, note: e.summary });
      });
      data.sections.forEach(function (s) {
        if (!has(s.h + ' ' + s.x, words)) return;
        if (hits.some(function (h) { return h.path === s.p; })) return;
        var at = Math.max(0, s.x.toLowerCase().indexOf(words[0]) - 50);
        hits.push({ rank: 3, path: s.p, title: s.h ? s.t + ': ' + s.h : s.t,
                    note: (at ? '... ' : '') + s.x.slice(at, at + 140) });
      });
      hits.sort(function (a, b) { return a.rank - b.rank; });
      hits.slice(0, 12).forEach(function (h) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = root + h.path;
        a.textContent = h.title;
        var note = document.createElement('span');
        note.textContent = ' ' + h.note;
        li.append(a, note);
        list.append(li);
      });
      list.hidden = !hits.length;
      status.textContent = hits.length
        ? (hits.length > 12 ? 'Showing 12 of ' + hits.length + ' matches.' : hits.length + (hits.length === 1 ? ' match.' : ' matches.'))
        : 'No match. Try a shorter word, or open Topics.';
    };
    finder.querySelector('.finder-form').hidden = false;
    input.addEventListener('input', run);
    window.addEventListener('DOMContentLoaded', run);
  }
})();

