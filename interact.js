const fs = require('fs');
const csv = require('csv-parser');
const createCsvWriter = require('csv-writer').createObjectCsvWriter;


const inputCsv = 'products_export_1.csv'; 
const outputCsv = 'products_updated.csv';
const targetCollection = 'Home &gt; Blauwlichtbrillen voor Overdag'; 

let products = {};


fs.createReadStream(inputCsv)
  .pipe(csv())
  .on('data', (row) => {
    const handle = row.Handle;
    const collection = row['Type']; 

    if (collection === targetCollection) {
      if (!products[handle]) products[handle] = [];
      products[handle].push(row);
    }
  })
  .on('end', () => {

    let updatedRows = [];
console.log(Object.keys(products).length);
excluded_handles = ['amarapure™-blauwlichtbril-galactic-daygold-red', 'amarapure™-blauwlichtbril-atlantis-daygold-blue', 'amarapure™-blauwlichtbril-atlantis-midnight-blue','amarapure™-blauwlichtbril-galactic-midnight-red'];
    for (const handle in products) {
      const productImages = products[handle];
if (!excluded_handles.includes(handle)) {
console.log(`Processing product: ${handle} with ${productImages.length} images`);
}

    }

  });
