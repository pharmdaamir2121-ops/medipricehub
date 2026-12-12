// Search suggestions link only to guides that exist on MediPriceHub.
const guides = [
  { name: "Paracetamol price in Pakistan", category: "Medicine prices", slug: "paracetamol-price-guide" },
  { name: "How DRAP sets medicine prices", category: "Medicine prices", slug: "how-drap-sets-medicine-prices-pakistan" },
  { name: "How to check a medicine price", category: "Price checking", slug: "how-to-check-medicine-price-in-pakistan" },
  { name: "Brand vs generic medicines", category: "Comparing medicines", slug: "brand-vs-generic-medicines-pakistan" },
  { name: "Medicine pack sizes explained", category: "Price comparisons", slug: "medicine-pack-sizes-explained-pakistan" },
  { name: "Compare syrup and tablet prices", category: "Price comparisons", slug: "compare-syrup-and-tablet-prices-pakistan" },
  { name: "Medicine price terms explained", category: "Glossary", slug: "medicine-price-terms-explained-pakistan" },
  { name: "Medicine price search", category: "DRAP price data", slug: "medicine-price-search" }
];
const input = document.querySelector("#siteSearch");
const results = document.querySelector("#searchResults");
if (input && results) {
  input.addEventListener("input", () => {
    const term = input.value.toLowerCase().trim();
    if (!term) { results.innerHTML = ""; return; }
    const matches = guides.filter(g => (g.name + " " + g.category).toLowerCase().includes(term));
    results.innerHTML = matches.length
      ? matches.map(g => '<a class="card" href="/' + g.slug + '.html"><span class="tag">' + g.category + '</span><h3>' + g.name + '</h3></a>').join("")
      : '<div class="notice">No matching guide found. Try a different search or use the <a href="/medicine-price-search.html">DRAP medicine price search</a>.</div>';
  });
}
