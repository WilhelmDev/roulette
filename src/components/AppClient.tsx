import { useState } from "react";
import Login from "./Login";
import Roulette from "./Roulette";
import type { ParticipantRow, RouletteResultRow } from "../types/database";

// Mock data for now (remove when integrating real login)
const MOCK_PARTICIPANT: ParticipantRow = {
  id: "mock-user-1",
  name: "Juan Pérez",
  phone: "+34 912 345 678",
  created_at: new Date().toISOString(),
};

export default function AppClient() {
  const [currentParticipant, setCurrentParticipant] =
    useState<ParticipantRow | null>(MOCK_PARTICIPANT);
  const [results, setResults] = useState<RouletteResultRow[]>([]);

  const handleLogin = (participant: ParticipantRow) => {
    setCurrentParticipant(participant);
  };

  const handleResult = (result: RouletteResultRow) => {
    setResults([...results, result]);
  };

  if (!currentParticipant) {
    return <Login onLogin={handleLogin} />;
  }

  return <Roulette participant={currentParticipant} onResult={handleResult} />;
}
