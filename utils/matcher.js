const stringSimilarity = require("string-similarity");

// Normalize names (remove mall/city words, punctuation, lowercase)
function normalize(str) {
  return str
    .toLowerCase()
    .replace(/mall|store|exclusive|world|bengaluru|bangalore/gi, "")
    .replace(/[^\w\s]/gi, "")
    .trim();
}

// Match store names against brand list
function matchBrands(directory, brandList) {
  const foundBrands = [];

  directory.forEach(store => {
    const normalizedStore = normalize(store);

    brandList.forEach((brand, idx) => {
      const normalizedBrand = normalize(brand.name);

      const similarity = stringSimilarity.compareTwoStrings(
        normalizedStore,
        normalizedBrand
      );

      if (similarity > 0.6) { // threshold
        if (!foundBrands.find(b => b.brandName === brand.name)) {
          foundBrands.push({
            brandName: brand.name,
            productId: idx.toString(),
            storeName: store
          });
        }
      }
    });
  });

  return foundBrands;
}

module.exports = { matchBrands };
