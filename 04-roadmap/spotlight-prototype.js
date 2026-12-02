/* global preact, preactHooks */
const { h, render } = preact;
const { useState } = preactHooks;

const harbour = {
  id: 'harbour', title: 'The Quiet Harbour', meta: 'Drama · 94 min',
  note: 'For a slow evening: the coast tells as much of the story as the dialogue.',
  synopsis: 'A ferry mechanic comes home for one last crossing and finds the harbour has kept more than her boat.'
};
const signal = {
  id: 'signal', title: 'Late Signal', meta: 'Mystery · 87 min',
  note: 'A small, absorbing mystery that builds from a single voice on the radio.',
  synopsis: 'During her last overnight shift, a radio host receives a call from a town the station no longer reaches.'
};
const bridge = { id: 'bridge', title: 'Northbound', position: '38:12', remaining: '42 min left' };
const fixtures = {
  treatment: { description: 'Spotlight follows Continue Watching, before Trending.' },
  control: { description: 'Trending comes before Spotlight.' },
  empty: { label: 'Fallback · No weekly picks', description: 'Spotlight is omitted. Continue Watching and Trending stay in place.' },
  unavailable: { label: 'Fallback · Playback unavailable', description: 'Try playing Late Signal, then choose The Quiet Harbour instead.' }
};

function focusScreenHeading(node) {
  if (node) node.focus();
}

