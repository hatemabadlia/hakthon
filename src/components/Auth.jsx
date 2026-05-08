// src/components/Auth.jsx
// ─────────────────────────────────────────────────────────────────────────────
// Full auth flow: Login ↔ Sign Up + Education Level picker
// ─────────────────────────────────────────────────────────────────────────────
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  loginWithEmail,
  loginWithGoogle,
  registerWithEmail,
  saveEducationLevel,
} from "../firebase/authService";
import { useAuth } from "../firebase/AuthContext";
import { useNavigate } from 'react-router-dom'

// ── Education levels data ─────────────────────────────────────────────────
const LEVELS = [
  {
    id: "primary",
    label: "Primaire",
    labelAr: "الابتدائي",
    emoji: "🎒",
    color: "#006633",
    glow: "rgba(0,102,51,0.35)",
    years: ["1ère AP", "2ème AP", "3ème AP", "4ème AP", "5ème AP"],
  },
  {
    id: "cem",
    label: "CEM",
    labelAr: "المتوسط",
    emoji: "📐",
    color: "#d21034",
    glow: "rgba(210,16,52,0.35)",
    years: ["1ère AM", "2ème AM", "3ème AM", "4ème AM"],
  },
  {
    id: "lycee",
    label: "Lycée",
    labelAr: "الثانوي",
    emoji: "🎓",
    color: "#006633",
    glow: "rgba(0,102,51,0.35)",
    years: ["1ère AS", "2ème AS", "BAC"],
  },
];

// ── Reusable input ────────────────────────────────────────────────────────
function Input({ label, type = "text", value, onChange, placeholder, required }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="
          w-full px-4 py-3 rounded-xl border-2 border-gray-100
          bg-gray-50 text-gray-900 text-sm
          focus:outline-none focus:border-[#006633] focus:bg-white
          transition-all duration-200 placeholder-gray-300
        "
      />
    </div>
  );
}

// ── Google button ─────────────────────────────────────────────────────────
function GoogleBtn({ onClick, loading }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -1 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      disabled={loading}
      className="
        w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl
        border-2 border-gray-200 bg-white hover:border-gray-300
        text-gray-700 font-semibold text-sm shadow-sm
        transition-all duration-200 cursor-pointer disabled:opacity-50
      "
    >
      <svg className="w-5 h-5" viewBox="0 0 24 24">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
      </svg>
      Continuer avec Google
    </motion.button>
  );
}

