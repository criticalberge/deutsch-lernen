import Papa from 'papaparse';

export interface WordEntry {
  German: string;          // Primary German text asset
  Artikel: string;         // der, die, das noun prefix assignment indicators
  'English Meaning': string; // Hidden definition string triggered on hover matrix
  'Word Type': string;     // Grammatical classification mapping (Noun, Verb, etc.)
  Prefix: string;          // Separable verb prefixes (e.g., "ein", "aus")
  'Difficulty (1-5)': string; // Metric complexity assessment range
}

// Fixed link pointing strictly to your published CSV variant structure string
const PUBLISHED_SHEET_CSV_URL = 
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vRVHYZlaclhtqrGWgre3eYGpg5p7kZcs4WEkopwUrSh4HWlr5lpVTuvoL4yi0V6YxM0GLebKDqGF9x1/pub?output=csv';

/**
 * Server-side function named exactly to match page module target expectations
 */
export async function fetchSheetVocabulary(): Promise<WordEntry[]> {
  try {
    const response = await fetch(PUBLISHED_SHEET_CSV_URL, {
      next: { revalidate: 60 }, // Dynamic caching edge layer refreshes records every 60 seconds
    });

    if (!response.ok) {
      throw new Error(`Failed to request published spreadsheet buffer stream: ${response.statusText}`);
    }

    const csvText = await response.text();

    return new Promise((resolve, reject) => {
      Papa.parse<WordEntry>(csvText, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          // Normalize row entries safely to guard against missing fields or structural anomalies
          const validRows = results.data.filter(row => row.German && row.German.trim() !== '');
          resolve(validRows);
        },
        // FIX: Explicitly typed the error parameter to Papa.ParseError
        error: (error: Papa.ParseError) => {
          reject(error);
        }
      });
    });
  } catch (err) {
    // Standardizing the unknown catch parameter for safe logging
    const errorMessage = err instanceof Error ? err.message : String(err);
    console.error('Error handling streaming PapaParse dataset transformation logic:', errorMessage);
    return [];
  }
}