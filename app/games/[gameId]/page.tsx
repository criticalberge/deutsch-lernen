import Papa from 'papaparse';

// Transforming the pubhtml link into a direct streamable CSV download endpoint
const GOOGLE_SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRVHYZlaclhtqrGWgre3eYGpg5p7kZcs4WEkopwUrSh4HWlr5lpVTuvoL4yi0V6YxM0GLebKDqGF9x1/pub?output=csv";

export interface SheetVocabulary {
  id: string;
  german_word: string;
  article: string | null;
  translation: string;
  word_type: string;
  prefix: string | null;
  difficulty: number | null;
  notes: string | null;
}

export async function fetchSheetVocabulary(): Promise<SheetVocabulary[]> {
  try {
    const response = await fetch(GOOGLE_SHEET_CSV_URL, {
      // Revalidate cache every 60 seconds so spreadsheet modifications go live quickly
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch data stream from target spreadsheet pipeline');
    }

    const csvText = await response.text();

    return new Promise((resolve, reject) => {
      Papa.parse(csvText, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          const parsedData = results.data.map((row: any, index: number) => {
            // Normalize case-sensitive key variations based on typical kapitel6 layouts
            const german = row['German'] || row['german_word'] || '';
            const article = row['Artikel'] || row['article'] || null;
            const translation = row['English Meaning'] || row['translation'] || '';
            const type = row['Word Type'] || row['word_type'] || 'other';
            const prefix = row['Prefix'] || row['prefix'] || null;
            const diffRaw = row['Difficulty (1-5)'] || row['difficulty'];

            return {
              id: row['id'] || `vocab-${index}`,
              german_word: german.trim(),
              article: article && article.trim() !== '-' ? article.trim() : null,
              translation: translation.trim(),
              word_type: type.trim().toLowerCase(),
              prefix: prefix && prefix.trim() !== '-' ? prefix.trim() : null,
              difficulty: diffRaw ? parseInt(diffRaw, 10) : null,
              notes: row['Notes'] || row['notes'] || null,
            };
          }).filter(item => item.german_word !== ''); // Clean out half-formed empty spreadsheet entries

          resolve(parsedData);
        },
        error: (error) => {
          reject(error);
        },
      });
    });
  } catch (error) {
    console.error('Google Sheet parsing error:', error);
    return [];
  }
}