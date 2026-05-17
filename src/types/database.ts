// Database row types (from Supabase)
export interface ParticipantRow {
  id: string;
  name: string;
  phone: string;
  created_at: string;
}

export interface RouletteResultRow {
  id: string;
  participant_id: string;
  prize_id: number;
  prize_name: string;
  created_at: string;
}

// Form input types
export interface LoginFormData {
  name: string;
  phone: string;
}

export interface SpinResult {
  participantId: string;
  prizeId: number;
  prizeName: string;
  timestamp: Date;
}
