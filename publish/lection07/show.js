(() => {
  'use strict';

  const stage = document.querySelector('#stage');
  const slides = Array.from(stage.querySelectorAll('.slide'));
  const controls = document.querySelector('#controls');
  const buttons = Object.fromEntries(Array.from(controls.querySelectorAll('button'), button => [button.dataset.action, button]));
  const track = controls.querySelector('.state-track');
  const status = document.querySelector('#status');
  const states = slides.map(slide => slide.dataset.states.split(' '));
  const triggers = new Map([...lectureShow.cues, ...lectureShow.reveals].map(cue => [cue.slide + '/' + cue.state, cue]));
  let index = slides.findIndex(slide => !slide.hidden);
  let step = 0;

  function fit() {
    stage.style.setProperty('--scale', Math.min(window.innerWidth / 1280, window.innerHeight / 720));
  }

  function locationSlide() {
    const match = /^#slide-(\d+)$/.exec(window.location.hash);
    const number = match ? Number(match[1]) : 1;
    return Math.min(slides.length, Math.max(1, number)) - 1;
  }

  function showStep(nextStep) {
    const slide = slides[index];
    const sequence = states[index];
    step = Math.min(sequence.length - 1, Math.max(0, nextStep));
    slide.dataset.view = sequence[step];
    slide.dataset.step = String(step);
    slide.querySelectorAll('[data-from], [data-until]').forEach(element => {
      const visible = step >= Number(element.dataset.from ?? 0) && step <= Number(element.dataset.until ?? Infinity);
      const reserve = element.hasAttribute('data-reserve');
      element.hidden = !visible && !reserve;
      element.classList.toggle('reserved', !visible && reserve);
      element.inert = !visible;
    });

    const cue = triggers.get((index + 1) + '/' + sequence[step]);
    const following = triggers.get((index + 1) + '/' + sequence[step + 1]);
    if (cue?.catalog) slide.dataset.catalog = cue.catalog;
    else {
      const preceding = lectureShow.cues.filter(item => item.slide === index + 1 && sequence.indexOf(item.state) <= step);
      slide.dataset.catalog = preceding.at(-1)?.catalog || '';
    }
    track.replaceChildren(...sequence.map((_, i) => {
      const mark = document.createElement('i');
      mark.classList.toggle('past', i <= step);
      return mark;
    }));
    document.querySelector('#step').textContent = (step + 1) + ' / ' + sequence.length;
    buttons.prev.disabled = index === 0;
    buttons.next.disabled = index === slides.length - 1;
    buttons.back.disabled = step === 0;
    buttons.reveal.disabled = step === sequence.length - 1;
    buttons.reveal.title = following ? 'Пробел · ' + following.phrase : 'Последнее состояние';
    status.textContent = 'Слайд ' + (index + 1) + ', шаг ' + (step + 1) + ' из ' + sequence.length + '. ' + (cue?.phrase || '');
  }

  function showSlide(nextIndex, lastStep = false) {
    if (nextIndex < 0 || nextIndex >= slides.length) return;
    if (index >= 0 && index !== nextIndex) slides[index].hidden = true;
    index = nextIndex;
    slides[index].hidden = false;
    const closing = index === slides.length - 1;
    stage.classList.toggle('closing-view', closing);
    if (closing && controls.contains(document.activeElement)) document.activeElement.blur();
    document.querySelector('#topic').textContent = slides[index].dataset.topic;
    document.querySelector('#folio').textContent = String(index + 1).padStart(2, '0') + ' / ' + slides.length;
    showStep(lastStep ? states[index].length - 1 : 0);
  }

  function moveSlide(direction) {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= slides.length) return;
    // Going back across a slide boundary returns to the preceding frame of the talk.
    window.history.pushState(null, '', '#' + slides[nextIndex].id);
    showSlide(nextIndex, direction < 0);
  }

  function moveStep(direction) {
    const nextStep = step + direction;
    if (nextStep >= 0 && nextStep < states[index].length) showStep(nextStep);
    else moveSlide(direction);
  }

  function isFullscreen() {
    return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
  }

  async function fullscreen() {
    try {
      if (isFullscreen()) {
        const exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (exit) await exit.call(document);
      } else {
        const root = document.documentElement;
        const enter = root.requestFullscreen || root.webkitRequestFullscreen;
        if (enter) await enter.call(root);
      }
    } catch {
      status.textContent = 'Переключите полный экран в меню браузера.';
    }
  }

  function updateFullscreen() {
    buttons.fullscreen.setAttribute('aria-pressed', String(isFullscreen()));
    buttons.fullscreen.title = isFullscreen() ? 'Выйти из полного экрана (F)' : 'Полный экран (F)';
    fit();
  }

  const actions = {
    prev: () => moveSlide(-1),
    next: () => moveSlide(1),
    back: () => showStep(step - 1),
    reveal: () => showStep(step + 1),
    fullscreen
  };
  controls.addEventListener('click', event => {
    const button = event.target.closest('button[data-action]');
    if (button && !button.disabled) actions[button.dataset.action]();
  });
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return;
    let action;
    if (event.key === 'ArrowLeft') action = () => moveStep(-1);
    else if (event.key === 'ArrowRight') action = () => moveStep(1);
    else if (event.code === 'Space' || event.key === ' ') action = event.shiftKey ? actions.back : actions.reveal;
    else if (event.code === 'KeyF') action = fullscreen;
    if (!action) return;
    event.preventDefault();
    if (!event.repeat) action();
  });
  window.addEventListener('resize', fit);
  window.addEventListener('hashchange', () => showSlide(locationSlide()));
  document.addEventListener('fullscreenchange', updateFullscreen);
  document.addEventListener('webkitfullscreenchange', updateFullscreen);
  fit();
  showSlide(locationSlide());
})();
