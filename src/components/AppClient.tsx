import React, { useState } from "react";
import Login from "./Login";
import Roulette from "./Roulette";
import type { Participant, RouletteResult } from "../types";

export default function AppClient() {
  const [currentParticipant, setCurrentParticipant] =
    useState<Participant | null>(null);
  const [results, setResults] = useState<RouletteResult[]>([]);

  const handleLogin = (participant: Participant) => {
    setCurrentParticipant(participant);
  };

  const handleResult = (result: RouletteResult) => {
    setResults([...results, result]);
  };

  if (!currentParticipant) {
    return <Login onLogin={handleLogin} />;
  }

  return <Roulette participant={currentParticipant} onResult={handleResult} />;
}
