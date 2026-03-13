# SheetsFlow AI - Backend API

## Overview

The backend server handles all sensitive API operations and file processing for the SheetsFlow AI application. It provides secure endpoints for data analysis using the Gemini API, file upload processing with OCR/PDF extraction, rate limiting, and comprehensive logging.

## Setup

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```env
GEMINI_API_KEY=your_api_key_here
PORT=5000
NODE_ENV=development
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
FRONTEND_URL=http://localhost:5173
```

## Running the Server

### Development Mode
```bash
npm run dev
```
The server will start on `http://localhost:5000` with hot reload support.

### Production Build
```bash
npm run build
npm start
```

### Build Only
```bash
npm run build:watch
```

## API Endpoints

### Health Check
```
GET /health
```
Returns server status and timestamp.

### Process Text
```
POST /api/analyze/process
Content-Type: application/json

{
  "text": "unstructured data here"
}
```

**Response:**
```json
{
  "columns": ["Col1", "Col2", "Col3"],
  "rows": [
    ["value1", "value2", "value3"],
    ["value4", "value5", "value6"]
  ],
  "suggestedTabs": ["TabName1", "TabName2"]
}
```

### Process File
```
POST /api/analyze/process-file
Content-Type: multipart/form-data

{
  "file": <file_buffer>
}
```

**Supported file types:**
- PDF (`.pdf`)
- Images (`.png`, `.jpg`, `.jpeg`, `.gif`, `.bmp`)
- Text (`.txt`)

**Response:** Same as text processing endpoint

## Features

### Security
- API key stored securely on backend (not exposed in frontend)
- CORS configured for frontend origin only
- Environment variable management with dotenv

### Rate Limiting
- Configurable rate limiting (default: 100 requests per 15 minutes)
- Per-IP tracking
- Graceful 429 responses with retry information

### File Processing
- **PDF Extraction**: Extracts text content from PDF documents
- **OCR**: Uses Tesseract.js for optical character recognition on images
- **Text Files**: Direct text extraction
- **File Size Limit**: 50MB maximum
- **Auto-cleanup**: Uploaded files are automatically deleted after processing

### Logging
- Structured logging with Pino
- Request/response logging with pino-http
- Error tracking with full stack traces (in development)
- Log levels: debug, info, warn, error

### Error Handling
- Centralized error handler with meaningful error messages
- HTTP status codes
- Detailed error logs for debugging
- User-friendly error responses

## Architecture

```
backend/
├── src/
│   ├── server.ts           # Main Express app setup
│   ├── routes/
│   │   └── analyze.ts      # Analysis endpoints
│   ├── middleware/
│   │   ├── rateLimiter.ts  # Rate limiting middleware
│   │   └── errorHandler.ts # Global error handling
│   └── utils/
│       ├── logger.ts       # Pino logger configuration
│       ├── geminiClient.ts # Gemini API integration
│       └── fileProcessor.ts # File extraction logic
├── package.json
├── tsconfig.json
├── .env                    # Environment configuration
└── .env.example           # Example configuration
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `GEMINI_API_KEY` | Google Gemini API key | Required |
| `PORT` | Server port | 5000 |
| `NODE_ENV` | Environment (development/production) | development |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window in milliseconds | 900000 (15 min) |
| `RATE_LIMIT_MAX_REQUESTS` | Max requests per window | 100 |
| `FRONTEND_URL` | Frontend URL for CORS | http://localhost:5173 |

## Frontend Integration

The frontend communicates with the backend via `http://localhost:5000/api`:

1. Text processing: `POST /api/analyze/process`
2. File processing: `POST /api/analyze/process-file`

Update `VITE_API_URL` in the frontend `.env.local` if using a different backend URL.

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5000
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -i :5000
kill -9 <PID>
```

### PDF Extraction Issues
- Ensure file is valid PDF format
- Check file size (max 50MB)
- Check server logs for detailed errors

### OCR Errors
- Image must be clear and readable
- Supported formats: PNG, JPG, JPEG, GIF, BMP
- May require additional dependencies on Linux

### API Key Errors
- Verify `GEMINI_API_KEY` is set in `.env`
- Check API key validity
- Ensure rate limits haven't been exceeded

## Development Tips

1. **Enable Debug Logging:**
   ```bash
   LOG_LEVEL=debug npm run dev
   ```

2. **Test Endpoints:**
   ```bash
   # Test text processing
   curl -X POST http://localhost:5000/api/analyze/process \
     -H "Content-Type: application/json" \
     -d '{"text": "John spent $40 on food"}'

   # Test file upload
   curl -X POST http://localhost:5000/api/analyze/process-file \
     -F "file=@path/to/file.pdf"
   ```

3. **Monitor Rate Limits:**
   Check the X-RateLimit headers in responses

## Production Deployment

1. Build the application:
   ```bash
   npm run build
   ```

2. Set production environment variables:
   ```env
   NODE_ENV=production
   RATE_LIMIT_MAX_REQUESTS=50
   FRONTEND_URL=https://yourdomain.com
   ```

3. Run the server:
   ```bash
   npm start
   ```

4. Consider using a process manager like PM2:
   ```bash
   pm2 start dist/server.js --name "sheetsflow-api"
   ```

## License

MIT
