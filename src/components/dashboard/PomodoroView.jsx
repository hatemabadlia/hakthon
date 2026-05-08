// src/components/dashboard/PomodoroView.jsx
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "../Dashboard";

const GREEN = "#006633";
const RED   = "#d21034";

export default function PomodoroView() {
  const [mode, setMode] = useState("work");
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(25 * 60);
  const [sessions, setSessions] = useState(0);
  const intervalRef = useRef(null);

  const MODES = {
    work: { label: "Focus", duration: 25 * 60, color: RED },
    break: { label: "Pause", duration: 5 * 60, color: GREEN },
    long: { label: "Grande Pause", duration: 15 * 60, color: GREEN },
  };

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSeconds(s => {
          if (s <= 1) {
            clearInterval(intervalRef.current);
            setRunning(false);
            setSessions(n => n + 1);
            return 0;
          }
          return s - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const switchMode = (m) => { setMode(m); setSeconds(MODES[m].duration); setRunning(false); };
  const reset = () => { setSeconds(MODES[mode].duration); setRunning(false); };

  const total = MODES[mode].duration;
  const pct = ((total - seconds) / total) * 100;
  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");
  const c = MODES[mode].color;
  const R = 90;
  const circ = 2 * Math.PI * R;
  const dash = circ - (pct / 100) * circ;

  return (
    <div className="flex flex-col items-center gap-8 py-6">
      <div>
        <h1 className="text-3xl font-black text-center text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
          🍅 Pomodoro
        </h1>
        <p className="text-center text-gray-400 text-sm mt-1">Sessions: {sessions}</p>
      </div>

      <div className="flex gap-2 p-1.5 rounded-2xl bg-white/70 border border-white/80 backdrop-blur-sm shadow-sm">
        {Object.entries(MODES).map(([key, val]) => (
          <button
            key={key}
            onClick={() => switchMode(key)}
            className="px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer"
            style={{
              background: mode === key ? val.color : "transparent",
              color: mode === key ? "white" : "#6b7280",
            }}
          >
            {val.label}
          </button>
        ))}
      </div>

      <div className="relative flex items-center justify-center">
        <svg width="220" height="220" className="-rotate-90">
          <circle cx="110" cy="110" r={R} stroke="#f3f4f6" strokeWidth="12" fill="none" />
          <motion.circle
            cx="110" cy="110" r={R}
            stroke={c}
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={dash}
            transition={{ duration: 0.5 }}
            style={{ filter: `drop-shadow(0 0 8px ${c}60)` }}
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <motion.span
            key={`${mm}:${ss}`}
            className="text-5xl font-black tabular-nums"
            style={{ fontFamily: "'Playfair Display', serif", color: c }}
          >
            {mm}:{ss}
          </motion.span>
          <span className="text-sm text-gray-400 mt-1 font-medium">{MODES[mode].label}</span>
        </div>
      </div>

      <div className="flex gap-4">
        <motion.button
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => setRunning(r => !r)}
          className="px-10 py-4 rounded-2xl font-black text-white text-lg cursor-pointer"
          style={{ background: `linear-gradient(135deg, ${c}, ${c}cc)`, boxShadow: `0 8px 24px ${c}40` }}
        >
          {running ? "⏸ Pause" : "▶ Démarrer"}
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={reset}
          className="px-6 py-4 rounded-2xl font-bold text-gray-600 bg-white/80 border border-gray-200 cursor-pointer"
        >
          ↺ Reset
        </motion.button>
      </div>

      <div className="flex gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="w-3 h-3 rounded-full transition-all duration-300"
            style={{ background: i < sessions % 4 ? RED : "#e5e7eb" }} />
        ))}
      </div>

      <GlassCard className="max-w-sm w-full p-5 text-center">
        <p className="text-sm text-gray-500 leading-relaxed">
          🧠 <strong>Technique Pomodoro</strong> — Travaillez 25 min, reposez 5 min.
          Après 4 sessions, prenez une grande pause de 15 min.
        </p>
      </GlassCard>
    </div>
  );
}