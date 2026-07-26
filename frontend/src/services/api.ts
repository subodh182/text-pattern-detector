import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

export interface AnalysisResults {
  statistics: {
    characters: number;
    words: number;
    lines: number;
    readingTime: string;
  };
  emails: string[];
  phones: string[];
  urls: string[];
  creditCards: string[];
  ipAddresses: string[];
  dates: string[];
  hashtags: string[];
  gstNumbers: string[];
  panNumbers: string[];
  aadhaarNumbers: string[];
  ipv6Addresses: string[];
  pinCodes: string[];
  passportNumbers: string[];
  vehicleNumbers: string[];
  macAddresses: string[];
  hexColors: string[];
  times: string[];
  htmlTags: string[];
  markdownLinks: string[];
  filePaths: string[];
  programmingKeywords: string[];
  [key: string]: any;
}

export const analyzeText = async (text: string): Promise<AnalysisResults> => {
  const response = await api.post('/analyzer/analyze', { text });
  return response.data;
};

export default api;
