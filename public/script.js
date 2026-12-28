// Page code: the scenario list, maps, sliders and the detail panel.

import { SCENARIOS, matchCustomTemplate } from './scenarios.js';
import { computeLayout, effectStrengths, escapeHtml as esc, strengthName } from './simulation.js';

const $ = (id) => document.getElementById(id);
const LOADING_MESSAGES = ['Finding the first effects', 'Tracing what follows', 'Weighing the trade-offs'];
const CHANGES = { '↑': 'Likely increases', '↓': 'Likely decreases' };
let scenario = null;
let values = {};
let openedNode = null;

// ---------- maps ----------
const startValues = (s) => Object.fromEntries(s.assumptions.map((a) => [a.id, a.defaultVal]));

function drawMap(area, { nodes, assumptions }, current, onNode) {
  const svg = area.querySelector('.connectors');
  area.querySelectorAll('.node').forEach((n) => n.remove());
  svg.replaceChildren();
  let space = area.querySelector('.map-space');
  if (!space) {
    space = document.createElement('div');
    space.className = 'map-space';
    area.append(space);
    space.append(svg);
  }
  const { positions, width, height } = computeLayout(nodes, area.clientWidth, area.clientHeight);
  space.style.width = `${width}px`;
  space.style.height = `${height}px`;

  nodes.forEach((node, i) => {
    const to = positions[node.id];
    const from = positions[node.parentId];
    if (from) {
      const middle = (from.y + to.y) / 2;
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      line.setAttribute('d', `M ${from.x} ${from.y} C ${from.x} ${middle}, ${to.x} ${middle}, ${to.x} ${to.y}`);
      line.setAttribute('class', 'connector');
      line.dataset.to = node.id;
      svg.append(line);
      line.style.setProperty('--wait', `${100 + node.depth * 60}ms`);
    }
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'node';
    el.dataset.id = node.id;
    el.dataset.depth = node.depth;
    el.style.left = `${to.x}px`;
    el.style.top = `${to.y}px`;
    const arrow = CHANGES[node.change] ? ` ${node.change}` : '';
    el.innerHTML = `
      <span class="node-title">${esc(node.label).replace(/\n/g, '<br>')}${arrow}</span>
      ${node.parentId ? '<span class="node-strength"></span>' : ''}`;
    el.addEventListener('click', () => onNode(node, el));
    space.append(el);
    el.style.setProperty('--wait', `${Math.min(i, 6) * 60}ms`);
  });
  showStrengths(area, nodes, assumptions, current);
  area.scrollLeft = (width - area.clientWidth) / 2; // on small screens, start with the first box in view
}

function showStrengths(area, nodes, assumptions, current) {
  const strengths = effectStrengths(nodes, assumptions, current);
  area.querySelectorAll('.node').forEach((el) => {
    const name = strengthName(strengths[el.dataset.id]);
    el.dataset.strength = name;
    const label = el.querySelector('.node-strength');
    if (label) label.textContent = `${name[0].toUpperCase()}${name.slice(1)} effect`;
  });
  area.querySelectorAll('.connector').forEach((line) => {
    const strength = strengths[line.dataset.to];
    line.dataset.strength = strengthName(strength);
    line.style.setProperty('--strength', strength.toFixed(2));
  });
}

function drawSliders(bar, assumptions, current, onChange) {
  bar.replaceChildren(...assumptions.map((a) => {
    const id = `${bar.id}-${a.id}`;
    const item = document.createElement('div');
    item.className = 'slider';
    item.innerHTML = `
      <label for="${esc(id)}">${esc(a.label)}</label>
      <input type="range" id="${esc(id)}" min="0" max="100" value="${Number(current[a.id])}">
      <div class="slider-ends"><span>${esc(a.min)}</span><span>${esc(a.max)}</span></div>`;
    item.title = a.description ?? '';
    item.querySelector('input').addEventListener('input', (e) => {
      current[a.id] = Number(e.target.value);
      onChange();
    });
    return item;
  }));
}

// ---------- landing page ----------
const hero = SCENARIOS.find((s) => s.id === 'tuition');
const heroValues = startValues(hero);
const drawHero = () => drawMap($('hero-map'), hero, heroValues, () => launch(hero));

function renderLanding() {
  $('hero-caption').textContent = `What if ${hero.title}?`;
  drawSliders($('hero-sliders'), hero.assumptions, heroValues,
    () => showStrengths($('hero-map'), hero.nodes, hero.assumptions, heroValues));
  drawHero();
  $('cards-grid').append(...SCENARIOS.map((s) => {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'scenario';
    row.innerHTML = `<span class="scenario-title">What if ${esc(s.title)}?</span>
      <span class="scenario-preview">${esc(s.preview)}</span>`;
    row.addEventListener('click', () => launch(s));
    return row;
  }));
}

