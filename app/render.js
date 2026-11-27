// Rendering: builds the summary strip, the same-product comparisons and
// the deal cards from the filtered list. Text is set with textContent so
// deal data can never inject markup into the page.
window.DealRender = (function () {
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function priceLine(deal) {
    var line = el('p', 'price-line');
    line.appendChild(el('span', 'sale-price', window.DealVerdict.money(deal.sale)));
    line.appendChild(el('span', 'usual-price', 'was ' + window.DealVerdict.money(deal.usual)));
    line.appendChild(el('span', 'discount-badge',
      window.DealVerdict.discountPercent(deal) + '% off'));
    return line;
  }

  function dealCard(deal) {
    var card = el('article', 'deal-card');
    var head = el('div', 'card-head');
    head.appendChild(el('span', 'store-name', deal.store));
    head.appendChild(el('span', 'category-name', deal.category));
    card.appendChild(head);
    card.appendChild(el('h3', 'product-name', deal.product));
    card.appendChild(priceLine(deal));
    var verdictRow = el('p', 'verdict-row');
    verdictRow.appendChild(el('span',
      'verdict-badge ' + window.DealVerdict.verdictClass(deal), deal.verdict));
    verdictRow.appendChild(el('span', 'savings-note',
      'saves ' + window.DealVerdict.money(window.DealVerdict.savings(deal))));
    card.appendChild(verdictRow);
    card.appendChild(el('p', 'evidence', deal.evidence));
    if (deal.condition) card.appendChild(el('p', 'condition', 'Condition: ' + deal.condition));
    card.appendChild(el('p', 'checked-line',
      'Checked ' + deal.checked + ' · ' + deal.source));
    var link = el('a', 'store-link', 'View at ' + deal.store);
    link.href = deal.url;
    link.rel = 'noopener';
    card.appendChild(link);
    return card;
  }

  function renderCards(container, deals) {
    container.textContent = '';
    if (deals.length === 0) {
      container.appendChild(el('p', 'empty-note',
        'No deals match those filters. Loosen the discount or clear the search.'));
      return;
    }
    deals.forEach(function (deal) { container.appendChild(dealCard(deal)); });
  }

  function renderSummary(container, deals) {
    container.textContent = '';
    var best = window.DealFilters.sortDeals(deals, 'verdict').slice(0, 3);
    best.forEach(function (deal) {
      var item = el('div', 'summary-item');
      item.appendChild(el('span', 'summary-verdict ' + window.DealVerdict.verdictClass(deal), deal.verdict));
      item.appendChild(el('span', 'summary-product', deal.product));
      item.appendChild(el('span', 'summary-price',
        window.DealVerdict.money(deal.sale) + ' at ' + deal.store));
      container.appendChild(item);
    });
  }

  function comparisonGroups(deals) {
    var byProduct = {};
    deals.forEach(function (deal) {
      if (!byProduct[deal.product]) byProduct[deal.product] = [];
      byProduct[deal.product].push(deal);
    });
    return Object.keys(byProduct)
      .filter(function (name) { return byProduct[name].length > 1; })
      .map(function (name) { return byProduct[name]; });
  }

  function renderComparisons(container, deals) {
    container.textContent = '';
    comparisonGroups(deals).forEach(function (group) {
      var sorted = group.slice().sort(function (a, b) { return a.sale - b.sale; });
      var box = el('div', 'compare-box');
      box.appendChild(el('h3', 'compare-title', sorted[0].product));
      sorted.forEach(function (deal, index) {
        var row = el('p', 'compare-row' + (index === 0 ? ' compare-best' : ''));
        row.appendChild(el('span', 'compare-store', deal.store));
        row.appendChild(el('span', 'compare-price', window.DealVerdict.money(deal.sale)));
        row.appendChild(el('span', 'compare-note',
          index === 0 ? 'lowest checked' : '+' + window.DealVerdict.money(deal.sale - sorted[0].sale)));
        box.appendChild(row);
      });
      container.appendChild(box);
    });
  }

  return {
    renderCards: renderCards,
    renderSummary: renderSummary,
    renderComparisons: renderComparisons
  };
})();
