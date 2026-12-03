/* global preact, preactHooks */
const { h, render } = preact;
const { useState } = preactHooks;

const harbour = {
  id: 'harbour', title: 'The Quiet Harbour', genre: 'Drama', runtime: '94 min',
  note: 'For a slow evening: the coast tells as much of the story as the dialogue.',
  synopsis: 'A ferry mechanic comes home for one last crossing and finds the harbour has kept more than her boat.'
};
const signal = {
  id: 'signal', title: 'Late Signal', genre: 'Mystery', runtime: '87 min',
  note: 'A small, absorbing mystery that builds from a single voice on the radio.',
  synopsis: 'During her last overnight shift, a radio host receives a call from a town the station no longer reaches.'
};
const northbound = { id: 'northbound', title: 'Northbound', position: '38:12', remaining: '42 min left' };
const trending = [{ id: 'rain', title: 'A Map of Rain' }, { id: 'platform', title: 'Second Platform' }, { id: 'moon', title: 'Paper Moonrise' }];
const scenarios = {
  ready: 'Available picks',
  partial: 'One pick unavailable at render',
  empty: 'No weekly selection',
  failure: 'Late Signal fails at Play'
};
const paths = {
  play: 'm7 4 9 6-9 6z', back: 'M15 10H4m5-5-5 5 5 5',
  arrow: 'M4 10h11m-5-5 5 5-5 5', check: 'm4 10 4 4 8-8',
  phone: 'M6 2h8v16H6zM9 15h2', desktop: 'M2 3h16v11H2zM7 18h6m-3-4v4'
};