// ---------- scenario page ----------
function showPage(id) {
  for (const page of document.querySelectorAll('.page')) {
    page.classList.toggle('active', page.id === id);
    page.inert = page.id !== id; // hidden pages must not catch the Tab key
  }
}

const drawScenario = () => drawMap($('graph-area'), scenario, values, openPanel);

function launch(next, notice = '') {
  scenario = next;
  values = startValues(next);
  $('sim-scenario-label').textContent = `What if ${next.title}?`;
  $('sim-notice').textContent = notice;
  showPage('page-sim');
  $('page-sim').scrollTop = 0;
  drawSliders($('assumptions-bar'), next.assumptions, values,
    () => showStrengths($('graph-area'), next.nodes, next.assumptions, values));
  drawScenario();
  $('btn-back').focus();
}

function openPanel(node, el) {
  openedNode = el;
  $('graph-area').querySelectorAll('.node').forEach((n) => n.classList.toggle('active', n === el));
  const list = (items) => `<ul>${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const d = node.detail;
  $('panel-content').innerHTML = `
    <h2>${esc(node.label.replace(/\n/g, ' '))}</h2>
    ${CHANGES[node.change] ? `<p class="change">${CHANGES[node.change]}</p>` : ''}
    <h3>Why this could happen</h3><p>${esc(d.why)}</p>
    <h3>Possible benefits</h3>${list(d.positive)}
    <h3>Possible trade-offs</h3>${list(d.tradeoff)}
    <h3>What this assumes</h3><p>${esc(d.assumption)}</p>`;
  $('detail-panel').inert = false;
  $('detail-panel').classList.add('open');
  $('panel-close').focus();
}

function closePanel() {
  if (!openedNode) return;
  $('detail-panel').classList.remove('open');
  $('detail-panel').inert = true;
  openedNode.classList.remove('active');
  openedNode.focus();
  openedNode = null;
}

// ---------- typed questions ----------
async function askAI(text) {
  const res = await fetch('/api/simulate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ scenario: text }),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.nodes) throw new Error(data?.error ?? 'AI mode is not available here.');
  return data;
}

function showLoading(on) {
  clearInterval(showLoading.timer);
  $('ai-loading-overlay').classList.toggle('visible', on);
  $('ai-loading-overlay').setAttribute('aria-hidden', String(!on));
  if (!on) return;
  let i = 0;
  $('ai-loading-sub').textContent = LOADING_MESSAGES[0];
  showLoading.timer = setInterval(() => {
    $('ai-loading-sub').textContent = LOADING_MESSAGES[++i % LOADING_MESSAGES.length];
  }, 2000);
}

async function simulateTyped() {
  const input = $('custom-input');
  const button = $('btn-custom');
  const text = input.value.trim().replace(/^what if\s+/i, '').replace(/\?+$/, '');
  if (text.length < 3) return input.focus();
  if (button.disabled) return undefined;
  button.disabled = true;
  showLoading(true);
  try {
    launch(await askAI(text), 'Written by AI. It can be wrong, so treat it as a starting point.');
  } catch (error) {
    const reason = error instanceof TypeError ? 'Could not reach the server.' : error.message;
    launch(matchCustomTemplate(text), `${reason} Showing a general template instead.`);
  } finally {
    showLoading(false);
    button.disabled = false;
  }
  return undefined;
}

// ---------- start ----------
renderLanding();
$('btn-explore').addEventListener('click', () => $('scenarios').scrollIntoView({ behavior: 'smooth' }));
$('btn-own').addEventListener('click', () => $('custom-input').focus());
$('btn-back').addEventListener('click', () => { closePanel(); showPage('page-landing'); drawHero(); });
$('panel-close').addEventListener('click', closePanel);
$('graph-area').addEventListener('click', (e) => { if (!e.target.closest('.node')) closePanel(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePanel(); });
$('btn-custom').addEventListener('click', simulateTyped);
$('custom-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') simulateTyped(); });

// A link such as /#tuition opens that scenario directly.
const linked = SCENARIOS.find((s) => s.id === location.hash.slice(1));
if (linked) launch(linked);

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    closePanel();
    if ($('page-sim').classList.contains('active')) drawScenario();
    else drawHero();
  }, 200);
});
