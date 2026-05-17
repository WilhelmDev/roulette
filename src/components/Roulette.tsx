import React, { useState } from "react";
import { PRIZES } from "../constants/prizes";
import { getRandomPrize, calculateSpinAnimation } from "../services/roulette";
import type { Participant, RouletteResult } from "../types";

interface RouletteProps {
  participant: Participant;
  onResult: (result: RouletteResult) => void;
}

export default function Roulette({ participant, onResult }: RouletteProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [lastResult, setLastResult] = useState<{
    prize: string;
    id: number;
  } | null>(null);

  const handleSpin = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    const prize = getRandomPrize();
    const prizeIndex = PRIZES.findIndex((p) => p.id === prize.id);
    const newRotation = rotation + calculateSpinAnimation(prizeIndex);

    setRotation(newRotation);

    setTimeout(() => {
      setIsSpinning(false);
      setLastResult({ prize: prize.name, id: prize.id });

      const result: RouletteResult = {
        participantId: participant.id || participant.phone,
        prizeId: prize.id,
        prizeName: prize.name,
        timestamp: new Date().toISOString(),
      };

      onResult(result);
    }, 3000);
  };

  const sliceAngle = 360 / PRIZES.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex flex-col items-center justify-center p-4">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">🎡 Ruleta</h1>
        <p className="text-white text-lg">
          Hola, <strong>{participant.name}</strong>
        </p>
      </div>

      <div className="relative w-80 h-80 mb-8">
        {/* Pointer */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2 z-10">
          <div className="w-0 h-0 border-l-8 border-r-8 border-t-12 border-l-transparent border-r-transparent border-t-yellow-400"></div>
        </div>

        {/* Roulette wheel */}
        <div
          className="w-full h-full rounded-full border-8 border-white shadow-2xl"
          style={{
            background: `conic-gradient(${PRIZES.map(
              (prize, index) =>
                `${prize.color} ${index * sliceAngle}deg ${
                  (index + 1) * sliceAngle
                }deg`
            ).join(", ")})`,
            transform: `rotate(${rotation}deg)`,
            transition: isSpinning
              ? "transform 3s cubic-bezier(0.25, 0.46, 0.45, 0.94)"
              : "none",
          }}
        >
          {/* Prize labels */}
          <div className="absolute inset-0 rounded-full">
            {PRIZES.map((prize, index) => {
              const angle = index * sliceAngle + sliceAngle / 2;
              const radians = (angle * Math.PI) / 180;
              const x = 80 + 70 * Math.cos(radians - Math.PI / 2);
              const y = 80 + 70 * Math.sin(radians - Math.PI / 2);

              return (
                <div
                  key={prize.id}
                  className="absolute text-white font-bold text-sm text-center w-20 h-20 flex items-center justify-center"
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    transform: `translate(-50%, -50%) rotate(${angle + 90}deg)`,
                  }}
                >
                  {prize.name}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <button
        onClick={handleSpin}
        disabled={isSpinning}
        className="bg-yellow-400 hover:bg-yellow-500 disabled:bg-gray-400 text-black font-bold py-4 px-8 rounded-full text-xl transition-colors"
      >
        {isSpinning ? "¡Girando..." : "GIRAR"}
      </button>

      {lastResult && !isSpinning && (
        <div className="mt-8 bg-white rounded-lg shadow-lg p-6 max-w-md text-center">
          <h2 className="text-2xl font-bold text-purple-600 mb-2">¡Ganaste!</h2>
          <p className="text-4xl font-bold text-blue-500 mb-4">
            {lastResult.prize}
          </p>
          <p className="text-gray-600">Felicidades, {participant.name}!</p>
        </div>
      )}
    </div>
  );
}
