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
  passports?: string[];
  passportNumbers?: string[];
  vehicleNumbers: string[];
  macAddresses: string[];
  hexColors: string[];
  times: string[];
  htmlTags: string[];
  mdLinks?: string[];
  markdownLinks?: string[];
  filePaths: string[];
  programmingKeywords: string[];
  upiIds?: string[];
  [key: string]: any;
}

export interface UploadedFileMeta {
  name: string;
  size: number;
  type: string;
  extension: string;
  extractedText: string;
}

export const analyzeText = async (text: string): Promise<AnalysisResults> => {
  const response = await api.post('/analyzer/analyze', { text });
  return response.data;
};

export default api;
