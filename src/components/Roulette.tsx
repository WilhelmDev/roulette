import { useState } from "react";
import { PRIZES } from "../constants/prizes";
import { getRandomPrize, calculateSpinAnimation } from "../services/roulette";
import type { ParticipantRow, RouletteResultRow } from "../types/database";
import { useLang } from "../i18n/LangContext";
import { LangSwitcher } from "../i18n/LangSwitcher";

interface RouletteProps {
  participant: ParticipantRow;
  onResult:    (result: RouletteResultRow) => void;
}

const SIZE         = 320;
const CX           = SIZE / 2;
const CY           = SIZE / 2;
const R            = CX - 5;
const SLICE_ANGLE  = 360 / PRIZES.length;

function toRad(deg: number) {
  return ((deg - 90) * Math.PI) / 180;
}

function slicePath(index: number) {
  const start = toRad(index * SLICE_ANGLE);
  const end   = toRad((index + 1) * SLICE_ANGLE);
  const x1 = CX + R * Math.cos(start);
  const y1 = CY + R * Math.sin(start);
  const x2 = CX + R * Math.cos(end);
  const y2 = CY + R * Math.sin(end);
  const large = SLICE_ANGLE > 180 ? 1 : 0;
  return `M ${CX} ${CY} L ${x1} ${y1} A ${R} ${R} 0 ${large} 1 ${x2} ${y2} Z`;
}

function textPosition(index: number) {
  const mid = toRad(index * SLICE_ANGLE + SLICE_ANGLE / 2);
  const r   = R * 0.63;
  return { x: CX + r * Math.cos(mid), y: CY + r * Math.sin(mid) };
}

function textRotation(index: number) {
  return index * SLICE_ANGLE + SLICE_ANGLE / 2;
}

function TrophyIcon({ color }: { color: string }) {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={color}
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  );
}

