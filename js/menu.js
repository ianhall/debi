// Closes the open "☰ Menu" when the visitor taps or clicks anywhere else on the
// page (including on a video), or presses Esc. Opening and closing with the button itself needs no
// JavaScript (it's a <details> element).
(function () {
  var menu = document.querySelector('details.menu');
  if (!menu) return;

  document.addEventListener('click', function (event) {
    // Taps outside the menu land on the page, or on the invisible layer behind the
    // open list (part of the menu itself); either way, close unless the tap was
    // on the button or a link.
    if (menu.open && !event.target.closest('details.menu > summary, details.menu > ul')) {
      menu.open = false;
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
})();
