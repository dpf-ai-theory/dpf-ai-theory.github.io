// Uses the visitor's own date to (1) move meetings whose date has passed into
// "Past meetings" (newest first) and (2) mark surveys closed after their deadline.
// With JavaScript off, every meeting and survey is simply shown as listed.
(function () {
  var now = new Date();
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var today = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());

  var upcoming = document.getElementById('upcoming-list');
  var past = document.getElementById('past-list');
  if (upcoming && past) {
    // The list arrives sorted oldest first; prepending each past item reverses it.
    var items = upcoming.querySelectorAll('li[data-date]');
    for (var i = 0; i < items.length; i++) {
      if (items[i].getAttribute('data-date') < today) past.insertBefore(items[i], past.firstChild);
    }
    if (past.children.length) document.getElementById('past-meetings').hidden = false;
    if (!upcoming.children.length) document.getElementById('no-upcoming').hidden = false;
  }

  var surveys = document.querySelectorAll('li[data-deadline]');
  for (var j = 0; j < surveys.length; j++) {
    if (surveys[j].getAttribute('data-deadline') < today) surveys[j].classList.add('closed');
  }
})();
