import { useState } from "react";
import type { ParticipantRow } from "../types/database";
import { useLang } from "../i18n/LangContext";
import { LangSwitcher } from "../i18n/LangSwitcher";

interface LoginProps {
  onLogin: (participant: ParticipantRow) => void;
}

function WheelIcon() {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <circle cx="22" cy="22" r="20" stroke="#A78BFA" strokeWidth="2" />
      <circle cx="22" cy="22" r="5"  fill="#A78BFA" />
      {[0, 60, 120, 180, 240, 300].map((angle, i) => {
        const rad = ((angle - 90) * Math.PI) / 180;
        return (
          <line
            key={i}
            x1="22" y1="22"
            x2={22 + 15 * Math.cos(rad)}
            y2={22 + 15 * Math.sin(rad)}
            stroke={i % 2 === 0 ? "#7C3AED" : "#A78BFA"}
            strokeWidth="2"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}

export default function Login({ onLogin }: LoginProps) {
  const [name, setName]   = useState("");
  const [phone, setPhone] = useState("");
  const { t } = useLang();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (name.trim() && phone.trim()) {
      onLogin({
        id:         `participant-${Date.now()}`,
        name:       name.trim(),
        phone:      phone.trim(),
        created_at: new Date().toISOString(),
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#0F0F23] flex items-center justify-center p-5 relative overflow-hidden">

      {/* Background orbs */}
      <div
        className="animate-orb absolute -top-32 -left-24 w-[480px] h-[480px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(124,58,237,0.22) 0%, transparent 70%)", filter: "blur(60px)" }}
      />
      <div
        className="absolute -bottom-32 -right-24 w-[380px] h-[380px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(244,63,94,0.15) 0%, transparent 70%)", filter: "blur(60px)", animationDelay: "4s" }}
      />

      {/* Language switcher */}
      <div className="absolute top-5 right-5 z-20">
        <LangSwitcher />
      </div>

      <div className="relative w-full max-w-sm z-10">

        {/* Logo */}
        <div className="text-center mb-8">
          <div
            className="animate-float inline-flex items-center justify-center w-20 h-20 rounded-full mb-5"
            style={{
              background: "rgba(124,58,237,0.15)",
              border: "1.5px solid rgba(167,139,250,0.35)",
              boxShadow: "0 0 30px rgba(124,58,237,0.35), 0 0 60px rgba(124,58,237,0.12)",
            }}
          >
            <WheelIcon />
          </div>

          <h1
            className="font-gaming text-4xl text-white"
            style={{ textShadow: "0 0 25px rgba(167,139,250,0.7), 0 0 50px rgba(124,58,237,0.35)" }}
          >
            {t.appTitle}
          </h1>
          <p className="mt-2 text-purple-300/70 text-xs tracking-[0.2em] uppercase">
            {t.appSubtitle}
          </p>
        </div>

        {/* Glass card */}
        <div className="glass-card rounded-2xl p-7">
          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label
                htmlFor="login-name"
                className="block text-[10px] font-semibold text-purple-300 mb-2 tracking-[0.18em] uppercase"
              >
                {t.labelName}
              </label>
              <input
                id="login-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.placeholderName}
                required
                autoComplete="given-name"
                className="w-full px-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 outline-none text-base transition-all duration-200 focus:border-purple-500/60 focus:bg-white/8"
                style={{ minHeight: "52px", fontFamily: "inherit" }}
              />
            </div>

            <div>
              <label
                htmlFor="login-phone"
                className="block text-[10px] font-semibold text-purple-300 mb-2 tracking-[0.18em] uppercase"
              >
                {t.labelPhone}
              </label>
              <input
                id="login-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t.placeholderPhone}
                required
                autoComplete="tel"
                className="w-full px-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 outline-none text-base transition-all duration-200 focus:border-purple-500/60 focus:bg-white/8"
                style={{ minHeight: "52px", fontFamily: "inherit" }}
              />
            </div>

            <button
              type="submit"
              className="w-full font-gaming text-lg text-white rounded-xl cursor-pointer transition-all duration-200 mt-1"
              style={{
                minHeight: "56px",
                background: "linear-gradient(135deg, #7C3AED 0%, #A855F7 100%)",
                boxShadow: "0 0 20px rgba(124,58,237,0.45), 0 4px 20px rgba(0,0,0,0.35)",
              }}
              onPointerEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  "0 0 35px rgba(124,58,237,0.75), 0 4px 24px rgba(0,0,0,0.45)";
              }}
              onPointerLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  "0 0 20px rgba(124,58,237,0.45), 0 4px 20px rgba(0,0,0,0.35)";
              }}
            >
              {t.btnStart}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}
