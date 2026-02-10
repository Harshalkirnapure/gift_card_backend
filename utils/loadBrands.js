const XLSX = require("xlsx");

function loadBrands() {
  // Read the Excel file
  const workbook = XLSX.readFile("./data/brands.xlsx");
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];

  // Convert to JSON
  const rows = XLSX.utils.sheet_to_json(sheet);

  // Each row has { name, offline_redeemurl }
  return rows.map((row, idx) => ({
    name: row.name,
    productId: idx.toString(),
    offline_redeemurl: row.offline_redeemurl
  }));
}

module.exports = { loadBrands };