export default function Roulette({ participant, onResult }: RouletteProps) {
  const [rotation,   setRotation]   = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [lastResult, setLastResult] = useState<{ prize: string; id: number } | null>(null);
  const [showResult, setShowResult] = useState(false);
  const { t } = useLang();

  const handleSpin = () => {
    if (isSpinning) return;
    setShowResult(false);

    const prize      = getRandomPrize();
    const prizeIndex = PRIZES.findIndex((p) => p.id === prize.id);
    const newRotation = rotation + calculateSpinAnimation(prizeIndex, rotation);

    setIsSpinning(true);
    setRotation(newRotation);

    setTimeout(() => {
      setIsSpinning(false);
      setLastResult({ prize: prize.name, id: prize.id });
      setShowResult(true);
      onResult({
        id:             `result-${Date.now()}`,
        participant_id: participant.id,
        prize_id:       prize.id,
        prize_name:     prize.name,
        created_at:     new Date().toISOString(),
      });
    }, 3000);
  };

  const prizeColor = lastResult
    ? (PRIZES.find((p) => p.id === lastResult.id)?.color ?? "#7C3AED")
    : "#7C3AED";

  return (
    <div className="min-h-screen bg-[#0F0F23] flex flex-col items-center justify-center p-5 relative overflow-hidden">

      {/* Background orbs */}
      <div
        className="animate-orb absolute -top-40 -left-28 rounded-full pointer-events-none"
        style={{
          width: 560, height: 560,
          background: "radial-gradient(circle, rgba(124,58,237,0.20) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute -bottom-40 -right-28 rounded-full pointer-events-none"
        style={{
          width: 460, height: 460,
          background: "radial-gradient(circle, rgba(244,63,94,0.14) 0%, transparent 70%)",
          filter: "blur(60px)",
          animationDelay: "5s",
        }}
      />

      {/* Language switcher */}
      <div className="absolute top-5 right-5 z-20">
        <LangSwitcher />
      </div>

      {/* ── Header ─────────────────────────────────── */}
      <header className="text-center mb-7 relative z-10">
        <h1
          className="font-gaming text-4xl sm:text-5xl text-white"
          style={{ textShadow: "0 0 28px rgba(167,139,250,0.75), 0 0 56px rgba(124,58,237,0.35)" }}
        >
          {t.appTitle}
        </h1>
        <p className="mt-2 text-purple-300/75 text-sm">
          {t.welcome}{" "}
          <span className="text-white font-semibold">{participant.name}</span>
        </p>
      </header>

      {/* ── Wheel area ─────────────────────────────── */}
      <div className="relative z-10 flex flex-col items-center mb-8 w-full max-w-[320px]">

        {/* Pointer */}
        <div className="relative -mb-1.5 z-20">
          <svg width="26" height="34" viewBox="0 0 26 34" fill="none" aria-hidden="true">
            <path d="M13 34 L1 9 Q0 1 7 1 L19 1 Q26 1 25 9 Z" fill="#F43F5E" />
            <path d="M13 28 L5 12 Q4 5 9 5 L17 5 Q22 5 21 12 Z" fill="#FB7185" opacity="0.55" />
          </svg>
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-2 rounded-full"
            style={{ background: "rgba(244,63,94,0.55)", filter: "blur(6px)" }}
          />
        </div>

        {/* SVG Wheel */}
        <div
          className="w-full aspect-square relative"
          style={{
            filter: isSpinning
              ? "drop-shadow(0 0 22px rgba(124,58,237,0.85)) drop-shadow(0 0 44px rgba(124,58,237,0.40))"
              : "drop-shadow(0 0 14px rgba(124,58,237,0.55)) drop-shadow(0 0 28px rgba(124,58,237,0.20))",
            transition: "filter 0.4s ease",
          }}
        >
          <svg
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            className="w-full h-full"
            style={{
              transform:  `rotate(${rotation}deg)`,
              transition: isSpinning
                ? "transform 3s cubic-bezier(0.17, 0.67, 0.22, 1.0)"
                : "none",
              borderRadius: "50%",
            }}
          >
            <defs>
              <radialGradient id="hubGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%"   stopColor="#ffffff" stopOpacity="1" />
                <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.7" />
              </radialGradient>
              <filter id="textShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="1" stdDeviation="1.5" floodColor="rgba(0,0,0,0.85)" />
              </filter>
            </defs>

            {/* Base fill */}
            <circle cx={CX} cy={CY} r={R} fill="#16102a" />

            {PRIZES.map((prize, i) => {
              const { x, y } = textPosition(i);
              const rot      = textRotation(i);
              return (
                <g key={prize.id}>
                  <path
                    d={slicePath(i)}
                    fill={prize.color}
                    stroke="#0F0F23"
                    strokeWidth="2"
                    opacity="0.92"
                  />
                  <text
                    x={x} y={y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="white"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="'Chakra Petch', sans-serif"
                    filter="url(#textShadow)"
                    transform={`rotate(${rot}, ${x}, ${y})`}
                    style={{ pointerEvents: "none" }}
                  >
                    {prize.name}
                  </text>
                </g>
              );
            })}

            {/* Outer ring */}
            <circle cx={CX} cy={CY} r={R}     fill="none" stroke="rgba(167,139,250,0.55)" strokeWidth="3" />
            <circle cx={CX} cy={CY} r={R - 5} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

            {/* Center hub */}
            <circle cx={CX} cy={CY} r={20} fill="url(#hubGrad)" />
            <circle cx={CX} cy={CY} r={15} fill="#16102a" />
            <circle cx={CX} cy={CY} r={8}  fill="white" opacity="0.92" />
            <circle cx={CX} cy={CY} r={4}  fill="#A78BFA" />
          </svg>
        </div>
      </div>

      {/* ── Spin button ────────────────────────────── */}
      <button
        onClick={handleSpin}
        disabled={isSpinning}
        aria-label={isSpinning ? t.btnSpinning : t.btnSpin}
        className={`relative z-10 font-gaming text-xl text-white rounded-full cursor-pointer transition-colors duration-200 disabled:cursor-not-allowed ${!isSpinning ? "animate-button-pulse" : ""}`}
        style={{
          minHeight:  "64px",
          minWidth:   "220px",
          paddingLeft: "40px",
          paddingRight: "40px",
          background: isSpinning
            ? "linear-gradient(135deg, #374151, #4B5563)"
            : "linear-gradient(135deg, #F43F5E 0%, #E11D48 100%)",
        }}
      >
        {isSpinning ? (
          <span className="flex items-center justify-center gap-3">
            <svg
              className="animate-spin-indicator"
              width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.25)" strokeWidth="3" />
              <path d="M12 2a10 10 0 0 1 10 10" stroke="white" strokeWidth="3" strokeLinecap="round" />
            </svg>
            {t.btnSpinning}
          </span>
        ) : (
          t.btnSpin
        )}
      </button>

      {/* ── Result modal ───────────────────────────── */}
      {showResult && lastResult && (
        <div
          className="fixed inset-0 flex items-center justify-center z-50 p-5"
          style={{ background: "rgba(0,0,0,0.72)", backdropFilter: "blur(8px)" }}
          onClick={() => setShowResult(false)}
        >
          <div
            className="animate-result-in w-full max-w-sm rounded-2xl p-8 text-center relative"
            style={{
              background:      "rgba(15, 12, 32, 0.96)",
              border:          `2px solid ${prizeColor}55`,
              boxShadow:       `0 0 45px ${prizeColor}50, 0 0 90px ${prizeColor}25, 0 24px 48px rgba(0,0,0,0.6)`,
              backdropFilter:  "blur(24px)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Prize icon */}
            <div
              className="flex items-center justify-center w-16 h-16 rounded-full mx-auto mb-4"
              style={{
                background: `${prizeColor}18`,
                border:     `1.5px solid ${prizeColor}50`,
                boxShadow:  `0 0 20px ${prizeColor}30`,
              }}
            >
              <TrophyIcon color={prizeColor} />
            </div>

            <p className="text-[10px] tracking-[0.22em] uppercase text-purple-300/70 mb-2">
              {t.congrats}
            </p>

            <h2
              className="font-gaming text-3xl text-white mb-3 leading-tight"
              style={{ textShadow: `0 0 22px ${prizeColor}` }}
            >
              {lastResult.prize}
            </h2>

            <p className="text-slate-400 text-sm mb-7">
              {participant.name}, {t.prizeWon}
            </p>

            <button
              onClick={() => setShowResult(false)}
              className="w-full font-gaming text-base text-white rounded-xl cursor-pointer transition-all duration-200"
              style={{
                minHeight:  "52px",
                background: `linear-gradient(135deg, ${prizeColor} 0%, ${prizeColor}bb 100%)`,
                boxShadow:  `0 0 22px ${prizeColor}45`,
              }}
              onPointerEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  `0 0 35px ${prizeColor}70`;
              }}
              onPointerLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  `0 0 22px ${prizeColor}45`;
              }}
            >
              {t.btnContinue}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
