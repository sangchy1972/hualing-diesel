// Script to extract images from xlsx and map them to product rows
const fs = require('fs');
const path = require('path');

// Parse the relationships file to build rId -> image file mapping
const relsXml = fs.readFileSync('/Users/liwencao/website/xlsx_extract/xl/drawings/_rels/drawing1.xml.rels', 'utf8');
const rIdToImage = {};
const relMatch = relsXml.matchAll(/Id="(rId\d+)"[^>]*Target="\.\.\/media\/(image\d+\.\w+)"/g);
for (const m of relMatch) {
  rIdToImage[m[1]] = m[2];
}

// Parse the drawing XML to build row -> image mapping
const drawingXml = fs.readFileSync('/Users/liwencao/website/xlsx_extract/xl/drawings/drawing1.xml', 'utf8');

// Extract all twoCellAnchor and oneCellAnchor blocks
const anchorPattern = /<xdr:(twoCellAnchor|oneCellAnchor)[^>]*>([\s\S]*?)<\/xdr:(twoCellAnchor|oneCellAnchor)>/g;
const rowImageMap = {};

let match;
while ((match = anchorPattern.exec(drawingXml)) !== null) {
  const block = match[2];
  
  // Extract the row (from row is the primary position)
  const fromRowMatch = block.match(/<xdr:from>\s*<xdr:col>(\d+)<\/xdr:col>[\s\S]*?<xdr:row>(\d+)<\/xdr:row>/);
  const col = fromRowMatch ? parseInt(fromRowMatch[1]) : -1;
  const row = fromRowMatch ? parseInt(fromRowMatch[2]) : -1;
  
  // Extract the r:embed value
  const embedMatch = block.match(/r:embed="(rId\d+)"/);
  const rId = embedMatch ? embedMatch[1] : null;
  
  if (row >= 0 && rId && rIdToImage[rId]) {
    // Row 0 is header, data rows start at 1
    // Multiple images per row possible (col 3 = first image col, col 4 = second image col)
    const key = `${row}_${col}`;
    if (!rowImageMap[row]) {
      rowImageMap[row] = [];
    }
    rowImageMap[row].push({ col, image: rIdToImage[rId] });
  }
}

// Sort images by column for each row
for (const row in rowImageMap) {
  rowImageMap[row].sort((a, b) => a.col - b.col);
}

// Read the Excel data rows to map
const XLSX = require('xlsx');
const wb = XLSX.readFile('/Users/liwencao/website/江西九江华铃产品图鉴.xlsx');
const ws = wb.Sheets['Sheet1'];
const data = XLSX.utils.sheet_to_json(ws, { header: 1 });

// Build product-to-image mapping (data rows start at row 1 = index 1, Excel row 1 = data row 0)
const productImages = {};
for (const [excelRow, images] of Object.entries(rowImageMap)) {
  const dataRowIndex = parseInt(excelRow); // Excel row is 0-indexed here (row 0 = header)
  if (dataRowIndex > 0 && dataRowIndex < data.length) {
    const rowData = data[dataRowIndex];
    if (rowData && rowData[0]) {
      const oem = String(rowData[0]).trim();
      productImages[dataRowIndex] = {
        oem,
        images: images.map(img => img.image),
      };
    }
  }
}

// Now we need to map Excel rows to our product IDs
// From our products.ts, the mapping is sequential starting from id "1"
// Let's output the mapping
console.log('Row to Image mapping:');
const srcDir = '/Users/liwencao/website/hualing-website/public/images/products';
const extractDir = '/Users/liwencao/website/xlsx_extract/xl/media';

// Map: Excel data row -> product id
// Row 1 (Excel) -> id "1", Row 2 -> id "2", etc.
// But we filtered out some "无OEM" rows... let me check the actual product list
// Actually, let me just map by the order in our products data

// First, let's list which Excel rows have data
const dataRows = [];
for (let i = 1; i < data.length; i++) {
  if (data[i] && data[i][0] && String(data[i][0]).trim()) {
    dataRows.push({ excelRow: i, oem: String(data[i][0]).trim() });
  }
}

// Copy images and build the image mapping for products.ts
let imageMappingCode = '';
let id = 1;
for (const dr of dataRows) {
  const images = rowImageMap[dr.excelRow];
  if (images && images.length > 0) {
    const imageFiles = images.map(img => {
      const ext = path.extname(img.image);
      const newName = `product-${id}-img${images.indexOf(img) + 1}${ext}`;
      const srcPath = path.join(extractDir, img.image);
      const destPath = path.join(srcDir, newName);
      
      if (fs.existsSync(srcPath)) {
        fs.copyFileSync(srcPath, destPath);
        console.log(`Copied: ${img.image} -> ${newName} (product id: ${id}, row: ${dr.excelRow})`);
      }
      return `/images/products/${newName}`;
    });
    imageMappingCode += `  "${id}": ${JSON.stringify(imageFiles)},\n`;
  }
  id++;
}

// Write the mapping to a file for us to use
fs.writeFileSync(
  '/Users/liwencao/website/hualing-website/src/data/image-map.json',
  JSON.stringify(Object.fromEntries(
    imageMappingCode.trim().split('\n').filter(Boolean).map(line => {
      const match = line.match(/"(\d+)": (\[.*\])/);
      return match ? [match[1], JSON.parse(match[2])] : null;
    }).filter(Boolean)
  ), null, 2)
);

console.log('\nDone! Image map saved to src/data/image-map.json');
console.log(`Total products with images: ${Object.keys(rowImageMap).length}`);
