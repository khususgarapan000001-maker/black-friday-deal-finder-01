// Page wiring: fills the filter controls from the data, applies the
// state (including any shared #cat=... link) and re-renders on change.
(function () {
  var deals = window.DEAL_DESK_DATA;
  var state = window.DealFilters.stateFromHash(window.location.hash);

  var searchInput = document.getElementById('search');
  var categorySelect = document.getElementById('category');
  var storeSelect = document.getElementById('store');
  var discountSelect = document.getElementById('discount');
  var sortSelect = document.getElementById('sort');
  var countLine = document.getElementById('count');
  var cards = document.getElementById('cards');
  var summary = document.getElementById('summary');
  var comparisons = document.getElementById('comparisons');

  function fillSelect(select, values, allLabel) {
    var all = document.createElement('option');
    all.value = 'All';
    all.textContent = allLabel;
    select.appendChild(all);
    values.forEach(function (value) {
      var option = document.createElement('option');
      option.value = value;
      option.textContent = value;
      select.appendChild(option);
    });
  }

  function refresh() {
    var visible = window.DealFilters.sortDeals(
      window.DealFilters.applyFilters(deals, state), state.sort);
    countLine.textContent = 'Showing ' + visible.length + ' of ' + deals.length + ' checked deals';
    window.DealRender.renderCards(cards, visible);
  }

  fillSelect(categorySelect, window.DealFilters.uniqueValues(deals, 'category'), 'All categories');
  fillSelect(storeSelect, window.DealFilters.uniqueValues(deals, 'store'), 'All stores');

  searchInput.value = state.query;
  categorySelect.value = state.category;
  storeSelect.value = state.store;
  discountSelect.value = String(state.minDiscount);
  sortSelect.value = state.sort;

  searchInput.addEventListener('input', function () { state.query = searchInput.value; refresh(); });
  categorySelect.addEventListener('change', function () { state.category = categorySelect.value; refresh(); });
  storeSelect.addEventListener('change', function () { state.store = storeSelect.value; refresh(); });
  discountSelect.addEventListener('change', function () { state.minDiscount = parseInt(discountSelect.value, 10); refresh(); });
  sortSelect.addEventListener('change', function () { state.sort = sortSelect.value; refresh(); });

  window.DealRender.renderSummary(summary, deals);
  window.DealRender.renderComparisons(comparisons, deals);
  refresh();

  // Anchor links land after the cards render, so honour them last.
  if (window.location.hash === '#comparisons-section') {
    document.getElementById('comparisons-section').scrollIntoView();
  }
})();