function icon(kind) {
  return h('svg', { class: 'icon', viewBox: '0 0 20 20', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.8', 'aria-hidden': 'true' },
    h('path', { d: kind === 'back' ? 'M15 10H4m5-5-5 5 5 5' : 'm7 4 9 6-9 6z', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
}

function art(film) {
  const props = { class: 'art', viewBox: '0 0 160 120', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true', focusable: 'false' };
  if (film.id === 'harbour') return h('svg', props,
    h('path', { fill: '#416869', d: 'M0 0h160v120H0z' }),
    h('circle', { fill: '#e9b65a', cx: 107, cy: 38, r: 20 }),
    h('path', { fill: '#304d59', d: 'M0 65 36 42l27 21 29 5 30-7 38 8v51H0z' }),
    h('path', { fill: '#222d47', d: 'M0 79 31 71l23 8 38 3 35-5 33 8v35H0z' }),
    h('path', { fill: '#d8ba88', d: 'M80 80h53l-16 5H96zm12 10h34l-11 3h-15z' }),
    h('path', { fill: '#101a32', d: 'M46 81h31l-7 6H54zm12-11h3v11h-3z' }));
  if (film.id === 'signal') return h('svg', props,
    h('path', { fill: '#262643', d: 'M0 0h160v120H0z' }),
    h('path', { fill: '#725057', d: 'M0 81 30 55l27 17 26-10 33 7 44-17v68H0z' }),
    h('path', { fill: '#201d35', d: 'M0 98 45 77l32 12 38-9 45 13v27H0z' }),
    h('path', { stroke: '#eeb66c', fill: 'none', d: 'M78 83l10-53 10 53m-17-12h14M84 55h8M76 22q-9 8 0 17m25-17q9 8 0 17M70 16q-15 14 0 29m37-29q15 14 0 29' }),
    h('circle', { fill: '#f5cb91', cx: 88, cy: 29, r: 3 }));
  return h('svg', props,
    h('path', { fill: '#47617c', d: 'M0 0h160v120H0z' }),
    h('path', { fill: '#66878d', d: 'm0 73 35-43 32 37 37-41 56 48v46H0z' }),
    h('path', { fill: '#202e4c', d: 'm0 90 160-30v9L0 99zm0 10 160-29v49H0z' }),
    h('path', { stroke: '#e9b65a', fill: 'none', d: 'm20 81 127-24m-110 8v27m43-37v25m42-32v24' }));
}

function App() {
  const [view, setView] = useState({ fixture: 'treatment', screen: 'home', film: null, blocked: false, returnTo: null });
  function showFixture(fixture) {
    setView({ fixture, screen: 'home', film: null, blocked: false, returnTo: null });
  }
  function navigate(screen, film = null) {
    setView({ ...view, screen, film, blocked: false, returnTo: screen === 'home' ? view.film?.id : null });
  }
  function play() {
    if (view.fixture === 'unavailable' && view.film.id === signal.id) {
      setView({ ...view, blocked: true });
    } else {
      navigate('confirmation', view.film);
    }
  }

  const resume = h('section', { class: 'shelf', 'aria-labelledby': 'resume-heading', key: 'resume' },
    h('h2', { id: 'resume-heading' }, 'Continue Watching'),
    h('div', { class: 'resume' }, art(bridge),
      h('div', null, h('h3', null, bridge.title), h('p', null, bridge.remaining)),
      h('button', { type: 'button', class: 'button', 'aria-label': `Resume ${bridge.title}`, ref: view.returnTo === bridge.id ? focusScreenHeading : null, onClick: () => navigate('confirmation', bridge) }, 'Resume')));
  const spotlight = h('section', { class: 'shelf', 'aria-labelledby': 'spotlight-heading', key: 'spotlight' },
    h('div', { class: 'shelf-heading' },
      h('h2', { id: 'spotlight-heading' }, 'Spotlight'), h('p', null, 'Picked by our editors')),
    h('div', { class: 'film-grid' }, [harbour, signal].map(film =>
      h('article', { class: 'film', key: film.id },
        h('button', { type: 'button', class: 'film-button', 'aria-labelledby': `${film.id}-title`, 'aria-describedby': `${film.id}-note`, ref: view.returnTo === film.id ? focusScreenHeading : null, onClick: () => navigate('details', film) },
          art(film), h('span', { class: 'film-title', id: `${film.id}-title` }, film.title),
          h('span', { class: 'note', id: `${film.id}-note` }, film.note))))));
  const trending = h('section', { class: 'shelf', 'aria-labelledby': 'trending-heading', key: 'trending' },
    h('h2', { id: 'trending-heading' }, 'Trending'),
    h('ul', { class: 'trending-list' }, ['A Map of Rain', 'Second Platform', 'Paper Moonrise'].map(title => h('li', { key: title }, title))));
  const shelves = view.fixture === 'empty' ? [trending] : view.fixture === 'control' ? [trending, spotlight] : [spotlight, trending];
  const back = h('button', { type: 'button', class: 'back', onClick: () => navigate('home') }, icon('back'), 'Back to Home');
  let screen;
  if (view.screen === 'details') {
    const film = view.film;
    screen = h('div', { class: 'screen detail', key: 'details', 'data-screen': 'details' }, art(film),
      h('h1', { tabIndex: -1, ref: focusScreenHeading }, film.title),
      h('p', { class: 'meta' }, film.meta), h('p', { class: 'synopsis' }, film.synopsis),
      h('p', { class: 'note' }, h('strong', null, 'Editor’s note: '), film.note),
      view.blocked
        ? [h('p', { class: 'message', role: 'alert' }, 'This film can’t play right now.'),
          h('button', { type: 'button', class: 'button', ref: focusScreenHeading, onClick: () => navigate('home') }, 'Choose another film')]
        : h('div', { class: 'actions' }, h('button', { type: 'button', class: 'button', onClick: play }, icon('play'), 'Play'), back));
  } else if (view.screen === 'confirmation') {
    const film = view.film;
    screen = h('div', { class: 'screen confirmation', key: 'confirmation', 'data-screen': 'confirmation' }, art(film),
      h('h1', { tabIndex: -1, ref: focusScreenHeading }, film.title),
      h('p', null, film.position ? `Resume from ${film.position} — simulation only. No video plays.` : 'Playback started in this simulation. No video plays.'),
      h('button', { type: 'button', class: 'button', onClick: () => navigate('home') }, 'Back to Home'));
  } else {
    screen = h('div', { class: 'screen', key: 'home', 'data-screen': 'home' },
      h('h1', null, 'Home'), resume, shelves);
  }

  return h('div', { class: 'workspace' },
    h('section', { class: 'comparison', 'aria-label': 'Compare Spotlight placement' },
      h('div', { class: 'comparison-switch', role: 'group', 'aria-label': 'Home version' },
        h('button', { type: 'button', 'aria-pressed': view.fixture === 'control', 'aria-controls': 'viewer', onClick: () => showFixture('control') }, 'Before PRD'),
        h('button', { type: 'button', 'aria-pressed': view.fixture === 'treatment', 'aria-controls': 'viewer', onClick: () => showFixture('treatment') }, 'After PRD')),
      h('p', { role: 'status' },
        view.fixture === 'control' ? 'Before: Spotlight below Trending (illustrative).'
          : view.fixture === 'treatment' ? 'After: Spotlight above Trending.'
            : 'Showing an edge case. Choose Before or After to compare again.')),
    h('main', { class: 'app', id: 'viewer', tabIndex: -1, 'aria-label': 'StreamLine viewer experience' },
      h('header', { class: 'masthead' }, h('span', { class: 'wordmark' }, 'StreamLine'), h('span', { class: 'sample' }, 'Fictional titles · Demo')),
      screen),
    h('aside', { class: 'panel', id: 'preview', tabIndex: -1, 'aria-labelledby': 'preview-heading' },
      h('h2', { id: 'preview-heading' }, 'Prototype preview'),
      h('p', null, 'Before models the current Home arrangement; the exact production order hasn’t been verified. Both versions use the same weekly picks.'),
      h('label', { htmlFor: 'fixture' }, 'Preview an edge case'),
      h('select', { id: 'fixture', value: ['empty', 'unavailable'].includes(view.fixture) ? view.fixture : '', onChange: event => showFixture(event.currentTarget.value) },
        h('option', { value: '', disabled: true }, 'Choose an edge case'),
        ...['empty', 'unavailable'].map(id => h('option', { key: id, value: id }, fixtures[id].label))),
      h('p', null, fixtures[view.fixture].description),
      h('div', { class: 'preview-links' },
        h('a', { href: '#viewer' }, 'View the phone preview'),
        h('a', { href: 'spotlight-prd.md' }, 'Read the PRD'))));
}

render(h(App), document.getElementById('prototype'));
