// testPdfParse.js
import parsePDF from './utils/pdfLoader.js';

async function test() {
  const text = await parsePDF('./Users/eshadua/Desktop/bershire-intelligence/data/2010.pdf'); // 🧠 Use YOUR PDF file here
  console.log(text); // ✅ This will print the content
}

test();
