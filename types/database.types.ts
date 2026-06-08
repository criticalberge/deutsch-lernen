export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      vocabulary: {
        Row: {
          id: string
          german_word: string      // Maps 'German' column
          article: string | null   // Maps 'Artikel' column
          translation: string      // Maps 'English Meaning' column
          word_type: string        // Maps 'Word Type' column
          prefix: string | null    // Maps 'Prefix' column
          difficulty: number | null // Maps 'Difficulty (1-5)' column
          notes: string | null     // Custom metadata/notes
          created_at: string
        }
        Insert: {
          id?: string
          german_word: string
          article?: string | null
          translation: string
          word_type: string
          prefix?: string | null
          difficulty?: number | null
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          german_word?: string
          article?: string | null
          translation?: string
          word_type?: string
          prefix?: string | null
          difficulty?: number | null
          notes?: string | null
          created_at?: string
        }
      }
      game_scores: {
        Row: {
          id: string
          game_name: string
          score: number
          player_id: string | null
          performance_metadata: Json | null
          completed_at: string
        }
        Insert: {
          id?: string
          game_name: string
          score: number
          player_id?: string | null
          performance_metadata?: Json | null
          completed_at?: string
        }
        Update: {
          id?: string
          game_name?: string
          score?: number
          player_id?: string | null
          performance_metadata?: Json | null
          completed_at?: string
        }
      }
    }
  }
}