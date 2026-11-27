// Deal data: every price below was read from a named store or a deals
// source that names the store during the Black Friday 2026 sale window.
// "checked" is the day the price was read for this page; "source" says
// where the price was read and when that source last updated it.
window.DEAL_DESK_DATA = [
  {
    product: 'TCL 65-inch 4K UHD HDR Smart TV with Fire TV (2026)',
    store: 'Best Buy', category: 'TVs', sale: 229.99, usual: 469.99,
    url: 'https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+4K+Fire+TV',
    checked: '28 Nov 2026', source: 'Best Buy Black Friday release, re-checked 27 Nov 2026',
    verdict: 'Strong',
    evidence: 'Best Buy lists $240 off in its own release. TVs peak on Black Friday, and Walmart prices its 65-inch Hisense within $2 of this.'
  },
  {
    product: 'Hisense 65-inch H5R1 4K Roku TV',
    store: 'Walmart', category: 'TVs', sale: 228, usual: 398,
    url: 'https://www.walmart.com/search?q=Hisense+65-inch+H5R1+4K+Roku+TV',
    checked: '28 Nov 2026', source: 'Benzinga Black Friday roundup, 27 Nov 2026',
    verdict: 'Strong',
    evidence: 'Walmart doorbuster pricing for a 65-inch 4K set, $1.99 under Best Buy\u2019s TCL. The whole size class is genuinely cheap this weekend.'
  },
  {
    product: 'Apple MacBook Air 13-inch (M5, 16GB/512GB)',
    store: 'Amazon', category: 'Laptops', sale: 989, usual: 1299,
    url: 'https://www.amazon.com/s?k=MacBook+Air+13-inch+M5+16GB+512GB',
    checked: '28 Nov 2026', source: '9to5Toys deal report, 23 Nov 2026',
    verdict: 'True low',
    evidence: 'Lowest price reported for this configuration, $60 under Best Buy\u2019s $1,049. Amazon prices move daily, so re-check before paying.'
  },
  {
    product: 'Apple MacBook Air 13-inch (M5, 16GB/512GB)',
    store: 'Best Buy', category: 'Laptops', sale: 1049, usual: 1299,
    url: 'https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Air+M5+13-inch',
    checked: '28 Nov 2026', source: 'Best Buy Black Friday release, re-checked 27 Nov 2026',
    verdict: 'Routine',
    evidence: 'Same laptop as Amazon\u2019s $989 offer, $60 more. Worth it for store pickup, but it is not the low price.'
  },
  {
    product: 'HP OmniBook 5 14-inch 2K OLED Touch Laptop (8GB/256GB)',
    store: 'Best Buy', category: 'Laptops', sale: 449.99, usual: 799.99,
    url: 'https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14+OLED',
    checked: '28 Nov 2026', source: 'Best Buy Black Friday release, re-checked 27 Nov 2026',
    verdict: 'Strong',
    evidence: '$350 off an OLED touchscreen laptop. The trade-off is 8GB of memory, so check your workload before buying.'
  },
  {
    product: 'MacBook Neo 256GB',
    store: 'Amazon', category: 'Laptops', sale: 599.99, usual: 699,
    url: 'https://www.amazon.com/s?k=MacBook+Neo+256GB',
    checked: '28 Nov 2026', source: 'Benzinga Black Friday roundup, 27 Nov 2026',
    verdict: 'Routine',
    evidence: 'Down from about $649 earlier in November. A small cut on the budget model, not a doorbuster.'
  },
  {
    product: 'Sony WH-1000XM5 Wireless Noise-Cancelling Headphones',
    store: 'Best Buy', category: 'Audio', sale: 169, usual: 398,
    url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5',
    checked: '28 Nov 2026', source: 'Best Buy Black Friday release, re-checked 27 Nov 2026',
    verdict: 'True low',
    evidence: '$229 off. The XM5 is the previous generation, which is exactly why it can be this cheap; the noise cancelling is still flagship grade.'
  },
  {
    product: 'Apple AirPods Pro 3',
    store: 'Amazon', category: 'Audio', sale: 149, usual: 249,
    url: 'https://www.amazon.com/s?k=AirPods+Pro+3',
    checked: '28 Nov 2026', source: '9to5Toys deal report, 23 Nov 2026',
    verdict: 'True low',
    evidence: 'Reported as Amazon\u2019s lowest price ever for this model. Target matches at $149.99; Walmart was $179 earlier in the sale.'
  },
  {
    product: 'Beats Studio Pro Headphones',
    store: 'Walmart', category: 'Audio', sale: 99, usual: 299,
    url: 'https://www.walmart.com/search?q=Beats+Studio+Pro',
    checked: '28 Nov 2026', source: 'Benzinga Black Friday roundup, 27 Nov 2026',
    verdict: 'True low',
    evidence: 'Walmart is $50 under Amazon\u2019s $149 for the same headphones. That cross-store gap is what makes this one real.'
  },
  {
    product: 'Beats Studio Pro Headphones',
    store: 'Amazon', category: 'Audio', sale: 149, usual: 299.99,
    url: 'https://www.amazon.com/s?k=Beats+Studio+Pro',
    checked: '28 Nov 2026', source: 'Popular Science Amazon deal list, updated 24 Nov 2026',
    verdict: 'Routine',
    evidence: 'Half price on paper, but Walmart sells the same model for $99 this weekend. Compare before you buy here.'
  },
  {
    product: 'Beats Solo 4 Headphones',
    store: 'Target', category: 'Audio', sale: 79.99, usual: 199.99,
    url: 'https://www.target.com/s?searchTerm=Beats+Solo+4',
    checked: '28 Nov 2026', source: 'Benzinga Black Friday roundup, 27 Nov 2026',
    verdict: 'Strong',
    evidence: '60% off and $20 under Amazon\u2019s $99.95 for the same model.'
  },
  {
    product: 'Bose QuietComfort Headphones',
    store: 'Target', category: 'Audio', sale: 169.99, usual: 359.99,
    url: 'https://www.target.com/s?searchTerm=Bose+QuietComfort+Headphones',
    checked: '28 Nov 2026', source: 'Benzinga Black Friday roundup, 27 Nov 2026',
    verdict: 'Strong',
    evidence: 'Amazon matches at $169. Bose\u2019s own store lists a newer generation at $199, so check which generation you are buying.',
    condition: 'Check the generation on the product page'
  },
  {
    product: 'Shark PowerDetect Speed Cordless Stick Vacuum (IA1121)',
    store: 'Best Buy', category: 'Home', sale: 199.99, usual: 499.99,
    url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Shark+PowerDetect+Speed+IA1121',
    checked: '28 Nov 2026', source: 'Best Buy Black Friday release, re-checked 27 Nov 2026',
    verdict: 'Strong',
    evidence: '$300 off in Best Buy\u2019s own release. Cordless vacuums rarely hold list price, but $200 is low for this line.'
  },
  {
    product: 'Dyson V9 Motorbar Cordless Vacuum',
    store: 'Amazon', category: 'Home', sale: 269.95, usual: 599.99,
    url: 'https://www.amazon.com/s?k=Dyson+V9+Motorbar',
    checked: '28 Nov 2026', source: 'Popular Science Amazon deal list, updated 24 Nov 2026',
    verdict: 'Inflated list',
    evidence: '55% off a $599.99 list price Dyson models seldom actually charge. Walmart lists the same $270, so doubt the percentage, not the price.'
  },
  {
    product: 'Ninja Air Fryer XL 5.5-Quart',
    store: 'Amazon', category: 'Kitchen', sale: 89.99, usual: 179.99,
    url: 'https://www.amazon.com/s?k=Ninja+Air+Fryer+XL+5.5+quart',
    checked: '28 Nov 2026', source: 'Popular Science Amazon deal list, updated 24 Nov 2026',
    verdict: 'Strong',
    evidence: 'Half its list price for the 5.5-quart model, a straightforward doorbuster with no conditions attached.'
  },
  {
    product: 'Breville Barista Express Espresso Machine',
    store: 'Amazon', category: 'Kitchen', sale: 494.95, usual: 699.95,
    url: 'https://www.amazon.com/s?k=Breville+Barista+Express',
    checked: '28 Nov 2026', source: 'Popular Science Amazon deal list, updated 24 Nov 2026',
    verdict: 'Routine',
    evidence: '$205 off, but Breville runs sales like this several times a year. Buy it because you want one, not because the clock is ticking.'
  },
  {
    product: 'Samsung Galaxy S26 FE',
    store: 'Best Buy', category: 'Phones', sale: 499.99, usual: 699.99,
    url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+Galaxy+S26+FE',
    checked: '28 Nov 2026', source: 'Benzinga Black Friday roundup, 27 Nov 2026',
    verdict: 'Strong',
    evidence: '$200 off during Best Buy\u2019s Black Friday sale, a real cut on a current phone rather than a clearance model.'
  },
  {
    product: 'Apple Watch Series 12 (GPS, 42mm)',
    store: 'Amazon', category: 'Wearables', sale: 299, usual: 399,
    url: 'https://www.amazon.com/s?k=Apple+Watch+Series+12+42mm',
    checked: '28 Nov 2026', source: '9to5Toys deal report, 23 Nov 2026',
    verdict: 'Routine',
    evidence: '$100 off is the standard holiday cut for a new Apple Watch. A good price, just not a rare one.'
  },
  {
    product: 'Nintendo Switch 2 + Mario Kart World Bundle',
    store: 'Amazon', category: 'Gaming', sale: 499.99, usual: 549.99,
    url: 'https://www.amazon.com/s?k=Nintendo+Switch+2+Mario+Kart+World+bundle',
    checked: '28 Nov 2026', source: 'Nintendo offer via Bee Bulletin, checked 23 Nov 2026',
    verdict: 'Routine',
    evidence: 'Only the bundle is discounted; the console alone has no price cut. The saving is on the game, not the hardware.',
    condition: 'Bundle only, through 5 Dec 2026'
  },
  {
    product: 'Kindle Paperwhite (16GB)',
    store: 'Amazon', category: 'E-readers', sale: 129.99, usual: 199.99,
    url: 'https://www.amazon.com/s?k=Kindle+Paperwhite+16GB',
    checked: '28 Nov 2026', source: 'Popular Science Amazon deal list, updated 24 Nov 2026',
    verdict: 'Routine',
    evidence: 'Target lists the same $129.99. Kindle prices drop like this in every big sale, so there is no rush premium here.'
  },
  {
    product: 'Amazon Fire TV Stick 4K Plus',
    store: 'Amazon', category: 'Streaming', sale: 29.99, usual: 69.99,
    url: 'https://www.amazon.com/s?k=Fire+TV+Stick+4K+Plus',
    checked: '28 Nov 2026', source: 'Popular Science Amazon deal list, updated 24 Nov 2026',
    verdict: 'Routine',
    evidence: 'A solid streamer price, though the standard 4K stick was tracked at $19.99 earlier in this same sale.'
  },
  {
    product: 'Gigabyte Z890 Aorus Master Motherboard',
    store: 'Newegg', category: 'Components', sale: 289.99, usual: 499.99,
    url: 'https://www.newegg.com/p/pl?d=Gigabyte+Z890+Aorus+Master',
    checked: '28 Nov 2026', source: 'Benzinga Black Friday roundup, 27 Nov 2026',
    verdict: 'Strong',
    evidence: '42% off a flagship Intel board. Component prices move fast, so the check time on this card matters.'
  },
  {
    product: 'Samsung 9100 Pro 2TB SSD',
    store: 'Amazon', category: 'Components', sale: 349.99, usual: 679.97,
    url: 'https://www.amazon.com/s?k=Samsung+9100+Pro+2TB',
    checked: '28 Nov 2026', source: 'Benzinga Black Friday roundup, 27 Nov 2026',
    verdict: 'Strong',
    evidence: 'About half the listed price for a 2TB flagship drive, the deepest component cut in this list.'
  },
  {
    product: 'LEGO Star Wars Battle Droid with STAP',
    store: 'Amazon', category: 'Toys', sale: 83.99, usual: 139.99,
    url: 'https://www.amazon.com/s?k=LEGO+Star+Wars+Battle+Droid+STAP',
    checked: '28 Nov 2026', source: 'Popular Science Amazon deal list, updated 24 Nov 2026',
    verdict: 'Strong',
    evidence: '40% off a Star Wars set. LEGO discounts this deep are uncommon outside Black Friday week.'
  },
  {
    product: 'ASUS ROG 32-inch 4K QD-OLED Gaming Monitor',
    store: 'Amazon', category: 'Monitors', sale: 899, usual: 1299.99,
    url: 'https://www.amazon.com/s?k=ASUS+ROG+32+4K+QD-OLED+monitor',
    checked: '28 Nov 2026', source: 'Popular Science Amazon deal list, updated 24 Nov 2026',
    verdict: 'Strong',
    evidence: '$400 off a 32-inch 4K OLED. Still a premium panel at a premium price, but the cut itself is real.'
  },
  {
    product: 'Apple iPad mini (A20 Pro, 128GB)',
    store: 'Amazon', category: 'Tablets', sale: 599, usual: 699,
    url: 'https://www.amazon.com/s?k=iPad+mini+A20+Pro+128GB',
    checked: '28 Nov 2026', source: '9to5Toys deal report, 23 Nov 2026',
    verdict: 'Routine',
    evidence: '$100 off the base model. Apple\u2019s own event gives a gift card instead of a cut, which this beats for most buyers.'
  }
];
