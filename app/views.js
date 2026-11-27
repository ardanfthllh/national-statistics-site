// HTML for each page of AmeriStat, built from the figures in data.js.
// Every number on a page is a real published figure, and the page that shows
// it names its source and year. All values are escaped before they reach HTML.

import {
  AGE_GROUPS,
  CITIES,
  COUNTRY,
  ECONOMY_FACTS,
  GDP_SERIES,
  HEADLINES,
  INFLATION_SERIES,
  POPULATION_FACTS,
  POPULATION_SERIES,
  SOURCES,
  STATES,
  UNEMPLOYMENT_SERIES,
} from './data.js';
import { barChart, lineChart, shareBars } from './charts.js';

const esc = (s) => String(s).replace(/[&<>\"']/g, (c) => `&#${c.charCodeAt(0)};`);

function statCard(h) {
  return `<article class="card"><p class="card-label">${esc(h.label)}</p><p class="card-value">${esc(h.value)}</p><p class="card-note">${esc(h.note)}</p><p class="card-source">${esc(h.source)}</p></article>`;
}

function factList(facts) {
  return `<dl class="facts">${facts.map((f) => `<div class="fact"><dt>${esc(f.label)}</dt><dd><strong>${esc(f.value)}</strong><span>${esc(f.source)}</span></dd></div>`).join('')}</dl>`;
}

function sectionHead(title, intro) {
  return `<h1>${esc(title)}</h1><p class="lede">${esc(intro)}</p>`;
}

export function overview() {
  return `${sectionHead('The United States in numbers', 'The headline figures for the United States — population, the economy, jobs and prices — each with the source and the year it describes.')}
<section class="cards">${HEADLINES.map(statCard).join('')}</section>
<section class="panel"><h2>Population, 2015–2024</h2><p class="panel-sub">Millions of people, July 1 estimates · U.S. Census Bureau</p>${barChart(POPULATION_SERIES, { label: 'United States population 2015 to 2024', unit: 'million', color: '#0e7a6b' })}<p class="panel-foot"><a href="#/population">See the population page &rarr;</a></p></section>
<section class="panel"><h2>Gross domestic product, 2015–2024</h2><p class="panel-sub">Nominal GDP, $ trillion · Bureau of Economic Analysis</p>${lineChart(GDP_SERIES, { label: 'United States nominal GDP 2015 to 2024', unit: '$ trillion', color: '#12324f', format: (v) => `$${v.toFixed(0)}T` })}<p class="panel-foot"><a href="#/economy">See the economy page &rarr;</a></p></section>
<section class="panel"><h2>At a glance</h2>${factList([
    { label: 'Capital', value: COUNTRY.capital, source: '—' },
    { label: 'Land area', value: COUNTRY.areaKm2, source: COUNTRY.areaSource },
    { label: 'Largest state by population', value: 'California, 39.43 million', source: 'U.S. Census Bureau, 2024' },
    { label: 'Largest city', value: 'New York, 8.48 million', source: 'U.S. Census Bureau, 2024' },
  ])}<p class="panel-foot"><a href="#/states">See all ten largest states &rarr;</a></p></section>`;
}

export function population() {
  return `${sectionHead('Population', 'How many people live in the United States, how fast that number is changing, and who they are.')}
<section class="panel"><h2>Population, 2015–2024</h2><p class="panel-sub">Millions of people, July 1 estimates · U.S. Census Bureau</p>${barChart(POPULATION_SERIES, { label: 'United States population 2015 to 2024', unit: 'million', color: '#0e7a6b' })}</section>
<section class="panel"><h2>Age structure</h2><p class="panel-sub">Share of the population · U.S. Census Bureau, 2023</p>${shareBars(AGE_GROUPS, { label: 'Age structure of the United States', color: '#c98a1b' })}</section>
<section class="panel"><h2>The numbers behind it</h2>${factList(POPULATION_FACTS)}</section>
<section class="panel"><h2>Largest cities</h2><p class="panel-sub">July 1 estimates · U.S. Census Bureau, 2024</p><ol class="ranked">${CITIES.map((c) => `<li><span>${esc(c.city)}, ${esc(c.state)}</span><strong>${esc(c.population)}</strong></li>`).join('')}</ol></section>`;
}

export function economy() {
  return `${sectionHead('Economy', 'What the United States produces, what people earn, and what things cost.')}
<section class="panel"><h2>Gross domestic product, 2015–2024</h2><p class="panel-sub">Nominal GDP, $ trillion · Bureau of Economic Analysis</p>${lineChart(GDP_SERIES, { label: 'United States nominal GDP 2015 to 2024', unit: '$ trillion', color: '#12324f', format: (v) => `$${v.toFixed(0)}T` })}</section>
<section class="panel"><h2>Unemployment, 2015–2024</h2><p class="panel-sub">Annual average unemployment rate, % · Bureau of Labor Statistics</p>${lineChart(UNEMPLOYMENT_SERIES, { label: 'United States unemployment rate 2015 to 2024', unit: '%', color: '#b3402e', format: (v) => `${v.toFixed(0)}%` })}</section>
<section class="panel"><h2>Inflation, 2015–2024</h2><p class="panel-sub">Consumer Price Index, annual average change, % · Bureau of Labor Statistics</p>${barChart(INFLATION_SERIES, { label: 'United States CPI inflation 2015 to 2024', unit: '%', color: '#c98a1b' })}</section>
<section class="panel"><h2>The numbers behind it</h2>${factList(ECONOMY_FACTS)}</section>`;
}

export function states(search, sortKey, sortDir) {
  const q = (search || '').trim().toLowerCase();
  let rows = STATES.filter((s) => !q || s.state.toLowerCase().includes(q));
  const keys = { state: (s) => s.state, population: (s) => s.population, share: (s) => s.share, gdp: (s) => s.gdp, gdpPerPerson: (s) => s.gdpPerPerson };
  const key = keys[sortKey] ? sortKey : 'population';
  const dir = sortDir === 'asc' ? 1 : -1;
  rows = [...rows].sort((a, b) => {
    const va = keys[key](a);
    const vb = keys[key](b);
    if (typeof va === 'string') return va.localeCompare(vb) * dir;
    return (va - vb) * dir;
  });
  const arrow = (k) => (key === k ? (dir === 1 ? ' ▲' : ' ▼') : '');
  const head = (k, label) => `<th><button type="button" data-sort="${k}">${esc(label)}${arrow(k)}</button></th>`;
  const body = rows.length
    ? rows.map((s) => `<tr><td>${esc(s.state)}</td><td>${s.population.toFixed(2)}M</td><td>${s.share.toFixed(1)}%</td><td>$${s.gdp.toLocaleString('en-US')}B</td><td>$${s.gdpPerPerson.toLocaleString('en-US')}</td></tr>`).join('')
    : `<tr><td colspan="5">No state matches “${esc(search)}”. <button type="button" data-clear="1">Clear the search</button></td></tr>`;
  return `${sectionHead('States', 'The ten largest states by population, with their share of the country, their GDP and their GDP per person. Tap a column heading to sort; type to filter.')}
<section class="panel"><p class="panel-sub">Population: U.S. Census Bureau, July 1 2024 estimates · GDP: Bureau of Economic Analysis, 2024 · GDP per person computed from the two</p>
<p><label class="search-label">Filter states <input id="state-search" type="search" value="${esc(search || '')}" placeholder="Type a state name…" aria-label="Filter states by name"></label></p>
<table class="states"><thead><tr>${head('state', 'State')}${head('population', 'Population')}${head('share', 'Share')}${head('gdp', 'GDP')}${head('gdpPerPerson', 'GDP per person')}</tr></thead><tbody>${body}</tbody></table>
<p class="panel-foot">Showing ${rows.length} of ${STATES.length} states. <a href="#/sources">Where the figures come from &rarr;</a></p></section>`;
}

export function sources() {
  return `${sectionHead('Sources & methods', 'Every figure on this site comes from a public official source. Nothing here is estimated by this site except the two per-person figures, which are simple divisions of two published figures and are marked “computed”.')}
<section class="panel"><table class="sources"><thead><tr><th>Source</th><th>What it supplied</th><th>Years</th></tr></thead><tbody>${SOURCES.map((s) => `<tr><td><strong>${esc(s.name)}</strong><br><span class="muted">${esc(s.url)}</span></td><td>${esc(s.what)}</td><td>${esc(s.year)}</td></tr>`).join('')}</tbody></table></section>
<section class="panel"><h2>Methods</h2><ul class="methods"><li>Population figures are July 1 estimates from the U.S. Census Bureau; the 2020 figure is the census-year estimate.</li><li>GDP is nominal, in current dollars, from the Bureau of Economic Analysis; it is not adjusted for inflation.</li><li>Unemployment and inflation are annual averages from the Bureau of Labor Statistics.</li><li>GDP per person is GDP divided by population for the same year; debt per person is gross federal debt divided by population.</li><li>All figures were the latest published values when this site was built in November 2026.</li></ul></section>`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no page at this address. <a href="#/">Back to the overview</a>.</p>`;
}
