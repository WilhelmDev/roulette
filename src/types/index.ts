// Re-export database types for convenience
export type { ParticipantRow as Participant, RouletteResultRow as RouletteResult, LoginFormData, SpinResult } from './database';

// Domain types
export interface Prize {
  id: number;
  name: string;
  color: string;
}
