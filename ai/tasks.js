// AI as Your RA: small helpers. The site works without this file.
(function () {
  // Remember ticked checklist items on this device only
  var key = 'airra:' + location.pathname;
  var boxes = document.querySelectorAll('li.task input');
  var saved = [];
  try { saved = JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) {}
  if (!Array.isArray(saved)) saved = [];
  boxes.forEach(function (box, i) {
    box.checked = saved.indexOf(i) !== -1;
    box.addEventListener('change', function () {
      var on = [];
      boxes.forEach(function (b, j) { if (b.checked) on.push(j); });
      try { localStorage.setItem(key, JSON.stringify(on)); } catch (e) {}
    });
  });
})();

