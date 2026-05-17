import { useState } from "react";
import Login from "./Login";
import Roulette from "./Roulette";
import type { ParticipantRow, RouletteResultRow } from "../types/database";

export default function AppClient() {
  const [currentParticipant, setCurrentParticipant] =
    useState<ParticipantRow | null>(null);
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
