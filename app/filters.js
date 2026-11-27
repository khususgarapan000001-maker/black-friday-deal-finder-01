// Filtering and sorting: pure functions over the deal list, driven by
// the search box and the category, store, discount and sort controls.
window.DealFilters = (function () {
  function uniqueValues(deals, key) {
    var seen = {};
    var values = [];
    deals.forEach(function (deal) {
      if (!seen[deal[key]]) { seen[deal[key]] = true; values.push(deal[key]); }
    });
    return values.sort();
  }

  function matchesQuery(deal, query) {
    if (!query) return true;
    var haystack = (deal.product + ' ' + deal.store + ' ' + deal.category).toLowerCase();
    return haystack.indexOf(query.toLowerCase()) !== -1;
  }

  function applyFilters(deals, state) {
    return deals.filter(function (deal) {
      if (state.category !== 'All' && deal.category !== state.category) return false;
      if (state.store !== 'All' && deal.store !== state.store) return false;
      if (window.DealVerdict.discountPercent(deal) < state.minDiscount) return false;
      return matchesQuery(deal, state.query);
    });
  }

  function sortDeals(deals, sortKey) {
    var copy = deals.slice();
    copy.sort(function (a, b) {
      if (sortKey === 'discount') {
        return window.DealVerdict.discountPercent(b) - window.DealVerdict.discountPercent(a);
      }
      if (sortKey === 'price') return a.sale - b.sale;
      var byVerdict = window.DealVerdict.verdictRank(a) - window.DealVerdict.verdictRank(b);
      if (byVerdict !== 0) return byVerdict;
      return window.DealVerdict.discountPercent(b) - window.DealVerdict.discountPercent(a);
    });
    return copy;
  }

  function stateFromHash(hash) {
    var state = { query: '', category: 'All', store: 'All', minDiscount: 0, sort: 'verdict' };
    hash.replace(/^#/, '').split('&').forEach(function (pair) {
      var parts = pair.split('=');
      if (parts.length !== 2) return;
      var value = decodeURIComponent(parts[1].replace(/\+/g, ' '));
      if (parts[0] === 'q') state.query = value;
      if (parts[0] === 'cat') state.category = value;
      if (parts[0] === 'store') state.store = value;
      if (parts[0] === 'min') state.minDiscount = parseInt(value, 10) || 0;
      if (parts[0] === 'sort') state.sort = value;
    });
    return state;
  }

  return {
    uniqueValues: uniqueValues,
    applyFilters: applyFilters,
    sortDeals: sortDeals,
    stateFromHash: stateFromHash
  };
})();
