// AmeriStat router: hash routes for the five pages, plus the states page's
// working controls (search filter, column sort, clear). window.__shotReady
// is false while a page renders and true once it is on screen, so a
// screenshot script knows when to capture.
//
//   #/            overview
//   #/population  population
//   #/economy     economy
//   #/states      states (search + sort live in this module's state)
//   #/sources     sources and methods

import { economy, missing, overview, population, sources, states } from './views.js';

const app = document.getElementById('app');
const nav = document.querySelectorAll('nav a');

// The states page keeps its own controls: what the visitor typed and how
// the table is sorted. They survive page changes within the session.
const stateControls = { search: '', sortKey: 'population', sortDir: 'desc' };

function setActive(route) {
  nav.forEach((a) => {
    const href = a.getAttribute('href');
    const isCurrent = href === `#/${route}` || (route === '' && href === '#/');
    if (isCurrent) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}

function renderStates() {
  app.innerHTML = states(stateControls.search, stateControls.sortKey, stateControls.sortDir);
  const input = document.getElementById('state-search');
  if (input) {
    input.addEventListener('input', () => {
      stateControls.search = input.value;
      renderStates();
      const again = document.getElementById('state-search');
      if (again) {
        again.focus();
        again.setSelectionRange(again.value.length, again.value.length);
      }
    });
  }
  app.querySelectorAll('[data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-sort');
      if (stateControls.sortKey === key) {
        stateControls.sortDir = stateControls.sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        stateControls.sortKey = key;
        stateControls.sortDir = key === 'state' ? 'asc' : 'desc';
      }
      renderStates();
    });
  });
  const clear = app.querySelector('[data-clear]');
  if (clear) {
    clear.addEventListener('click', () => {
      stateControls.search = '';
      renderStates();
    });
  }
}

function render() {
  window.__shotReady = false;
  const route = location.hash.replace(/^#\/?/, '').split('?')[0];
  setActive(route);
  if (route === '' || route === 'overview') {
    document.title = 'AmeriStat — The United States in Numbers';
    app.innerHTML = overview();
  } else if (route === 'population') {
    document.title = 'Population | AmeriStat';
    app.innerHTML = population();
  } else if (route === 'economy') {
    document.title = 'Economy | AmeriStat';
    app.innerHTML = economy();
  } else if (route === 'states') {
    document.title = 'States | AmeriStat';
    renderStates();
  } else if (route === 'sources') {
    document.title = 'Sources & Methods | AmeriStat';
    app.innerHTML = sources();
  } else {
    document.title = 'Not found | AmeriStat';
    app.innerHTML = missing();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
