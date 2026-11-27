// Verdict maths: discount percentages are always computed from the two
// prices on the card, so a shown percentage can never disagree with them.
window.DealVerdict = (function () {
  var RANK = { 'True low': 0, 'Strong': 1, 'Routine': 2, 'Inflated list': 3 };

  function discountPercent(deal) {
    return Math.round((1 - deal.sale / deal.usual) * 100);
  }

  function savings(deal) {
    return deal.usual - deal.sale;
  }

  function verdictRank(deal) {
    return RANK[deal.verdict];
  }

  function verdictClass(deal) {
    return 'verdict-' + deal.verdict.toLowerCase().replace(/\s+/g, '-');
  }

  function money(amount) {
    return '$' + amount.toLocaleString('en-US', {
      minimumFractionDigits: 2, maximumFractionDigits: 2
    });
  }

  return {
    discountPercent: discountPercent,
    savings: savings,
    verdictRank: verdictRank,
    verdictClass: verdictClass,
    money: money
  };
})();
