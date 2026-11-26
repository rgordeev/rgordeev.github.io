(() => {
  'use strict';

  const picker = document.getElementById('week-picker');
  if (!picker) return;

  function openLinkedWeekPicker() {
    if (window.location.hash === '#week-picker') picker.open = true;
  }

  openLinkedWeekPicker();
  window.addEventListener('hashchange', openLinkedWeekPicker);
})();