function icon(kind) {
  return h('svg', { class: 'icon', viewBox: '0 0 20 20', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.65', 'aria-hidden': 'true' },
    h('path', { d: paths[kind], 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
}

function shape(fill, d) {
  return h('path', { fill, d });
}

function art(film) {
  const props = { class: 'art', viewBox: '0 0 360 230', preserveAspectRatio: film.id === 'signal' ? 'xMidYMin slice' : 'xMidYMid slice', 'aria-hidden': 'true', focusable: 'false' };
  if (film.id === 'harbour') return h('svg', props,
    h('defs', null, h('linearGradient', { id: 'harbour-sky', x2: '0%', y2: '100%' },
      h('stop', { 'stop-color': '#345760' }), h('stop', { offset: '1', 'stop-color': '#97aaa0' }))),
    shape('url(#harbour-sky)', 'M0 0h360v230H0z'),
    h('circle', { fill: '#f5bc71', cx: 257, cy: 91, r: 38 }),
    shape('#507579', 'M0 141 35 125 71 132 121 103 156 129 195 136 229 125 273 132 315 118 360 130v100H0z'),
    shape('#29485b', 'M0 160q86-19 161-7t199-6v83H0z'),
    shape('#1d3249', 'M0 185q71-14 145 0t215-8v53H0z'),
    shape('#e8b37a', 'M215 156h85l-22 4h-43zm-9 14h111l-39 3h-41zm22 12h70l-29 3h-22zm15 16h48l-15 2h-19z'),
    shape('#111a2b', 'M109 166h67l-10 9h-45zM128 145h26v20h-26zM139 135h3v10h-3z'),
    shape('#dabba1', 'M132 149h5v5h-5zm9 0h5v5h-5zm9 0h2v5h-2z'),
    h('path', { d: 'M84 190q48 4 101-3m-75 18 39 2m-115-40 39-2m228 41 35-2', stroke: '#648184', opacity: '.75', fill: 'none' }));
  if (film.id === 'signal') return h('svg', props,
    h('defs', null, h('linearGradient', { id: 'signal-sky', x2: '0%', y2: '100%' },
      h('stop', { 'stop-color': '#222344' }), h('stop', { offset: '1', 'stop-color': '#945562' }))),
    shape('url(#signal-sky)', 'M0 0h360v230H0z'),
    h('path', { d: 'M12 53h1m53 13h1m60-34h1m175 30h1m-21-19h1m54 44h1m-86 12h1m-157 11h1', stroke: '#e5c4ad', 'stroke-width': '2', 'stroke-linecap': 'round' }),
    shape('#694858', 'M0 156 52 130l37 9 24-19 65 34 50-7 54-26 78 19v90H0z'),
    shape('#382c46', 'M0 178 65 154l56 32 78-14 36 7 125-27v78H0z'),
    shape('#24223a', 'M0 207 73 183l55 9 81-27 53 24 98-10v51H0z'),
    h('path', { d: 'm163 196 26-140 25 140m-46-27h41m-36-28h31m-26-26h22m-17-25h13m-4-42c-22-9-22-35 0-44m0 44c22-9 22-35 0-44m-18 17a26 26 0 0 0 0 39m33-39a26 26 0 0 1 0 39', transform: 'translate(0 10)', stroke: '#f2b982', 'stroke-width': '1.6', fill: 'none', opacity: '.88' }),
    h('circle', { fill: '#ffd197', cx: 189, cy: 65, r: 4 }),
    h('path', { d: 'M0 215q47-9 99 0t81-1m77 0q59-10 103-8', stroke: '#87586e', fill: 'none' }));
  if (film.id === 'northbound') return h('svg', props,
    shape('#526d83', 'M0 0h360v230H0z'),
    shape('#a6b0a7', 'M0 155 63 79l47 58 54-72 92 84 54-57 50 42v96H0z'),
    shape('#657f88', 'M0 175 68 123l53 48 76-61 58 46 64-14 41 27v61H0z'),
    shape('#24374c', 'M0 193 360 111v16L0 208zm0 22 360-79v94H0z'),
    h('path', { d: 'm24 183 309-66m-279 69v29m60-43v33m61-47v33m65-48v33m68-54v36', stroke: '#e2bd82', 'stroke-width': '2', fill: 'none' }));
  if (film.id === 'rain') return h('svg', props,
    shape('#395663', 'M0 0h360v230H0z'),
    shape('#1c3143', 'M0 160 50 85h38v54l31-64h30v78l21-47 34 13v48l39-77 34 14v46l50-53 33 32v101H0z'),
    h('path', { d: 'M36 17 10 95m82-68-46 139m86-153-54 157m89-154-63 183m114-170-43 120m100-143-70 195m112-168-59 163m92-140-40 128', stroke: '#a4b9b7', opacity: '.65' }),
    shape('#e4aa78', 'M59 139h8v11h-8zm78 22h7v10h-7zm122-23h6v17h-6z'));
  if (film.id === 'platform') return h('svg', props,
    shape('#86565b', 'M0 0h360v230H0z'),
    shape('#cf906d', 'M0 23h360v86H0z'),
    shape('#36354a', 'M0 100h360v13H0zm41 0h15v93H41zm252 0h15v93h-15zM0 182l360-24v72H0z'),
    h('path', { d: 'm0 211 360-43m-217 48 217-39', stroke: '#f0b879', 'stroke-width': '3' }));
  return h('svg', props,
    shape('#343654', 'M0 0h360v230H0z'),
    h('circle', { fill: '#e8b58e', cx: 245, cy: 81, r: 45 }),
    shape('#606485', 'M0 142q74-48 141 4t219-1v85H0z'),
    shape('#252a46', 'M0 166q117-52 206 4t154-10v70H0z'),
    h('path', { d: 'M38 52h1m42 21h1m46-33h1m38 75h1m148-77h1m14 85h1', stroke: '#ebc8a9', 'stroke-width': '2', 'stroke-linecap': 'round' }));
}

function focusScreen(node) {
  if (node) node.focus({ preventScroll: true });
}

function restoreFocus(node) {
  if (node) node.focus();
}

function focusRecovery(node) {
  if (!node) return;
  node.focus({ preventScroll: true });
  node.parentElement.scrollIntoView({ block: 'nearest' });
}

function toTop() {
  const viewport = document.getElementById('viewer');
  if (viewport) viewport.scrollTop = 0;
  if (viewport && viewport.getBoundingClientRect().top < 0) viewport.scrollIntoView({ block: 'start' });
}

function switchGroup(label, choices, current, onChange) {
  return h('div', { class: 'switch-group', role: 'group', 'aria-label': label },
    choices.map(([id, name, glyph]) => h('button', {
      type: 'button', key: id, 'aria-pressed': current === id, 'aria-controls': 'viewer',
      onClick: () => { if (id !== current) onChange(id); }
    }, glyph && icon(glyph), name)));
}

function App() {
  const [mode, setMode] = useState('mobile');
  const [view, setView] = useState({ arm: 'treatment', scenario: 'ready', screen: 'home', film: null });
  const { arm, scenario, film, blocked, failed, screen, returnId } = view;
  const picks = arm === 'control' || scenario === 'empty' ? []
    : scenario === 'partial' || failed ? [harbour] : [harbour, signal];

  function reset(nextArm, nextScenario) {
    toTop();
    setView({ arm: nextArm, scenario: nextScenario, screen: 'home', film: null });
  }
  function navigate(nextScreen, nextFilm = null) {
    toTop();
    setView({ ...view, screen: nextScreen, film: nextFilm, blocked: false, returnId: nextScreen === 'home' ? film?.id : null });
  }
  function play() {
    if (scenario === 'failure' && film.id === signal.id) {
      setView({ ...view, failed: true, blocked: true });
    } else navigate('confirmation', film);
  }

  const home = () => h('div', { class: 'screen home', key: 'home', 'data-screen': 'home' },
    h('h1', null, 'Home'),
    h('section', { class: 'resume-shelf', 'aria-labelledby': 'resume-title' },
      h('h2', { id: 'resume-title' }, 'Continue Watching'),
      h('div', { class: 'resume-card' },
        h('div', { class: 'resume-art' }, art(northbound), h('div', { class: 'progress', 'aria-hidden': 'true' })),
        h('div', { class: 'resume-info' }, h('h3', null, northbound.title), h('p', null, northbound.remaining)),
        h('button', {
          type: 'button', class: 'action secondary', 'aria-label': 'Resume Northbound',
          ref: returnId === northbound.id ? restoreFocus : null, onClick: () => navigate('confirmation', northbound)
        }, icon('play'), 'Resume'))),
    picks.length > 0 && h('section', { class: 'spotlight-shelf', 'aria-labelledby': 'spotlight-title' },
      h('div', { class: 'shelf-heading' },
        h('h2', { id: 'spotlight-title' }, 'Spotlight'), h('p', null, 'This week’s editor picks')),
      h('div', { class: 'picks' }, picks.map(pick =>
        h('article', { class: 'pick', key: pick.id },
          h('button', {
            type: 'button', class: 'pick-button', 'aria-labelledby': `${pick.id}-title`,
            'aria-describedby': `${pick.id}-note`, onClick: () => navigate('details', pick),
            ref: returnId === pick.id || (returnId === signal.id && failed && pick.id === harbour.id) ? restoreFocus : null
          }, h('span', { class: 'pick-art' }, art(pick), h('span', { class: 'pick-arrow' }, icon('arrow'))),
          h('span', { class: 'pick-caption' },
            h('span', { class: 'pick-title', id: `${pick.id}-title` }, pick.title), h('span', { class: 'film-meta' }, `${pick.genre} · ${pick.runtime}`)),
          h('span', { class: 'pick-note', id: `${pick.id}-note` }, pick.note)))))),
    h('section', { class: 'trending-shelf', 'aria-labelledby': 'trending-title' },
      h('h2', { id: 'trending-title' }, 'Trending'),
      h('ul', { class: 'trending-list' }, trending.map(title =>
        h('li', { key: title.id }, h('div', { class: 'trend-art' }, art(title)), h('span', null, title.title))))));

  const back = (label = 'Back to Home') => h('button', { type: 'button', class: 'back', onClick: () => navigate('home') }, icon('back'), label);
  const detail = () => h('div', { class: 'screen detail', key: 'details', 'data-screen': 'details' },
    back(),
    h('div', { class: 'detail-layout' },
      h('div', { class: 'detail-art' }, art(film)),
      h('div', { class: 'detail-copy' },
        h('h1', { tabIndex: -1, ref: focusScreen }, film.title),
        h('p', { class: 'film-meta' }, `${film.genre} · ${film.runtime}`),
        h('p', { class: 'synopsis' }, film.synopsis),
        h('div', { class: 'editor-ticket' }, h('strong', null, 'Editor’s note'), h('p', null, film.note)),
        blocked
          ? h('div', { class: 'failure' },
            h('p', { role: 'alert' }, 'This film can’t play right now. Another pick is still available.'),
            h('button', { type: 'button', class: 'action primary', ref: focusRecovery, onClick: () => navigate('home') }, 'Choose another film'))
          : h('button', { type: 'button', class: 'action primary', onClick: play }, icon('play'), 'Play'))));

  const confirmation = () => h('div', { class: 'screen confirmation', key: 'confirmation', 'data-screen': 'confirmation' },
    h('div', { class: 'confirmation-art' }, art(film)),
    h('div', { class: 'confirmation-copy' },
      h('span', { class: 'confirmation-mark' }, icon('check')),
      h('h1', { tabIndex: -1, ref: focusScreen }, film.title),
      h('p', { class: 'confirmation-result' }, film.position ? `Resume from ${film.position}` : 'Ready to play'),
      h('p', { class: 'demo-note' }, 'Playback is simulated. No video plays.'),
      back()));

  return h('div', { class: `presentation ${mode === 'mobile' ? 'mode-mobile' : 'mode-desktop'}` },
    h('a', { class: 'skip', href: '#viewer' }, 'Skip to StreamLine'),
    h('header', { class: 'presenter' },
      h('div', { class: 'presenter-name' },
        h('strong', null, 'Spotlight'), h('span', null, 'First-launch prototype')),
      h('div', { class: 'presenter-controls' },
        switchGroup('Presentation mode', [['mobile', 'Mobile', 'phone'], ['desktop', 'Desktop', 'desktop']], mode, setMode),
        switchGroup('Home comparison', [['control', 'Without Spotlight'], ['treatment', 'With Spotlight']], arm, id => reset(id, 'ready')),
        h('div', { class: 'scenario' }, h('label', { htmlFor: 'scenario' }, 'Scenario'),
          h('select', { id: 'scenario', value: scenario, disabled: arm === 'control', onChange: event => reset(arm, event.currentTarget.value) },
            Object.entries(scenarios).map(([id, label]) => h('option', { key: id, value: id }, label)))))),
    h('div', { class: 'stage' },
      h('div', { class: 'device' }, h('div', { class: 'phone-status', 'aria-hidden': 'true' },
        h('span', null, '9:41'), h('i', { class: 'island' }), h('span', { class: 'battery' })),
      h('main', { class: 'viewport', id: 'viewer', tabIndex: -1, 'aria-label': 'StreamLine viewer experience' },
        h('div', { class: 'masthead' }, h('span', { class: 'wordmark' }, 'StreamLine'), h('span', { class: 'demo-label' }, 'Fictional demo')),
        screen === 'details' ? detail() : screen === 'confirmation' ? confirmation() : home()),
      h('div', { class: 'home-indicator', 'aria-hidden': 'true' }))),
    h('footer', { class: 'presenter-footer' },
      h('span', null, 'Desktop is a presentation view. First launch is scoped to mobile.'),
      h('a', { href: 'spotlight-prd.md' }, 'Read the first-launch PRD')));
}

render(h(App), document.getElementById('prototype'));
