import { createClient } from "@supabase/supabase-js";
import type { ParticipantRow, RouletteResultRow } from "../types/database";

const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Missing Supabase environment variables. Check your .env.local file."
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function saveParticipant(
  name: string,
  phone: string
): Promise<ParticipantRow> {
  const { data, error } = await supabase
    .from("participants")
    .insert({ name, phone })
    .select()
    .single();

  if (error) throw new Error(`Failed to save participant: ${error.message}`);
  return data;
}

export async function saveRouletteResult(
  participantId: string,
  prizeId: number,
  prizeName: string
): Promise<RouletteResultRow> {
  const { data, error } = await supabase
    .from("roulette_results")
    .insert({
      participant_id: participantId,
      prize_id: prizeId,
      prize_name: prizeName,
    })
    .select()
    .single();

  if (error) throw new Error(`Failed to save result: ${error.message}`);
  return data;
}

export async function getAllResults(): Promise<RouletteResultRow[]> {
  const { data, error } = await supabase
    .from("roulette_results")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(`Failed to fetch results: ${error.message}`);
  return data || [];
}
