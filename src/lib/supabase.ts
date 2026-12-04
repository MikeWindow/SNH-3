import { createClient } from '@supabase/supabase-js';

export type Database = {
  public: {
    Tables: {
      appointments: {
        Row: {
          id: string;
          name: string;
          phone: string;
          doctor: string;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          name: string;
          phone: string;
          doctor: string;
          notes?: string | null;
        };
        Update: never;
        Relationships: [];
      };
    };
    Views: never;
    Functions: never;
    Enums: never;
    CompositeTypes: never;
  };
};

let client: ReturnType<typeof createClient<Database>> | null = null;

export function getSupabase() {
  if (!client) {
    client = createClient<Database>(
      import.meta.env.VITE_SUPABASE_URL,
      import.meta.env.VITE_SUPABASE_ANON_KEY,
    );
  }
  return client;
}
