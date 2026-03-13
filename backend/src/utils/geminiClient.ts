import logger from './logger';

export interface ProcessedData {
  columns: string[];
  rows: string[][];
  suggestedTabs: string[];
}

export const analyzeWithGemini = async (text: string): Promise<ProcessedData> => {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    logger.error('GEMINI_API_KEY environment variable is not set');
    throw new Error('API key not configured on server');
  }

  const prompt = `
    You are an AI spreadsheet assistant for SheetsFlow AI. Extract tabular structured data from the following text.
    If the text is messy, unstructured (like from a PDF, invoice, or receipt), or missing explicit headers, intelligently infer the correct columns (e.g., Date, Description, Category, Amount) and map the data cleanly. Ignore irrelevant noise.
    
    Return ONLY a valid JSON object with EXACTLY this structure, with no markdown formatting or backticks:
    {
      "columns": ["Col1", "Col2"],
      "rows": [["Row1Val1", "Row1Val2"], ["Row2Val1", "Row2Val2"]],
      "suggestedTabs": ["TabName1"]
    }
    
    Data to process:
    ${text}
  `;

  try {
    logger.info('Sending request to Gemini API');
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: prompt }]
          }],
          generationConfig: {
            temperature: 0.1,
            responseMimeType: "application/json"
          }
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      logger.error(
        { status: response.status, statusText: response.statusText, error: errorText },
        'Gemini API request failed'
      );
      throw new Error(`Gemini API error: ${response.statusText} - ${errorText}`);
    }

    const result = (await response.json()) as { candidates: Array<{ content: { parts: Array<{ text: string }> } }> };
    const content = result.candidates[0].content.parts[0].text;
    
    // Clean potential markdown blocks
    const cleanContent = content.replace(/```json/g, '').replace(/```/g, '').trim();
    const parsedData = JSON.parse(cleanContent) as ProcessedData;
    
    logger.info('Successfully processed data with Gemini API');
    return parsedData;
  } catch (error) {
    logger.error({ error }, 'Error analyzing with Gemini');
    throw error;
  }
};
