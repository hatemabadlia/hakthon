// src/components/dashboard/LeaderboardView.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "../Dashboard";

const GREEN = "#006633";
const RED   = "#d21034";

const LEADERS = [
  { rank: 1, name: "Rania K.", wilaya: "Alger", pts: 4820, badge: "🏆", avatar: "👩‍🎓" },
  { rank: 2, name: "Yanis M.", wilaya: "Oran", pts: 4601, badge: "🥈", avatar: "👨‍💻" },
  { rank: 3, name: "Lina B.", wilaya: "Constantine", pts: 4390, badge: "🥉", avatar: "👩‍🏫" },
  { rank: 4, name: "Amine D.", wilaya: "Sétif", pts: 4010, badge: "🎖️", avatar: "👨‍🎓" },
  { rank: 5, name: "Sara T.", wilaya: "Tizi Ouzou", pts: 3850, badge: "🎖️", avatar: "👩‍🎓" },
  { rank: 6, name: "Bilal R.", wilaya: "Annaba", pts: 3600, badge: "🎖️", avatar: "👨‍💻" },
  { rank: 7, name: "Ahmed B.", wilaya: "Oran", pts: 2840, badge: "📍", avatar: "👨‍🎓", isMe: true },
  { rank: 8, name: "Nadia S.", wilaya: "Blida", pts: 2720, badge: "📍", avatar: "👩‍🎓" },
  { rank: 9, name: "Khalil M.", wilaya: "Béjaïa", pts: 2500, badge: "📍", avatar: "👨‍💻" },
  { rank: 10, name: "Meriem A.", wilaya: "Médéa", pts: 2300, badge: "📍", avatar: "👩‍🏫" },
];

function FloatingOrb({ x, y, size, color, delay, duration }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, background: color, filter: "blur(40px)", opacity: 0.18 }}
      animate={{ y: [0, -30, 0], x: [0, 15, 0], scale: [1, 1.15, 1] }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

export default function LeaderboardView() {
  const [filter, setFilter] = useState("wilaya");
  const top3 = LEADERS.slice(0, 3);
  const rest = LEADERS.slice(3);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-3xl font-black text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
          🏆 Classement
        </h1>
        <div className="flex gap-2 p-1 rounded-xl bg-white/70 border border-white/80 backdrop-blur-sm shadow-sm w-fit">
          {["wilaya", "algérie"].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className="px-4 py-1.5 rounded-lg text-sm font-bold capitalize transition-all cursor-pointer"
              style={{ background: filter === f ? GREEN : "transparent", color: filter === f ? "white" : "#6b7280" }}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <GlassCard className="p-6 overflow-hidden relative">
        <FloatingOrb x={-5} y={-10} size={250} color={GREEN} delay={0} duration={8} />
        <FloatingOrb x={80} y={50} size={200} color={RED} delay={2} duration={10} />
        <div className="relative z-10 flex items-end justify-center gap-4 h-40">
          {[top3[1], top3[0], top3[2]].map((p, i) => {
            const heights = [28, 40, 20];
            const pos = [2, 1, 3];
            return (
              <motion.div key={p.rank}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15, type: "spring", stiffness: 160 }}
                className="flex flex-col items-center gap-2"
              >
                <span className="text-2xl">{p.avatar}</span>
                <div className="text-xs font-bold text-gray-700 text-center max-w-[70px] truncate">{p.name.split(" ")[0]}</div>
                <div className="text-xs font-black" style={{ color: i === 1 ? RED : GREEN }}>{p.pts.toLocaleString()} pts</div>
                <div
                  className="w-16 rounded-t-xl flex items-center justify-center text-xl font-black text-white"
                  style={{
                    height: `${heights[i] * 2.5}px`,
                    background: i === 1
                      ? `linear-gradient(to top, ${RED}, ${RED}99)`
                      : `linear-gradient(to top, ${GREEN}, ${GREEN}99)`,
                  }}
                >
                  {pos[i]}
                </div>
              </motion.div>
            );
          })}
        </div>
      </GlassCard>

      <GlassCard className="p-4 divide-y divide-gray-100/60">
        {rest.map((p, i) => (
          <motion.div
            key={p.rank}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + i * 0.06 }}
            className={`flex items-center gap-4 py-3 px-2 rounded-xl transition-all ${p.isMe ? "bg-[#006633]/06" : ""}`}
          >
            <span className="w-6 text-center text-sm font-bold text-gray-400">#{p.rank}</span>
            <span className="text-xl">{p.avatar}</span>
            <div className="flex-1 min-w-0">
              <div className="font-bold text-gray-900 text-sm flex items-center gap-2">
                {p.name}
                {p.isMe && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full text-white" style={{ background: GREEN }}>Moi</span>}
              </div>
              <div className="text-xs text-gray-400">{p.wilaya}</div>
            </div>
            <div className="text-sm font-black" style={{ color: GREEN }}>{p.pts.toLocaleString()}</div>
            <span>{p.badge}</span>
          </motion.div>
        ))}
      </GlassCard>
    </div>
  );
}