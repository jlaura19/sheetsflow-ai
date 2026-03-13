# SheetsFlow AI - Complete Setup Guide

## Project Structure

```
sheetsflow-ai/
├── backend/              # Express.js API server
│   ├── src/
│   ├── package.json
│   └── .env
├── src/                  # React/TypeScript frontend
│   ├── components/
│   ├── pages/
│   ├── lib/
│   └── main.tsx
├── package.json
├── .env.local           # Frontend env (local development)
└── vite.config.ts
```

## Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Google Gemini API Key

### Step 1: Install Frontend Dependencies

```bash
npm install
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
cd ..
```

### Step 3: Configure Environment Variables

Frontend (`.env.local`):
```env
VITE_API_URL=http://localhost:5000/api
```

Backend (`backend/.env`):
```env
GEMINI_API_KEY=AIzaSyCRgDZRPKEHxTuQdBtOz_2QhK44GOp0-Aw
PORT=5000
NODE_ENV=development
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
FRONTEND_URL=http://localhost:5173
```

### Step 4: Run Both Servers

**Terminal 1 - Frontend:**
```bash
npm run dev
```
Starts on `http://localhost:5173`

**Terminal 2 - Backend:**
```bash
cd backend
npm run dev
```
Starts on `http://localhost:5000`

## Available Scripts

### Frontend
- `npm run dev` - Start dev server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

### Backend
- `npm run dev` - Start dev server with hot reload
- `npm run build` - Compile TypeScript
- `npm run build:watch` - Watch TypeScript compilation
- `npm start` - Start production server

## How It Works

### Architecture Flow

```
Frontend (React) 
    ↓
MagicModal Component
    ↓
analyzeDataWithGemini() / analyzeFileWithGemini()
    ↓
Backend API Server
    ↓
Middleware: Rate Limiting, CORS, Error Handling
    ↓
Routes:
  - POST /api/analyze/process (text)
  - POST /api/analyze/process-file (file)
    ↓
File Processing (OCR/PDF extraction)
    ↓
Gemini API Call
    ↓
Response: { columns, rows, suggestedTabs }
    ↓
Frontend creates new workspace
```

### Security Benefits

1. **API Key Protection**: Gemini API key is never exposed to frontend
2. **Rate Limiting**: Server-side rate limiting prevents abuse
3. **CORS**: Only allows requests from your frontend
4. **File Validation**: Files are validated by type and size
5. **Auto-Cleanup**: Uploaded files are automatically deleted
6. **Error Handling**: Sensitive error details only shown in development

## Features Implemented

✅ **Backend API Server**
- Express.js with TypeScript
- Secure API key handling
- Rate limiting middleware
- Comprehensive error handling
- Structured logging (Pino)

✅ **File Processing**
- PDF text extraction
- OCR for images (Tesseract.js)
- Text file reading
- 50MB file size limit
- Auto-cleanup

✅ **API Endpoints**
- Health check: `GET /health`
- Text analysis: `POST /api/analyze/process`
- File analysis: `POST /api/analyze/process-file`

✅ **Frontend Integration**
- Updated geminiClient.ts to use backend
- Updated MagicModal for file uploads
- Proper error handling and loading states
- Environment variable configuration

## Testing the System

### Test Text Analysis
```bash
curl -X POST http://localhost:5000/api/analyze/process \
  -H "Content-Type: application/json" \
  -d '{"text": "John bought groceries for $50 and gas for $20"}'
```

### Test File Upload
```bash
curl -X POST http://localhost:5000/api/analyze/process-file \
  -F "file=@path/to/receipt.pdf"
```

### Test Rate Limiting
```bash
# Make 101 requests quickly to trigger rate limit
for i in {1..101}; do
  curl -X GET http://localhost:5000/health
done
```

## Troubleshooting

### Backend not running
1. Check if port 5000 is in use
2. Verify Node.js is installed: `node --version`
3. Check for errors: `npm run dev` shows detailed logs

### Frontend can't reach backend
1. Verify `VITE_API_URL=http://localhost:5000/api` in `.env.local`
2. Check backend is running on port 5000
3. Check browser console for CORS errors

### File upload fails
1. Check file size (max 50MB)
2. Verify file format is supported
3. Check backend logs for detailed errors

### API Key errors
1. Verify `GEMINI_API_KEY` is set in `backend/.env`
2. Test API key with a direct curl request
3. Check API quota in Google Cloud Console

## Next Steps

1. **Production Deployment**
   - Deploy backend to a server (Heroku, Railway, AWS, etc.)
   - Deploy frontend to static hosting (Vercel, Netlify, etc.)
   - Update environment variables for production URLs

2. **Database Integration**
   - Add PostgreSQL/MongoDB for persistent storage
   - Store processed data and user workspaces
   - Implement user authentication

3. **Enhanced Features**
   - User accounts and authentication
   - Save/load workspaces
   - Real-time collaboration
   - More AI capabilities

4. **Monitoring & Analytics**
   - Set up error tracking (Sentry)
   - Monitor API performance
   - Track user analytics

## Resources

- [Backend README](./backend/README.md)
- [Gemini API Docs](https://ai.google.dev/docs)
- [Express.js Docs](https://expressjs.com/)
- [React Docs](https://react.dev/)
- [Vite Docs](https://vitejs.dev/)

## License

MIT
