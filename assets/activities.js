const frame = document.querySelector('#ten-frame');
const equation = document.querySelector('#ten-total');
const controls = document.querySelector('#counter-controls');
const toYellow = document.querySelector('#move-right');
const toPurple = document.querySelector('#move-left');

if (frame && equation && controls && toYellow && toPurple) {
  const counters = Array.from(frame.children);
  let purple = 6;

  function render() {
    counters.forEach((counter, index) => counter.classList.toggle('second', index >= purple));
    equation.value = `${purple} + ${counters.length - purple} = ${counters.length}`;
    toYellow.disabled = purple === 0;
    toPurple.disabled = purple === counters.length;
  }

  toYellow.addEventListener('click', () => { purple -= 1; render(); });
  toPurple.addEventListener('click', () => { purple += 1; render(); });
  controls.hidden = false;
  render();
}
