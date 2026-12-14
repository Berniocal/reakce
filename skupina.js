'use strict';

const $ = id => document.getElementById(id);
const arena = $('arena');
const pad = $('pad');
const input = $('players');
const setup = $('setup');
const results = $('results');
const FACE = 'http://www.w3.org/2000/svg';
const HANDOVER = 2000;
const WAIT_MIN = 1000;
const WAIT_SPREAD = 2600;
let participants = 0, order = [], hits = [], previous = [];
let timer = 0, frame = 0, phase = 'idle', cueAt = 0;
let inspected = [], checkIndex = 0;

const format = ms => (ms / 1000).toFixed(3).replace('.', ',') + ' s';
const faceName = number => REAKCE_KARTY[number - 1][0];
const activeCount = () => input.validity.valid ? input.valueAsNumber : 0;
const playerIds = count => Array.from({length: count}, (_, i) => i + 1);

function face(number) {
  const icon = document.createElementNS(FACE, 'svg');
  icon.setAttribute('viewBox', '0 0 100 100');
  icon.setAttribute('class', 'face');
  icon.setAttribute('aria-hidden', 'true');
  icon.innerHTML = REAKCE_KARTY[number - 1][1]; // Fixed artwork, not user input.
  return icon;
}
function makePlayer(number) {
  const label = document.createElement('span');
  label.className = 'player';
  label.setAttribute('aria-label', 'Smajlík ' + number + ': ' + faceName(number));
  const tag = document.createElement('strong');
  tag.textContent = number;
  label.append(face(number), tag);
  return label;
}
function refreshRoster() {
  $('roster').replaceChildren(...playerIds(activeCount()).map(number => {
    const item = document.createElement('li');
    item.append(makePlayer(number));
    return item;
  }));
}
function shuffled(ids) {
  for (let i = ids.length - 1; i > 0; --i) {
    const j = Math.floor(Math.random() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  return ids;
}
function stopPending() {
  clearTimeout(timer);
  cancelAnimationFrame(frame);
}
function showArena(next, title, hint, person) {
  phase = next;
  arena.dataset.phase = next;
  $('arena-title').textContent = title;
  $('arena-hint').textContent = hint;
  const signal = $('signal-face');
  signal.hidden = !person;
  signal.replaceChildren(...(person ? [face(person)] : []));
}
function waitForCue() {
  stopPending();
  showArena('waiting', 'Čekejte…', 'Klepá jen ten, jehož smajlík se objeví.');
  $('progress').textContent = 'Tah ' + (hits.length + 1) + ' / ' + participants;
  timer = setTimeout(() => {
    frame = requestAnimationFrame(() => {
      if (phase !== 'waiting' || document.hidden) return;
      const number = order[hits.length];
      showArena('ready', 'Smajlík ' + number, faceName(number) + ': teď klepni!', number);
      cueAt = performance.now();
    });
  }, WAIT_MIN + Math.random() * WAIT_SPREAD);
}
function beginRound() {
  stopPending();
  order = shuffled(playerIds(participants));
  hits = [];
  $('main').inert = true;
  arena.hidden = false;
  pad.focus({preventScroll: true});
  waitForCue();
}
function leaveArena() {
  stopPending();
  phase = 'idle';
  arena.hidden = true;
  $('main').inert = false;
}
function rejectEarly() {
  stopPending();
  showArena('early', 'Příliš brzy!', 'Tah se nezapočítal. Čekejte na smajlíka; kartičku zatím neodkládejte.');
  timer = setTimeout(waitForCue, 950);
}
function respond(event) {
  if (phase !== 'waiting' && phase !== 'ready') return;
  if (phase === 'waiting') {
    rejectEarly();
    return;
  }
  const now = performance.now();
  const stamp = event.timeStamp > 1e12 ? event.timeStamp - performance.timeOrigin : event.timeStamp;
  const pressedAt = Number.isFinite(stamp) && stamp > 0 && stamp <= now + 1 ? Math.min(stamp, now) : now;
  const elapsed = pressedAt - cueAt;
  if (elapsed < 0) { // A touch dispatched late may still precede the cue.
    rejectEarly();
    return;
  }
  const number = order[hits.length];
  hits.push({number, time: Math.round(elapsed), turn: hits.length + 1});
  if (hits.length === participants) {
    previous = hits.slice().reverse();
    inspected = Array(participants).fill(null);
    checkIndex = 0;
    showResults();
    return;
  }
  showArena('switch', 'Odlož kartičku', 'Polož ji na hromádku a ustup od obrazovky.');
  // Ignore stray taps during the handover. The next cue starts after this pause plus a random wait.
  timer = setTimeout(waitForCue, HANDOVER);
}
function showResults() {
  leaveArena();
  setup.hidden = true;
  results.hidden = false;
  $('roundMean').textContent = format(previous.reduce((sum, hit) => sum + hit.time, 0) / previous.length);
  $('round-count').textContent = 'Počet změřených reakcí: ' + previous.length;
  drawTimes();
  drawCheck();
  $('results-title').focus();
}
function drawTimes() {
  const rows = previous.map(({number, time, turn}, i) => {
    const row = document.createElement('tr');
    const orderCell = row.insertCell();
    const cardCell = row.insertCell();
    const timeCell = row.insertCell();
    orderCell.textContent = turn + '.';
    cardCell.append(makePlayer(number));
    if (inspected[i] === false) {
      const flag = document.createElement('span');
      flag.className = 'check-flag';
      flag.textContent = 'Nesedí';
      cardCell.append(flag);
    }
    timeCell.textContent = format(time);
    return row;
  });
  $('individual').replaceChildren(...rows);
}
function drawCheck() {
  const finished = checkIndex === previous.length;
  const warnings = inspected.filter(v => v === false).length;
  $('check-actions').hidden = finished;
  $('check-reopen').hidden = !finished;
  $('check-back').disabled = checkIndex === 0;
  $('check-progress').dataset.status = finished ? (warnings ? 'warning' : 'success') :
    inspected[checkIndex] === false ? 'warning' : '';
  const suffix = inspected[checkIndex] === true ? ' • Sedí' :
    inspected[checkIndex] === false ? ' • Nesedí' : '';
  $('check-progress').textContent = finished ?
    (warnings ? 'Kontrola hotová. Počet neshod: ' + warnings + '.' : 'Kontrola hotová. Všechny kartičky sedí.') :
    'Kartička ' + (checkIndex + 1) + ' z ' + previous.length +
      (checkIndex === 0 ? ' • vršek hromádky' : '') + suffix;
  $('check-card').hidden = finished;
  $('check-card').replaceChildren(...(finished ? [] : [makePlayer(previous[checkIndex].number)]));
}
function markCheck(match) {
  inspected[checkIndex++] = match;
  drawTimes();
  drawCheck();
  if (checkIndex === previous.length) $('check-reopen').focus({preventScroll:true});
}
function backToSetup() {
  leaveArena();
  results.hidden = true;
  setup.hidden = false;
  input.focus();
}
pad.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0) return;
  event.preventDefault();
  respond(event);
}, {passive: false});
pad.addEventListener('click', event => {
  if (event.detail === 0) respond(event); // Keyboard or assistive activation.
});
$('config').addEventListener('submit', event => {
  event.preventDefault();
  const count = activeCount();
  if (!count) return;
  participants = count;
  previous = [];
  beginRound();
});
input.addEventListener('input', refreshRoster);
$('cancel').addEventListener('click', () => previous.length ? showResults() : backToSetup());
$('edit').addEventListener('click', backToSetup);
$('again').addEventListener('click', beginRound);
$('check-wrong').addEventListener('click', () => markCheck(false));
$('check-match').addEventListener('click', () => markCheck(true));
$('check-back').addEventListener('click', () => {
  if (checkIndex > 0) { --checkIndex; drawCheck(); }
});
$('check-reopen').addEventListener('click', () => {
  checkIndex = previous.length - 1;
  drawCheck();
  $('check-match').focus({preventScroll:true});
});
arena.addEventListener('keydown', event => {
  if (event.key === 'Escape') $('cancel').click();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && !arena.hidden) $('cancel').click();
});
refreshRoster();
