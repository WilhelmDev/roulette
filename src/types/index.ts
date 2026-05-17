export interface Participant {
  id: string;
  name: string;
  phone: string;
  created_at: string;
}

export interface RouletteResult {
  id: string;
  participant_id: string;
  prize_id: number;
  prize_name: string;
  created_at: string;
}

export interface Prize {
  id: number;
  name: string;
  color: string;
}
