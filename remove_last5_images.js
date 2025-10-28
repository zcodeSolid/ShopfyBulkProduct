const fs = require('fs');
const csv = require('csv-parser');
const createCsvWriter = require('csv-writer').createObjectCsvWriter;

const inputCsv = 'products_export_1.csv';
const outputCsv = 'products_updated.csv';
const targetCollection = ['Home &gt; Blauwlichtbrillen voor Overdag'];

const excludedHandles = [
  'amarapure™-blauwlichtbril-galactic-daygold-red',
  'amarapure™-blauwlichtbril-atlantis-daygold-blue',
  'amarapure™-blauwlichtbril-atlantis-midnight-blue',
  'amarapure™-blauwlichtbril-galactic-midnight-red'
];

let products = {};


fs.createReadStream(inputCsv)
  .pipe(csv())
  .on('data', (row) => {
    const handle = row.Handle;
    if (!products[handle]) products[handle] = [];
    products[handle].push(row);
  })
  .on('end', () => {
    let updatedRows = [];

    for (const handle in products) {
     if (excludedHandles.includes(handle)) {
        continue;
      }   
      if (!targetCollection.includes(products[handle][0]['Type'])) {
        continue;
      }
      const allImages = products[handle];
      const sortedImages = allImages.sort((a, b) => Number(a['Image Position'] || 0) - Number(b['Image Position'] || 0));
      const first5 = sortedImages.slice(0, 4);
      updatedRows.push(...first5);
    }

    if (updatedRows.length === 0) {
      console.log('No products to update. Exiting.');
      return;
    }

    // Step 3: Write updated CSV
    const csvWriter = createCsvWriter({
      path: outputCsv,
      header: Object.keys(updatedRows[0]).map(col => ({ id: col, title: col }))
    });

    csvWriter.writeRecords(updatedRows)
      .then(() => console.log(`Updated CSV saved as ${outputCsv}. Each product now has max 5 images.`));
  });
