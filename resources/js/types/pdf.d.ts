declare module 'pdf-lib' {
    interface PDFDocument {
      getPageIndices(): number[];
    }
  }
  
  export type PDFPageSelection = number[] | 'all';
  export type PDFPageOrder = number[];