// ── Level selector step ───────────────────────────────────────────────────
function LevelSelector({ user, onDone }) {
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [selectedYear, setSelectedYear]   = useState(null);
  const [saving, setSaving]               = useState(false);
  const [error, setError]                 = useState("");

  const levelData = LEVELS.find((l) => l.id === selectedLevel);

  const handleSave = async () => {
    if (!selectedLevel || !selectedYear) {
      setError("Veuillez choisir votre niveau et votre année.");
      return;
    }
    setSaving(true);
    try {
      await saveEducationLevel(user.uid, selectedLevel, selectedYear);
      onDone();
    } catch (e) {
      setError("Erreur lors de l'enregistrement. Réessayez.");
      setSaving(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      className="flex flex-col gap-6"
    >
      {/* Header */}
      <div className="text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
          className="w-14 h-14 rounded-2xl bg-[#006633]/10 flex items-center justify-center mx-auto mb-3"
        >
          <span className="text-2xl">🎯</span>
        </motion.div>
        <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
          Choisissez votre niveau
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Personnalisez votre expérience d'apprentissage
        </p>
      </div>

      {/* Level cards */}
      <div className="grid grid-cols-3 gap-3">
        {LEVELS.map((level, i) => (
          <motion.button
            key={level.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.08, type: "spring", stiffness: 180 }}
            whileHover={{ y: -4, scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => { setSelectedLevel(level.id); setSelectedYear(null); setError(""); }}
            className="relative flex flex-col items-center gap-2 p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200"
            style={{
              borderColor: selectedLevel === level.id ? level.color : "transparent",
              background:  selectedLevel === level.id ? `${level.color}0D` : "#f9fafb",
              boxShadow:   selectedLevel === level.id ? `0 0 0 4px ${level.glow}` : "none",
            }}
          >
            <span className="text-2xl">{level.emoji}</span>
            <span className="text-xs font-bold text-gray-800">{level.label}</span>
            <span className="text-[10px] text-gray-400">{level.labelAr}</span>
            {selectedLevel === level.id && (
              <motion.div
                layoutId="levelCheck"
                className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full flex items-center justify-center text-white text-[10px]"
                style={{ background: level.color }}
              >
                ✓
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>

      {/* Year selector */}
      <AnimatePresence mode="wait">
        {levelData && (
          <motion.div
            key={selectedLevel}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">
              Choisissez votre année
            </p>
            <div className="flex flex-wrap gap-2">
              {levelData.years.map((year, i) => (
                <motion.button
                  key={year}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => { setSelectedYear(year); setError(""); }}
                  className="px-3 py-1.5 rounded-lg text-sm font-medium border-2 transition-all duration-150 cursor-pointer"
                  style={{
                    borderColor: selectedYear === year ? levelData.color : "#e5e7eb",
                    background:  selectedYear === year ? levelData.color : "white",
                    color:       selectedYear === year ? "white" : "#374151",
                  }}
                >
                  {year}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <p className="text-xs text-[#d21034] bg-[#d21034]/5 px-3 py-2 rounded-lg">{error}</p>
      )}

      <motion.button
        whileHover={{ scale: 1.02, y: -1 }}
        whileTap={{ scale: 0.97 }}
        onClick={handleSave}
        disabled={saving || !selectedLevel || !selectedYear}
        className="
          w-full py-3.5 rounded-xl font-bold text-sm text-white
          transition-all duration-200 cursor-pointer
          disabled:opacity-40 disabled:cursor-not-allowed
        "
        style={{ background: "linear-gradient(135deg, #006633, #009944)" }}
      >
        {saving ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
            Enregistrement…
          </span>
        ) : "Commencer à apprendre →"}
      </motion.button>
    </motion.div>
  );
}

// ── Main Auth component ───────────────────────────────────────────────────
export default function Auth({ onClose }) {
  const { user, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [view,     setView]     = useState("login"); // "login" | "signup" | "level"
  const [name,     setName]     = useState("");
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [error,    setError]    = useState("");
  const [loading,  setLoading]  = useState(false);

  const clearError = () => setError("");

  const handleEmailAuth = async (e) => {
    
    e.preventDefault();
    setError(""); setLoading(true);
    try {
      if (view === "signup") {
        await registerWithEmail(email, password, name);
        setView("level");
      } else {
        await loginWithEmail(email, password);
        await refreshProfile();
        onClose?.();
        
      }
    } catch (err) {
      const msgs = {
        "auth/email-already-in-use":   "Cet email est déjà utilisé.",
        "auth/invalid-email":          "Email invalide.",
        "auth/weak-password":          "Mot de passe trop faible (min. 6 caractères).",
        "auth/user-not-found":         "Aucun compte trouvé avec cet email.",
        "auth/wrong-password":         "Mot de passe incorrect.",
        "auth/invalid-credential":     "Identifiants incorrects.",
      };
      setError(msgs[err.code] || "Une erreur est survenue.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError(""); setLoading(true);
    try {
      const u = await loginWithGoogle();
      const profile = await import("../firebase/authService").then(m => m.getUserProfile(u.uid));
      if (!profile?.profileComplete) { setView("level"); }
      else { await refreshProfile(); onClose?.(); }
    } catch (err) {
      setError("Connexion Google échouée. Réessayez.");
    } finally {
      setLoading(false);
    }
  };

  const handleLevelDone = async () => {
    await refreshProfile();
    onClose?.();
    navigate("/dashboard");
  };

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.96, y: 16 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 200, damping: 22 } },
    exit:   { opacity: 0, scale: 0.96, y: -16 },
  };

  const slideVariants = {
    enter: (dir) => ({ x: dir > 0 ? 40 : -40, opacity: 0 }),
    center: { x: 0, opacity: 1, transition: { type: "spring", stiffness: 260, damping: 28 } },
    exit:  (dir) => ({ x: dir < 0 ? 40 : -40, opacity: 0 }),
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose?.()}
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden"
        style={{ boxShadow: "0 32px 80px rgba(0,0,0,0.18)" }}
      >
        {/* Top accent bar */}
        <div className="h-1.5 w-full" style={{ background: "linear-gradient(90deg, #006633, #d21034, #006633)" }} />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 transition-colors z-10 cursor-pointer"
        >
          ✕
        </button>

        <div className="p-8">
          <AnimatePresence mode="wait">
            {/* ── LEVEL SELECTION ── */}
            {view === "level" && (
              <motion.div key="level" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}>
                <LevelSelector user={user} onDone={handleLevelDone} />
              </motion.div>
            )}

            {/* ── LOGIN / SIGNUP ── */}
            {(view === "login" || view === "signup") && (
              <motion.div
                key={view}
                custom={view === "signup" ? 1 : -1}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="flex flex-col gap-5"
              >
                {/* Brand header */}
                <div className="text-center mb-1">
                  <motion.div
                    initial={{ y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.05 }}
                    className="inline-flex items-center gap-2 mb-3"
                  >
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                      style={{ background: "linear-gradient(135deg, #006633, #009944)" }}>
                      🎮
                    </div>
                    <span className="text-2xl font-black text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                      Plearn<span style={{ color: "#d21034" }}>DZ</span>
                    </span>
                  </motion.div>
                  <h2 className="text-lg font-bold text-gray-800">
                    {view === "login" ? "Bon retour !" : "Créez votre compte"}
                  </h2>
                  <p className="text-sm text-gray-500 mt-0.5">
                    {view === "login" ? "Connectez-vous pour continuer." : "Rejoignez la révolution éducative."}
                  </p>
                </div>

                {/* Google */}
                <GoogleBtn onClick={handleGoogle} loading={loading} />

                {/* Divider */}
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-px bg-gray-100" />
                  <span className="text-xs text-gray-400">ou avec email</span>
                  <div className="flex-1 h-px bg-gray-100" />
                </div>

                {/* Form */}
                <form onSubmit={handleEmailAuth} className="flex flex-col gap-4">
                  {view === "signup" && (
                    <Input label="Prénom & Nom" value={name} onChange={setName} placeholder="Ahmed Benali" required />
                  )}
                  <Input label="Email" type="email" value={email} onChange={(v) => { setEmail(v); clearError(); }} placeholder="ahmed@email.dz" required />
                  <Input label="Mot de passe" type="password" value={password} onChange={(v) => { setPassword(v); clearError(); }} placeholder="••••••••" required />

                  {error && (
                    <motion.p
                      initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
                      className="text-xs text-[#d21034] bg-[#d21034]/5 px-3 py-2 rounded-lg"
                    >
                      {error}
                    </motion.p>
                  )}

                  <motion.button
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-xl font-bold text-sm text-white transition-all duration-200 cursor-pointer disabled:opacity-50 mt-1"
                    style={{ background: "linear-gradient(135deg, #006633 0%, #009944 100%)", boxShadow: "0 4px 16px rgba(0,102,51,0.3)" }}
                  >
                    {loading
                      ? <span className="flex items-center justify-center gap-2"><svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Chargement…</span>
                      : view === "login" ? "Se connecter →" : "Créer mon compte →"}
                  </motion.button>
                </form>

                {/* Toggle */}
                <p className="text-center text-sm text-gray-500">
                  {view === "login" ? "Pas encore de compte ? " : "Déjà inscrit ? "}
                  <button
                    onClick={() => { setView(view === "login" ? "signup" : "login"); clearError(); }}
                    className="font-bold cursor-pointer hover:underline"
                    style={{ color: "#006633" }}
                  >
                    {view === "login" ? "S'inscrire" : "Se connecter"}
                  </button>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}