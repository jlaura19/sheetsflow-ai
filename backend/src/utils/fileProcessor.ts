import * as fs from 'fs';
import * as path from 'path';
import logger from './logger';

export const extractTextFromPDF = async (filePath: string): Promise<string> => {
  try {
    logger.info(`Extracting text from PDF: ${filePath}`);
    // Dynamic import for optional PDF processing
    const pdfParse = (await import('pdf-parse')).default;
    const fileBuffer = fs.readFileSync(filePath);
    const data = await pdfParse(fileBuffer);
    logger.info(`Successfully extracted text from PDF (${data.numpages} pages)`);
    return data.text;
  } catch (error) {
    logger.error({ error }, 'Failed to extract text from PDF');
    throw error;
  }
};

export const extractTextFromImage = async (filePath: string): Promise<string> => {
  try {
    logger.info(`Extracting text from image using OCR: ${filePath}`);
    // Dynamic import for optional OCR processing
    const Tesseract = (await import('tesseract.js')).default;
    const result = await Tesseract.recognize(filePath, 'eng');
    const text = result.data.text;
    logger.info('Successfully extracted text from image');
    return text;
  } catch (error) {
    logger.error({ error }, 'Failed to extract text from image');
    throw error;
  }
};

export const extractTextFromFile = async (filePath: string): Promise<string> => {
  const ext = path.extname(filePath).toLowerCase();
  
  if (ext === '.pdf') {
    return extractTextFromPDF(filePath);
  } else if (['.png', '.jpg', '.jpeg', '.gif', '.bmp'].includes(ext)) {
    return extractTextFromImage(filePath);
  } else if (ext === '.txt') {
    return fs.readFileSync(filePath, 'utf-8');
  } else {
    throw new Error(`Unsupported file type: ${ext}`);
  }
};
