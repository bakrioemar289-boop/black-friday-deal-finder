// The deal finder: hash routes, search, filters and sorting.
//
//   #/            the board, best deals first
//   #/deal/<id>   one deal, with its check time and source
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals, CHECKED_LINE } from "./data.js";
import { filterDeals, sortDeals } from "./filters.js";
import { board, detail, missing, card } from "./views.js";

const app = document.getElementById("app");
document.getElementById("checked-line").textContent = CHECKED_LINE;

const state = { q: "", category: "all", store: "all", minOff: 0, sort: "discount" };

function currentDeals() {
  return sortDeals(filterDeals(deals, state), state.sort);
}

function paintGrid() {
  const shown = currentDeals();
  const grid = document.getElementById("grid");
  const count = document.getElementById("count");
  if (grid) grid.innerHTML = shown.length === 0 ? '<p class="empty">No deal matches. Try a different search or filter.</p>' : shown.map(card).join("");
  if (count) count.textContent = `${shown.length} of ${deals.length} deals`;
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Deal Finder`;
    app.innerHTML = found ? detail(found) : missing();
  } else {
    document.title = "Deal Finder — 34 real Black Friday deals";
    app.innerHTML = board(currentDeals(), deals, state);
    const form = document.getElementById("controls");
    form.addEventListener("input", (e) => {
      if (e.target.id === "q") state.q = e.target.value;
      if (e.target.id === "category") state.category = e.target.value;
      if (e.target.id === "store") state.store = e.target.value;
      if (e.target.id === "minoff") state.minOff = Number(e.target.value);
      if (e.target.id === "sort") state.sort = e.target.value;
      paintGrid();
    });
    form.addEventListener("submit", (e) => e.preventDefault());
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
