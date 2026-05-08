// src/components/dashboard/ProfileView.jsx
import { motion } from "framer-motion";
import { useAuth } from "../../firebase/AuthContext";
import { GlassCard } from "../Dashboard";

const GREEN = "#006633";
const RED   = "#d21034";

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

export default function ProfileView() {
  const { user, profile } = useAuth();
  const levelMap = { primary: "Primaire", cem: "CEM", lycee: "Lycée" };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <GlassCard className="p-8 text-center relative overflow-hidden">
        <FloatingOrb x={-10} y={-10} size={200} color={GREEN} delay={0} duration={7} />
        <FloatingOrb x={80} y={50} size={180} color={RED} delay={2} duration={9} />
        <div className="relative z-10">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
            className="w-20 h-20 rounded-2xl mx-auto flex items-center justify-center text-4xl shadow-lg mb-4"
            style={{ background: `linear-gradient(135deg, ${GREEN}, #009944)` }}
          >
            {user?.photoURL
              ? <img src={user.photoURL} className="w-full h-full object-cover rounded-2xl" alt="" />
              : <span className="text-white font-black text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {(user?.displayName || "U")[0].toUpperCase()}
                </span>
            }
          </motion.div>
          <h2 className="text-2xl font-black text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
            {user?.displayName || "Joueur"}
          </h2>
          <p className="text-gray-400 text-sm mt-0.5">{user?.email}</p>
          {profile?.educationYear && (
            <div className="inline-flex items-center gap-2 mt-3 px-3 py-1.5 rounded-full text-xs font-bold text-white"
              style={{ background: GREEN }}>
              🎓 {profile.educationYear} — {levelMap[profile.educationLevel] || ""}
            </div>
          )}
        </div>
      </GlassCard>

      <div className="grid grid-cols-2 gap-4">
        {[
          { label: "Points totaux", value: "2 840", icon: "⭐", color: RED },
          { label: "Série actuelle", value: "12 jours", icon: "🔥", color: GREEN },
          { label: "Rang wilaya", value: "#7", icon: "📍", color: RED },
          { label: "Badges gagnés", value: "8", icon: "🎖️", color: GREEN },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.08 }}
          >
            <GlassCard className="p-4 text-center">
              <span className="text-2xl">{s.icon}</span>
              <div className="text-2xl font-black mt-1" style={{ fontFamily: "'Playfair Display', serif", color: s.color }}>
                {s.value}
              </div>
              <div className="text-xs text-gray-400 mt-0.5">{s.label}</div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <GlassCard className="p-5 space-y-3">
        <h3 className="font-bold text-gray-800 text-sm uppercase tracking-widest">Paramètres</h3>
        {["Changer de niveau scolaire", "Modifier le profil", "Langue (Français / العربية)", "Déconnexion"].map((item, i) => (
          <motion.button
            key={item}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.07 }}
            className={`w-full text-left flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer
              ${item === "Déconnexion" ? "text-red-500 hover:bg-red-50" : "text-gray-700 hover:bg-gray-50"}`}
          >
            <span>{item}</span>
            <span className="text-gray-300">›</span>
          </motion.button>
        ))}
      </GlassCard>
    </div>
  );
}