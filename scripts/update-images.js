// Script to update products.ts with actual image paths
const fs = require('fs');
const imagePath = '/Users/liwencao/website/hualing-website/src/data/products.ts';
const mapPath = '/Users/liwencao/website/hualing-website/src/data/image-map.json';

const imageMap = JSON.parse(fs.readFileSync(mapPath, 'utf8'));
let content = fs.readFileSync(imagePath, 'utf8');

// Replace each product's images array with the actual images from the map
for (const [productId, images] of Object.entries(imageMap)) {
  // Find the product with this id and replace its images
  // Pattern: { id: "1", ... images: ["/images/products/..."], ... }
  const idRegex = new RegExp(`(id: "${productId}",[\\s\\S]*?images: \\[)([^\\]]*?)(\\])`, 'g');
  content = content.replace(idRegex, `$1${images.map(img => `"${img}"`).join(', ')}$3`);
}

// Also handle products that have no images in the map (keep placeholder)
// Products without images: id 2, 39, etc.
// These already have placeholder paths, which is fine

fs.writeFileSync(imagePath, content);
console.log('Updated products.ts with actual image paths!');
console.log(`Products with images: ${Object.keys(imageMap).length}`);
