import { PDFDocument } from 'pdf-lib';
import type { PDFPageSelection, PDFPageOrder } from '@/types/pdf';

/**
 * Load a PDF file into a PDFDocument instance
 */
export async function loadPdf(file: File): Promise<PDFDocument> {
  const buffer = await file.arrayBuffer();
  return PDFDocument.load(buffer);
}

/**
 * Extract pages from a PDF
 */
export async function extractPages(
  pdfDoc: PDFDocument,
  selection: PDFPageSelection = 'all'
): Promise<PDFDocument> {
  const newPdf = await PDFDocument.create();
  const pageIndices = selection === 'all' 
    ? pdfDoc.getPageIndices() 
    : selection;

  for (const index of pageIndices) {
    const [page] = await newPdf.copyPages(pdfDoc, [index]);
    newPdf.addPage(page);
  }

  return newPdf;
}

/**
 * Delete specific pages
 */
export async function deletePages(
  pdfDoc: PDFDocument,
  pagesToDelete: number[]
): Promise<PDFDocument> {
  return extractPages(
    pdfDoc,
    pdfDoc.getPageIndices().filter(i => !pagesToDelete.includes(i))
  );
}

/**
 * Reorder pages
 */
export async function reorderPages(
  pdfDoc: PDFDocument,
  newOrder: PDFPageOrder
): Promise<PDFDocument> {
  return extractPages(pdfDoc, newOrder);
}

/**
 * Export to downloadable file
 */
export async function downloadPdf(
  pdfDoc: PDFDocument,
  filename = 'document.pdf'
): Promise<void> {
  const bytes = await pdfDoc.save();
  const blob = new Blob([bytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  
  URL.revokeObjectURL(url);
}

export { PDFDocument };
