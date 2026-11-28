// HTML for the board and the deal pages. Every value is escaped before it
// goes into the page, so a product name can never break the markup.

import { percentOff, saving, bestDeal, SIGNAL_LABEL } from "./filters.js";

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
const day = (iso) =>
  new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC";

function signalChip(d) {
  return `<span class="signal ${escape(d.signal)}">${escape(SIGNAL_LABEL[d.signal])}</span>`;
}

function compareLine(d) {
  if (!d.also || d.also.length === 0) return "";
  const parts = d.also.map((a) => `${escape(a.store)} ${usd(a.price)}`).join(" &middot; ");
  return `<p class="also">Also at ${parts}</p>`;
}

export function card(d) {
  return `<article class="deal">
  <div class="deal-top">
    <span class="cat">${escape(d.category)}</span>
    ${signalChip(d)}
  </div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="store">${escape(d.store)}</p>
  <p class="prices"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(saving(d))}</p>
  <p class="why">${escape(d.signalWhy)}</p>
  ${compareLine(d)}
  <p class="meta">Checked ${day(d.checked)}</p>
  <p><a class="buy" href="${escape(d.url)}" rel="noopener">View at ${escape(d.store)} &rarr;</a></p>
</article>`;
}

export function hero(d) {
  return `<section class="hero">
  <p class="kicker">Best cut on the board</p>
  <h2><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h2>
  <p class="store">${escape(d.store)} &middot; ${escape(d.category)}</p>
  <p class="prices"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(saving(d))}</p>
  <p class="why">${escape(d.signalWhy)}</p>
  <p><a class="buy" href="${escape(d.url)}" rel="noopener">View at ${escape(d.store)} &rarr;</a></p>
</section>`;
}

export function board(deals, all, state) {
  const best = bestDeal(all);
  const cats = [...new Set(all.map((d) => d.category))].sort();
  const sts = [...new Set(all.map((d) => d.store))].sort();
  const opt = (v, label, cur) => `<option value="${escape(v)}"${v === cur ? " selected" : ""}>${escape(label)}</option>`;
  return `${hero(best)}
<form class="controls" id="controls">
  <label>Search <input type="search" id="q" value="${escape(state.q)}" placeholder="AirPods, TV, Dyson&hellip;"></label>
  <label>Category <select id="category">${opt("all", "All categories", state.category)}${cats.map((c) => opt(c, c, state.category)).join("")}</select></label>
  <label>Store <select id="store">${opt("all", "All stores", state.store)}${sts.map((s) => opt(s, s, state.store)).join("")}</select></label>
  <label>Min. discount <select id="minoff">${[0, 25, 40, 50].map((n) => opt(String(n), n === 0 ? "Any discount" : `${n}% off or more`, String(state.minOff))).join("")}</select></label>
  <label>Sort <select id="sort">${opt("discount", "Biggest discount", state.sort)}${opt("saving", "Biggest saving", state.sort)}${opt("price", "Lowest price", state.sort)}${opt("az", "A to Z", state.sort)}</select></label>
</form>
<p class="count" id="count">${deals.length} of ${all.length} deals</p>
<section class="grid" id="grid">${deals.length === 0 ? "<p class=\"empty\">No deal matches. Try a different search or filter.</p>" : deals.map(card).join("")}</section>`;
}

export function detail(d) {
  return `<p><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <p class="deal-top"><span class="cat">${escape(d.category)}</span> ${signalChip(d)}</p>
  <h2>${escape(d.title)}</h2>
  <p class="store">${escape(d.store)}</p>
  <p class="prices big"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(saving(d))}</p>
  <p class="why">${escape(d.signalWhy)}</p>
  ${compareLine(d)}
  <dl>
    <dt>Checked</dt><dd>${day(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p><a class="buy" href="${escape(d.url)}" rel="noopener">View at ${escape(d.store)} &rarr;</a></p>
  <p class="note">Prices change fast on Black Friday — check the price at the store before you buy.</p>
</article>`;
}

export function missing() {
  return `<h2>Not found</h2><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
