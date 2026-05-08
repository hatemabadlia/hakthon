// src/components/dashboard/HomeView.jsx
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useAuth } from "../../firebase/AuthContext";
import { GlassCard } from "../Dashboard";

const GREEN = "#006633";
const RED   = "#d21034";

function FloatingOrb({ x, y, size, color, delay, duration }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, background: color, filter: "blur(60px)", opacity: 0.12 }}
      animate={{ y: [0, -20, 0], x: [0, 10, 0], scale: [1, 1.1, 1] }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 5)  return { text: "Bonne nuit", emoji: "🌙" };
  if (h < 12) return { text: "Bonjour", emoji: "☀️" };
  if (h < 17) return { text: "Bon après-midi", emoji: "🌤️" };
  if (h < 21) return { text: "Bonne soirée", emoji: "🌆" };
  return { text: "Bonne nuit", emoji: "🌃" };
}

export default function HomeView() {
  const { user, profile } = useAuth();
  const greeting = getGreeting();
  const firstName = user?.displayName?.split(" ")[0] || "Joueur";

  const quickCards = [
    { id: "quiz", emoji: "⚡", label: "Quiz du Jour", sub: "5 questions · Maths", color: RED, score: "+120 pts", path: "quiz" },
    { id: "pomodoro", emoji: "🍅", label: "Session Focus", sub: "25 min · Concentration", color: GREEN, score: "Démarrer", path: "pomodoro" },
    { id: "leaderboard", emoji: "🏆", label: "Classement", sub: "Tu es #7 de ta wilaya", color: RED, score: "Top 10", path: "leaderboard" },
    { id: "todo", emoji: "✅", label: "Mes Tâches", sub: "3 tâches en attente", color: GREEN, score: "Voir", path: "todo" },
  ];

  const stats = [
    { label: "Points", value: "2 840", icon: "⭐", color: RED },
    { label: "Série", value: "12j", icon: "🔥", color: GREEN },
    { label: "Badges", value: "8", icon: "🎖️", color: RED },
    { label: "Rang", value: "#7", icon: "📍", color: GREEN },
  ];

  return (
    <div className="space-y-8">
      {/* Hero greeting */}
      <GlassCard className="relative overflow-hidden p-8">
        <FloatingOrb x={70} y={-20} size={300} color={GREEN} delay={0} duration={7} />
        <FloatingOrb x={90} y={60} size={200} color={RED} delay={2} duration={9} />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <motion.p
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-1"
            >
              {greeting.emoji} {greeting.text}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6, ease: [0.22,1,0.36,1] }}
              className="text-3xl md:text-4xl font-black text-gray-900"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Prêt à <span style={{ color: GREEN }}>triompher</span>,<br />{firstName} ?
            </motion.h1>
            {profile?.educationYear && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="inline-flex items-center gap-2 mt-3 px-3 py-1.5 rounded-full text-xs font-bold text-white"
                style={{ background: GREEN }}
              >
                🎓 {profile.educationYear}
              </motion.div>
            )}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25 }}
            className="grid grid-cols-2 gap-3 min-w-[200px]"
          >
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.07 }}
                className="flex flex-col items-center justify-center p-3 rounded-xl bg-white/80 border border-white/80 shadow-sm"
              >
                <span className="text-lg">{s.icon}</span>
                <span className="text-base font-black text-gray-900">{s.value}</span>
                <span className="text-[10px] text-gray-400">{s.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="relative z-10 mt-6">
          <div className="flex justify-between text-xs text-gray-400 mb-1.5">
            <span>Niveau 12</span>
            <span>2840 / 3000 XP</span>
          </div>
          <div className="h-2.5 rounded-full bg-gray-100 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "94.7%" }}
              transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
              className="h-full rounded-full"
              style={{ background: `linear-gradient(90deg, ${GREEN}, #34d399)` }}
            />
          </div>
        </div>
      </GlassCard>

      {/* Quick actions */}
      <div>
        <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Actions rapides</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickCards.map((c, i) => (
            <motion.button
              key={c.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08, type: "spring", stiffness: 200 }}
              whileHover={{ y: -5, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => window.location.href = `/dashboard/${c.path}`}
              className="relative group text-left p-5 rounded-2xl border-2 bg-white/80 backdrop-blur-sm overflow-hidden cursor-pointer transition-all duration-200"
              style={{ borderColor: `${c.color}20` }}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `radial-gradient(circle at 20% 20%, ${c.color}08, transparent 70%)` }} />
              <div className="relative">
                <div className="flex items-start justify-between mb-3">
                  <span className="text-3xl">{c.emoji}</span>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: `${c.color}15`, color: c.color }}>
                    {c.score}
                  </span>
                </div>
                <div className="font-bold text-gray-900 text-sm">{c.label}</div>
                <div className="text-xs text-gray-400 mt-0.5">{c.sub}</div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Recent activity */}
      <div className="grid md:grid-cols-2 gap-6">
        <GlassCard className="p-6">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span>📈</span> Progression récente
          </h3>
          <div className="space-y-3">
            {[
              { subject: "Histoire", pct: 92, color: RED },
              { subject: "Mathématiques", pct: 76, color: GREEN },
              { subject: "Sciences", pct: 60, color: RED },
            ].map((s, i) => (
              <div key={s.subject}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-600 font-medium">{s.subject}</span>
                  <span className="font-bold" style={{ color: s.color }}>{s.pct}%</span>
                </div>
                <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: s.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${s.pct}%` }}
                    transition={{ duration: 0.9, delay: 0.4 + i * 0.15, ease: "easeOut" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span>🏅</span> Badges récents
          </h3>
          <div className="grid grid-cols-4 gap-3">
            {[
              { emoji: "🏆", label: "Top 10", earned: true },
              { emoji: "🔥", label: "12 jours", earned: true },
              { emoji: "⭐", label: "Histoire", earned: true },
              { emoji: "🧮", label: "Maths", earned: true },
              { emoji: "📖", label: "Lecture", earned: false },
              { emoji: "🔬", label: "Sciences", earned: false },
              { emoji: "🌍", label: "Géo", earned: false },
              { emoji: "🎯", label: "Précision", earned: false },
            ].map((b, i) => (
              <motion.div
                key={b.label}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.05, type: "spring" }}
                className="flex flex-col items-center gap-1"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-all ${b.earned ? "" : "grayscale opacity-30"}`}
                  style={{ background: b.earned ? "rgba(0,102,51,0.10)" : "#f3f4f6" }}>
                  {b.emoji}
                </div>
                <span className="text-[9px] text-gray-400 text-center leading-tight">{b.label}</span>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}