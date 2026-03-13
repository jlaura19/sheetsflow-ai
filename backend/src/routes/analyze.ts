import { Router, Request, Response, NextFunction } from 'express';
import multer from 'multer';
import * as fs from 'fs';
import * as path from 'path';
import { analyzeWithGemini } from '../utils/geminiClient';
import { extractTextFromFile } from '../utils/fileProcessor';
import logger from '../utils/logger';

const router = Router();

// Create upload directory if it doesn't exist
const uploadDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure multer
const storage = multer.diskStorage({
  destination: (_req: any, _file: any, cb: any) => {
    cb(null, uploadDir);
  },
  filename: (_req: any, file: any, cb: any) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB
  },
  fileFilter: (req: any, file: any, cb: any) => {
    const allowedMimes = [
      'application/pdf',
      'image/png',
      'image/jpeg',
      'image/gif',
      'image/bmp',
      'text/plain',
    ];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error(`File type ${file.mimetype} is not allowed`));
    }
  },
});

// Type for file upload request - custom interface to avoid strict Express types
interface ProcessRequest extends Request {
  file?: any;
  body: {
    text?: string;
  };
}

// Process text endpoint
router.post(
  '/process',
  async (req: ProcessRequest, res: Response, next: NextFunction) => {
    try {
      const { text } = req.body;

      if (!text || typeof text !== 'string' || text.trim().length === 0) {
        return res.status(400).json({
          error: 'Text input is required and must not be empty',
        });
      }

      logger.info(`Processing text input (length: ${text.length})`);
      const result = await analyzeWithGemini(text);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }
);

// Process file endpoint
router.post(
  '/process-file',
  upload.single('file'),
  async (req: ProcessRequest, res: Response, next: NextFunction) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          error: 'No file uploaded',
        });
      }

      logger.info(`Processing file: ${req.file.originalname}`);
      const extractedText = await extractTextFromFile(req.file.path);

      if (!extractedText || extractedText.trim().length === 0) {
        throw new Error('Failed to extract text from file');
      }

      const result = await analyzeWithGemini(extractedText);

      // Clean up uploaded file
      fs.unlink(req.file.path, (err) => {
        if (err) {
          logger.warn(`Failed to delete file: ${req.file?.path}`);
        }
      });

      res.json(result);
    } catch (error) {
      // Clean up on error
      if (req.file) {
        fs.unlink(req.file.path, (err) => {
          if (err) {
            logger.warn(`Failed to delete file: ${req.file?.path}`);
          }
        });
      }
      next(error);
    }
  }
);

// Conversational Chat endpoint
router.post(
  '/chat',
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { message, gridData } = req.body;
      if (!message || typeof message !== 'string') {
        return res.status(400).json({ error: 'Message is required' });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) throw new Error('API key not configured');

      const dataContext = gridData ? `\n\nHere is the current spreadsheet data for context (JSON):\n${JSON.stringify(gridData)}` : '';
      const prompt = `You are an expert data analyst AI assistant for SheetsFlow AI. Answer the user's question concisely. If they ask about the data, use the provided context to answer. If they ask to format or manipulate data, explain how they can do it in a spreadsheet. Do not output raw JSON arrays unless specifically asked. \n\nUser Question: ${message}${dataContext}`;

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.3 }
          }),
        }
      );

      if (!response.ok) throw new Error(`Gemini Chat error: ${response.statusText}`);
      const result = await response.json();
      const content = result.candidates[0].content.parts[0].text;
      
      res.json({ reply: content });
    } catch (error) {
      logger.error('Chat endpoint error', error);
      res.status(500).json({ reply: "I'm having trouble connecting to my analysis engine right now. Please make sure the backend server is running." });
    }
  }
);

export default router;
