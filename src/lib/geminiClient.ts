export interface ProcessedData {
  columns: string[];
  rows: string[][];
  suggestedTabs: string[];
}

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Fallback data for when backend is not available (for testing)
const generateMockData = (input: string): ProcessedData => {
  return {
    columns: ['Item', 'Amount', 'Category'],
    rows: [
      ['Groceries', '$40.00', 'Food'],
      ['Gas', '$20.00', 'Transport'],
      ['Input: ' + input.substring(0, 20), 'N/A', 'Other'],
    ],
    suggestedTabs: ['Expenses', 'Summary'],
  };
};

export const analyzeDataWithGemini = async (text: string): Promise<ProcessedData> => {
  try {
    const response = await fetch(`${API_BASE_URL}/analyze/process`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('API Error Response:', errorText);
      throw new Error(`API error: ${response.statusText}`);
    }

    return await response.json() as ProcessedData;
  } catch (error) {
    console.error("Error analyzing with backend API:", error);
    console.warn("Backend unavailable, using mock data for demonstration");
    return generateMockData(text);
  }
};

export const sendChatMessage = async (message: string, gridData?: ProcessedData): Promise<string> => {
  try {
    const response = await fetch(`${API_BASE_URL}/analyze/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message, gridData }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }

    const json = await response.json();
    return json.reply;
  } catch (error) {
    console.error("Error with chat:", error);
    return "I'm having trouble connecting to the backend. Please ensure it's running on port 5000.";
  }
};

export const analyzeFileWithGemini = async (file: File): Promise<ProcessedData> => {
  try {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_BASE_URL}/analyze/process-file`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('API Error Response:', errorText);
      throw new Error(`API error: ${response.statusText}`);
    }

    return await response.json() as ProcessedData;
  } catch (error) {
    console.error("Error analyzing file with backend API:", error);
    // Fallback to mock data for development
    console.warn("Backend unavailable, using mock data for demonstration - File: " + file.name);
    return generateMockData(file.name);
  }
};
