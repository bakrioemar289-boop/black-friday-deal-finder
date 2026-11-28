// Filtering and sorting for the deal board. Pure functions over the deals list,
// so the list, the counts and the detail page all agree on what "best" means.

export function percentOff(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

export function saving(d) {
  return Math.round((d.was - d.price) * 100) / 100;
}

export function categories(deals) {
  return [...new Set(deals.map((d) => d.category))].sort();
}

export function stores(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}

export function filterDeals(deals, { q, category, store, minOff }) {
  const query = q.trim().toLowerCase();
  return deals.filter((d) => {
    if (query && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(query)) return false;
    if (category !== "all" && d.category !== category) return false;
    if (store !== "all" && d.store !== store) return false;
    if (percentOff(d) < minOff) return false;
    return true;
  });
}

const sorts = {
  discount: (a, b) => percentOff(b) - percentOff(a) || saving(b) - saving(a),
  saving: (a, b) => saving(b) - saving(a) || percentOff(b) - percentOff(a),
  price: (a, b) => a.price - b.price,
  az: (a, b) => a.title.localeCompare(b.title),
};

export function sortDeals(deals, key) {
  return [...deals].sort(sorts[key] || sorts.discount);
}

// The board's verdict: the single best cut, by discount then by dollars saved.
export function bestDeal(deals) {
  return sortDeals(deals, "discount")[0];
}

export const SIGNAL_LABEL = {
  "new-low": "New low",
  strong: "Strong price",
  routine: "Routine sale",
};
