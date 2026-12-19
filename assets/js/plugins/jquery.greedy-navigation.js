/*
* Greedy Navigation
*
* http://codepen.io/lukejacksonn/pen/PwmwWV
*
*/

var $nav = $('#site-nav');
var $btn = $('#site-nav > .greedy-nav__toggle');
var $vlinks = $('#site-nav .visible-links');
var $vlinks_persist_tail = $vlinks.children("*.persist.tail");
var $hlinks = $('#site-nav .hidden-links');

var breaks = [];

function updateNav() {

  var availableSpace = $btn.hasClass('hidden') ? $nav.width() : $nav.width() - $btn.width() - 30;

  // The visible list is overflowing the nav
  if ($vlinks.width() > availableSpace) {

    while ($vlinks.width() > availableSpace && $vlinks.children("*:not(.persist)").length > 0) {
      // Record the width of the list
      breaks.push($vlinks.width());

      // Move item to the hidden list
      $vlinks.children("*:not(.persist)").last().prependTo($hlinks);

      availableSpace = $btn.hasClass("hidden") ? $nav.width() : $nav.width() - $btn.width() - 30;

      // Show the dropdown btn
      $btn.removeClass("hidden");
    }

    // The visible list is not overflowing
  } else {

    // There is space for another item in the nav
    while (breaks.length > 0 && availableSpace > breaks[breaks.length - 1]) {
      // Move the item to the visible list
      if ($vlinks_persist_tail.children().length > 0) {
        $hlinks.children().first().insertBefore($vlinks_persist_tail);
      } else {
        $hlinks.children().first().appendTo($vlinks);
      }
      breaks.pop();
    }

    // Hide the dropdown btn if hidden list is empty
    if (breaks.length < 1) {
      $btn.addClass('hidden');
      $btn.removeClass('close');
      $hlinks.addClass('hidden');
    }
  }

  // Keep counter updated
  $btn.attr("count", breaks.length);

  var mastheadHeight = $('.masthead').height();
  $('body').css('padding-top', mastheadHeight + 'px');
  document.documentElement.style.setProperty('--masthead-height', mastheadHeight + 'px');
  fitSidebar();
}

// A tall profile scrolls with the document so its bottom links stay reachable.
var profileSidebar = document.querySelector('.sidebar.sticky');
function fitSidebar() {
  if (!profileSidebar) return;
  var style = getComputedStyle(profileSidebar);
  var top = parseFloat(style.top) || 0;
  var bottom = parseFloat(style.marginBottom) || 0;
  var height = profileSidebar.getBoundingClientRect().height;
  profileSidebar.classList.toggle('sidebar--tall', top + height + bottom > window.innerHeight);
}

if (profileSidebar && window.ResizeObserver) {
  new ResizeObserver(fitSidebar).observe(profileSidebar);
}

// Window listeners

$(window).on('resize', function () {
  updateNav();
});
screen.orientation?.addEventListener("change", function () {
  updateNav();
});

$hlinks.on('click', 'a', function () {
  $hlinks.addClass('hidden');
  $btn.removeClass('close');
});

$btn.on('click', function () {
  $hlinks.toggleClass('hidden');
  $(this).toggleClass('close');
});

updateNav();