import { useState } from "react";
import { PRIZES } from "../constants/prizes";
import { getRandomPrize, calculateSpinAnimation } from "../services/roulette";
import type { ParticipantRow, RouletteResultRow } from "../types/database";

interface RouletteProps {
  participant: ParticipantRow;
  onResult: (result: RouletteResultRow) => void;
}

const SIZE = 320;
const CX = SIZE / 2;
const CY = SIZE / 2;
const R = CX - 4;
const SLICE_ANGLE = 360 / PRIZES.length;

function toRad(deg: number) {
  return ((deg - 90) * Math.PI) / 180;
}

function slicePath(index: number) {
  const start = toRad(index * SLICE_ANGLE);
  const end = toRad((index + 1) * SLICE_ANGLE);
  const x1 = CX + R * Math.cos(start);
  const y1 = CY + R * Math.sin(start);
  const x2 = CX + R * Math.cos(end);
  const y2 = CY + R * Math.sin(end);
  const large = SLICE_ANGLE > 180 ? 1 : 0;
  return `M ${CX} ${CY} L ${x1} ${y1} A ${R} ${R} 0 ${large} 1 ${x2} ${y2} Z`;
}

function textPosition(index: number) {
  const mid = toRad(index * SLICE_ANGLE + SLICE_ANGLE / 2);
  const r = R * 0.65;
  return { x: CX + r * Math.cos(mid), y: CY + r * Math.sin(mid) };
}

function textRotation(index: number) {
  return index * SLICE_ANGLE + SLICE_ANGLE / 2;
}

export default function Roulette({ participant, onResult }: RouletteProps) {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [lastResult, setLastResult] = useState<{
    prize: string;
    id: number;
  } | null>(null);

  const handleSpin = () => {
    if (isSpinning) return;

    const prize = getRandomPrize();
    const prizeIndex = PRIZES.findIndex((p) => p.id === prize.id);
    const newRotation = rotation + calculateSpinAnimation(prizeIndex, rotation);

    setIsSpinning(true);
    setRotation(newRotation);

    setTimeout(() => {
      setIsSpinning(false);
      setLastResult({ prize: prize.name, id: prize.id });
      onResult({
        id: `result-${Date.now()}`,
        participant_id: participant.id,
        prize_id: prize.id,
        prize_name: prize.name,
        created_at: new Date().toISOString(),
      });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-500 to-purple-600 flex flex-col items-center justify-center p-4">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">🎡 Ruleta</h1>
        <p className="text-white text-lg">
          Hola, <strong>{participant.name}</strong>
        </p>
      </div>

      {/* Wheel + pointer wrapper */}
      <div className="relative mb-8" style={{ width: SIZE, height: SIZE + 20 }}>
        {/* Pointer */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 z-10">
          <div
            style={{
              width: 0,
              height: 0,
              borderLeft: "12px solid transparent",
              borderRight: "12px solid transparent",
              borderTop: "24px solid #FBBF24",
              filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.4))",
            }}
          />
        </div>

        {/* SVG Wheel */}
        <div className="absolute top-5">
          <svg
            width={SIZE}
            height={SIZE}
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            style={{
              transform: `rotate(${rotation}deg)`,
              transition: isSpinning
                ? "transform 3s cubic-bezier(0.25, 0.46, 0.45, 0.94)"
                : "none",
              borderRadius: "50%",
              boxShadow: "0 10px 40px rgba(0,0,0,0.35)",
            }}
          >
            {/* Outer border circle */}
            <circle cx={CX} cy={CY} r={R} fill="none" stroke="white" strokeWidth="8" />

            {PRIZES.map((prize, i) => {
              const { x, y } = textPosition(i);
              const rot = textRotation(i);
              return (
                <g key={prize.id}>
                  <path d={slicePath(i)} fill={prize.color} stroke="white" strokeWidth="1.5" />
                  <text
                    x={x}
                    y={y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="white"
                    fontSize="11"
                    fontWeight="bold"
                    fontFamily="sans-serif"
                    transform={`rotate(${rot}, ${x}, ${y})`}
                    style={{ pointerEvents: "none" }}
                  >
                    {prize.name}
                  </text>
                </g>
              );
            })}

            {/* Center dot */}
            <circle cx={CX} cy={CY} r={10} fill="white" />
          </svg>
        </div>
      </div>

      <button
        onClick={handleSpin}
        disabled={isSpinning}
        className="bg-yellow-400 hover:bg-yellow-500 disabled:bg-gray-400 text-black font-bold py-4 px-8 rounded-full text-xl transition-colors shadow-lg"
      >
        {isSpinning ? "¡Girando..." : "GIRAR"}
      </button>

      {lastResult && !isSpinning && (
        <div className="mt-8 bg-white rounded-lg shadow-lg p-6 max-w-md text-center">
          <h2 className="text-2xl font-bold text-purple-600 mb-2">¡Ganaste!</h2>
          <p className="text-3xl font-bold text-blue-500 mb-4">
            {lastResult.prize}
          </p>
          <p className="text-gray-600">Felicidades, {participant.name}!</p>
        </div>
      )}
    </div>
  );
}
