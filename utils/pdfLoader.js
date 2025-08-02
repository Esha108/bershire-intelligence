// utils/pdfLoader.js
import fs from 'fs';
import pdfParse from 'pdf-parse';

export default async function parsePDF(pathToPDF) {
  const buffer = fs.readFileSync(pathToPDF); // Reads the PDF file as binary
  const data = await pdfParse(buffer);       // Parses it
  return data.text;                          // Returns only the text content
}
