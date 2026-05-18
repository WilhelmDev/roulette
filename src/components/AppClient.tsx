import { useState } from "react";
import Login from "./Login";
import Roulette from "./Roulette";
import { LangProvider } from "../i18n/LangContext";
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

  return (
    <LangProvider>
      {!currentParticipant
        ? <Login onLogin={handleLogin} />
        : <Roulette participant={currentParticipant} onResult={handleResult} />
      }
    </LangProvider>
  );
}
