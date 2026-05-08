// src/components/LandingPage.jsx
// ─────────────────────────────────────────────────────────────────────────────
// Plearn DZ — Full animated landing page
// ─────────────────────────────────────────────────────────────────────────────
import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence, useInView } from "framer-motion";
import Auth from "./Auth";
import { useAuth } from "../firebase/AuthContext";
import { logout } from "../firebase/authService";

// Import your logo image (add your logo file to src/assets/)
import logoImage from "../assets/Sanad-LOGO.svg"; // Change this path to your actual logo

// ── Utility: scroll-reveal wrapper ───────────────────────────────────────
function Reveal({ children, delay = 0, direction = "up", className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const variants = {
    hidden: {
      opacity: 0,
      y: direction === "up" ? 40 : direction === "down" ? -40 : 0,
      x: direction === "left" ? 40 : direction === "right" ? -40 : 0,
    },
    visible: {
      opacity: 1, y: 0, x: 0,
      transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
    },
  };
  return (
    <motion.div ref={ref} variants={variants} initial="hidden" animate={inView ? "visible" : "hidden"} className={className}>
      {children}
    </motion.div>
  );
}

// ── Floating particle ─────────────────────────────────────────────────────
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

// ── Stat counter ──────────────────────────────────────────────────────────
function StatCard({ value, label, icon, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.6, ease: [0.22,1,0.36,1] }}
      className="flex flex-col items-center gap-1 p-6 rounded-2xl bg-white/70 backdrop-blur-sm border border-white/50 shadow-lg"
    >
      <span className="text-3xl mb-1">{icon}</span>
      <span className="text-3xl font-black text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>{value}</span>
      <span className="text-sm text-gray-500 text-center">{label}</span>
    </motion.div>
  );
}

// ── Feature card ──────────────────────────────────────────────────────────
const FEATURES = [
  { icon: "🏰", title: "Jeux Historiques", desc: "Explorez l'histoire algérienne à travers des aventures 3D interactives immersives.", color: "#006633", tag: "3D" },
  { icon: "🧮", title: "Maths Gamifiées", desc: "Résolvez des équations, gagnez des badges et montez de niveau en mathématiques.", color: "#d21034", tag: "Interactif" },
  { icon: "📖", title: "Langue & Culture", desc: "Maîtrisez l'arabe, le français et tamazight avec des exercices adaptatifs.", color: "#006633", tag: "IA" },
  { icon: "🔬", title: "Sciences Vivantes", desc: "Expériences virtuelles, simulations et quiz scientifiques pour tous niveaux.", color: "#d21034", tag: "Simulation" },
  { icon: "🏆", title: "Classements", desc: "Compétitions hebdomadaires entre élèves, classes et wilayas.", color: "#006633", tag: "Social" },
  { icon: "📊", title: "Suivi Parental", desc: "Tableau de bord pour les parents et enseignants — progrès en temps réel.", color: "#d21034", tag: "Dashboard" },
];

const LEVELS_PREVIEW = [
  { id: "primaire", label: "Primaire", labelAr: "ابتدائي", emoji: "🎒", years: "1ère — 5ème AP", color: "#006633", bg: "from-[#006633]/10 to-[#006633]/5", border: "#006633" },
  { id: "cem", label: "CEM", labelAr: "متوسط", emoji: "📐", years: "1ère — 4ème AM", color: "#d21034", bg: "from-[#d21034]/10 to-[#d21034]/5", border: "#d21034" },
  { id: "lycee", label: "Lycée", labelAr: "ثانوي", emoji: "🎓", years: "1ère AS — BAC", color: "#006633", bg: "from-[#006633]/10 to-[#006633]/5", border: "#006633" },
];

const TESTIMONIALS = [
  { name: "Sara M.", wilaya: "Alger", text: "Mes notes en histoire ont augmenté de 30% en deux mois grâce aux jeux de Plearn DZ !", avatar: "👩‍🎓" },
  { name: "Amine B.", wilaya: "Oran", text: "Enfin une plateforme qui comprend le programme algérien et qui est vraiment fun.", avatar: "👨‍💻" },
  { name: "Mme Hamdi", wilaya: "Constantine", text: "Mes élèves sont motivés comme jamais. Je recommande à tous les enseignants.", avatar: "👩‍🏫" },
];

// ── NAVBAR ────────────────────────────────────────────────────────────────
function Navbar({ onAuthOpen }) {
  const { user, profile } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 24 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? "bg-white/90 backdrop-blur-xl shadow-md" : "bg-transparent"}`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* LOGO - Square shape, no rounded corners */}
        <motion.div className="flex items-center gap-2.5 cursor-pointer" whileHover={{ scale: 1.02 }}>
          <div className="w-9 h-9 flex items-center justify-center shadow-sm overflow-hidden">
            <img 
              src={logoImage} 
              alt="Plearn DZ Logo" 
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-xl font-black text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
            Plearn<span style={{ color: "#d21034" }}>DZ</span>
          </span>
        </motion.div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {["À propos", "Fonctionnalités", "Niveaux", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(/\s/g,"-").replace("à","a")}`}
              className="text-sm font-medium text-gray-600 hover:text-[#006633] transition-colors">
              {item}
            </a>
          ))}
        </div>

        {/* Auth controls */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                {user.photoURL
                  ? <img src={user.photoURL} className="w-8 h-8 rounded-full border-2 border-[#006633]/30" alt="avatar"/>
                  : <div className="w-8 h-8 rounded-full bg-[#006633] flex items-center justify-center text-white text-sm font-bold">
                      {(user.displayName||user.email||"U")[0].toUpperCase()}
                    </div>
                }
                <span className="text-sm font-medium text-gray-700 hidden sm:block">
                  {user.displayName?.split(" ")[0] || "Joueur"}
                </span>
              </div>
              {profile?.educationLevel && (
                <span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{ background: "#006633", color: "white" }}>
                  {profile.educationYear}
                </span>
              )}
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                onClick={logout}
                className="text-sm text-gray-500 hover:text-gray-700 cursor-pointer">
                Déconnexion
              </motion.button>
            </div>
          ) : (
            <>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                onClick={() => onAuthOpen("login")}
                className="text-sm font-medium text-gray-700 hover:text-[#006633] transition-colors cursor-pointer px-3 py-1.5">
                Connexion
              </motion.button>
              <motion.button whileHover={{ scale: 1.04, y: -1 }} whileTap={{ scale: 0.97 }}
                onClick={() => onAuthOpen("signup")}
                className="text-sm font-bold text-white px-4 py-2 rounded-xl shadow-sm cursor-pointer"
                style={{ background: "linear-gradient(135deg, #006633, #009944)" }}>
                S'inscrire
              </motion.button>
            </>
          )}
        </div>
      </div>
    </motion.nav>
  );
}

// ── HERO ──────────────────────────────────────────────────────────────────
function Hero({ onAuthOpen }) {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);
  const heroOp = useTransform(scrollY, [0, 400], [1, 0]);
  const { user } = useAuth();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" style={{ background: "#fafaf8" }}>
      {/* Background mesh */}
      <div className="absolute inset-0 overflow-hidden">
        <FloatingOrb x={-5} y={10} size={500} color="#006633" delay={0} duration={8} />
        <FloatingOrb x={75} y={60} size={600} color="#d21034" delay={2} duration={10} />
        <FloatingOrb x={50} y={-10} size={400} color="#006633" delay={4} duration={7} />
        {/* Grid texture */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: "linear-gradient(#006633 1px,transparent 1px),linear-gradient(90deg,#006633 1px,transparent 1px)", backgroundSize: "50px 50px" }} />
      </div>

      {/* Diagonal split */}
      <div className="absolute right-0 top-0 bottom-0 w-1/2 hidden lg:block" style={{ background: "linear-gradient(135deg, transparent 0%, rgba(0,102,51,0.04) 100%)" }}>
        <div className="absolute inset-0 flex items-center justify-center">
          {/* 3D floating game card */}
          <motion.div
            animate={{ y: [0, -20, 0], rotateY: [0, 5, 0], rotateX: [0, -3, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-72 h-80"
            style={{ perspective: "1000px", transformStyle: "preserve-3d" }}
          >
            <div className="w-full h-full rounded-3xl shadow-2xl overflow-hidden"
              style={{ background: "linear-gradient(145deg, #006633 0%, #003d1f 60%, #1a0a00 100%)", border: "1px solid rgba(255,255,255,0.1)" }}>
              <div className="p-6 h-full flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full bg-red-400"/>
                  <div className="w-2 h-2 rounded-full bg-yellow-400"/>
                  <div className="w-2 h-2 rounded-full bg-green-400"/>
                  <span className="ml-2 text-white/50 text-xs font-mono">kasbah_1956.3d</span>
                </div>
                <div className="flex-1 rounded-xl overflow-hidden bg-black/30 flex items-center justify-center">
                  <span className="text-6xl">🏙️</span>
                </div>
                <div className="mt-4">
                  <div className="text-white font-bold">Bataille d'Alger</div>
                  <div className="text-white/60 text-xs mt-1">Chapitre 3 • Histoire</div>
                  <div className="mt-3 h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <motion.div className="h-full rounded-full bg-white/70"
                      animate={{ width: ["20%", "65%"] }}
                      transition={{ duration: 2, delay: 1 }} />
                  </div>
                </div>
              </div>
            </div>
            {/* Reflection cards */}
            {[
              { label: "Score", value: "2840", emoji: "🏆", x: -80, y: -60, delay: 0.5 },
              { label: "Niveau", value: "4ème AM", emoji: "📚", x: 60, y: -80, delay: 1 },
              { label: "Série", value: "12 jours", emoji: "🔥", x: -60, y: 60, delay: 1.5 },
            ].map((c) => (
              <motion.div key={c.label}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: c.delay + 0.5, type: "spring" }}
                style={{ position: "absolute", left: `calc(50% + ${c.x}px)`, top: `calc(50% + ${c.y}px)`, transform: "translate(-50%,-50%)" }}
                className="bg-white rounded-xl shadow-xl px-3 py-2 flex items-center gap-2 whitespace-nowrap border border-gray-100"
              >
                <span className="text-lg">{c.emoji}</span>
                <div>
                  <div className="text-[9px] text-gray-400 uppercase tracking-wide">{c.label}</div>
                  <div className="text-xs font-bold text-gray-800">{c.value}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Hero text */}
      <motion.div style={{ y: heroY, opacity: heroOp }} className="relative z-10 max-w-6xl mx-auto px-6 pt-20">
        <div className="max-w-xl">
          {/* LOGO ADDED TO FIRST SCREEN - Large square logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.8 }}
            className="mb-8"
          >
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 flex items-center justify-center shadow-lg overflow-hidden bg-white border border-gray-100">
                <img 
                  src={logoImage} 
                  alt="Plearn DZ Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="text-3xl font-black text-gray-900 block" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Plearn<span style={{ color: "#d21034" }}>DZ</span>
                </span>
                <span className="text-sm text-gray-500">Plateforme éducative algérienne</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-semibold border"
            style={{ background: "#006633/08", borderColor: "#006633/20", color: "#006633", background: "rgba(0,102,51,0.08)" }}
          >
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#006633" }}/>
            Plateforme éducative 100% algérienne
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.22,1,0.36,1] }}
            className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] mb-6"
            style={{ fontFamily: "'Playfair Display', serif", color: "#111" }}
          >
            Joue.{" "}
            <span style={{ color: "#006633" }}>Apprends.</span>
            {" "}
            <br />
            <span style={{ color: "#d21034" }}>Triomphe.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="text-lg text-gray-600 leading-relaxed mb-8 max-w-md"
          >
            Plearn DZ transforme le programme scolaire algérien en aventures interactives.
            Du primaire au baccalauréat — apprenez en jouant.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="flex flex-wrap gap-3"
          >
            {!user ? (
              <>
                <motion.button
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onAuthOpen("signup")}
                  className="px-8 py-4 rounded-2xl font-bold text-white text-base cursor-pointer"
                  style={{
                    background: "linear-gradient(135deg, #006633, #009944)",
                    boxShadow: "0 8px 24px rgba(0,102,51,0.35)"
                  }}
                >
                  Commencer gratuitement →
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onAuthOpen("login")}
                  className="px-8 py-4 rounded-2xl font-bold text-gray-700 text-base cursor-pointer border-2 border-gray-200 hover:border-gray-300 bg-white"
                >
                  Se connecter
                </motion.button>
              </>
            ) : (
              <motion.button
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-4 rounded-2xl font-bold text-white text-base cursor-pointer"
                style={{ background: "linear-gradient(135deg, #006633, #009944)", boxShadow: "0 8px 24px rgba(0,102,51,0.35)" }}
              >
                🎮 Aller au tableau de bord →
              </motion.button>
            )}
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex items-center gap-4 mt-8 text-sm text-gray-500"
          >
            <div className="flex -space-x-2">
              {["👨‍🎓","👩‍🎓","👦","👧","👩‍🏫"].map((e,i) => (
                <div key={i} className="w-7 h-7 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-sm">{e}</div>
              ))}
            </div>
            <span><strong className="text-gray-800">+10,000</strong> élèves actifs en Algérie</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-gray-400 tracking-widest uppercase">Découvrir</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border-2 border-gray-300 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 rounded-full bg-gray-400"/>
        </motion.div>
      </motion.div>
    </section>
  );
}

// ── STATS ─────────────────────────────────────────────────────────────────
function Stats() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: "10K+", label: "Élèves actifs", icon: "👨‍🎓", delay: 0 },
            { value: "48",   label: "Wilayas couvertes", icon: "📍", delay: 0.1 },
            { value: "200+", label: "Modules & jeux", icon: "🎮", delay: 0.2 },
            { value: "4.9★", label: "Note parents", icon: "⭐", delay: 0.3 },
          ].map((s) => <StatCard key={s.label} {...s} />)}
        </div>
      </div>
    </section>
  );
}

// ── ABOUT ─────────────────────────────────────────────────────────────────
function About() {
  return (
    <section id="à-propos" className="py-24 overflow-hidden" style={{ background: "#f7f7f5" }}>
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <Reveal delay={0}>
            <span className="text-sm font-bold uppercase tracking-widest" style={{ color: "#d21034" }}>Notre mission</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-4xl md:text-5xl font-black mt-3 leading-tight" style={{ fontFamily: "'Playfair Display', serif", color: "#111" }}>
              L'éducation algérienne,{" "}
              <span style={{ color: "#006633" }}>réinventée</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-gray-600 leading-relaxed mt-5 text-lg">
              Plearn DZ est née d'un constat simple : les élèves algériens méritent des outils
              pédagogiques aussi engageants que les jeux vidéo qu'ils adorent — mais alignés
              sur leur programme national.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="text-gray-600 leading-relaxed mt-3">
              En combinant la gamification, l'intelligence artificielle et une profonde
              compréhension du curriculum algérien, nous créons des expériences d'apprentissage
              qui transforment l'obligation scolaire en passion.
            </p>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { label: "Contenu aligné", desc: "Programme national (MEN)" },
                { label: "Trilingue", desc: "Arabe, Français, Tamazight" },
                { label: "Hors-ligne", desc: "Fonctionne sans connexion" },
                { label: "Gratuit", desc: "Accès de base pour tous" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-2">
                  <span style={{ color: "#006633", marginTop: 2 }}>✓</span>
                  <div>
                    <div className="font-semibold text-gray-800 text-sm">{item.label}</div>
                    <div className="text-gray-500 text-xs">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Visual */}
        <Reveal delay={0.2} direction="left">
          <div className="relative">
            <motion.div
              animate={{ rotate: [0, 2, 0, -2, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 rounded-3xl overflow-hidden shadow-2xl"
              style={{ background: "linear-gradient(145deg, #006633, #003d1f)", padding: 32 }}
            >
              <div className="text-center mb-6">
                <span className="text-5xl">🇩🇿</span>
                <div className="mt-3 text-white font-black text-xl" style={{ fontFamily: "'Playfair Display', serif" }}>Fait en Algérie</div>
                <div className="text-white/60 text-sm mt-1">Pour les élèves algériens</div>
              </div>
              <div className="space-y-3">
                {[
                  { subject: "Histoire", pct: 92, color: "#d21034" },
                  { subject: "Mathématiques", pct: 87, color: "#fbbf24" },
                  { subject: "Sciences", pct: 78, color: "#34d399" },
                ].map((s, i) => (
                  <div key={s.subject}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-white/80">{s.subject}</span>
                      <span className="text-white font-bold">{s.pct}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: s.color }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s.pct}%` }}
                        transition={{ duration: 1, delay: 0.2 + i * 0.15, ease: "easeOut" }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 text-center text-white/50 text-xs">Taux d'amélioration moyen</div>
            </motion.div>
            {/* Decorative */}
            <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full opacity-20" style={{ background: "#d21034", filter: "blur(20px)" }} />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full opacity-15" style={{ background: "#006633", filter: "blur(25px)" }} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ── FEATURES ──────────────────────────────────────────────────────────────
function Features() {
  return (
    <section id="fonctionnalités" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <Reveal>
            <span className="text-sm font-bold uppercase tracking-widest" style={{ color: "#006633" }}>Ce qu'on propose</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-4xl md:text-5xl font-black mt-3" style={{ fontFamily: "'Playfair Display', serif", color: "#111" }}>
              Des modules pour <span style={{ color: "#d21034" }}>chaque matière</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.07} direction="up">
              <motion.div
                whileHover={{ y: -6, scale: 1.01 }}
                className="group relative p-6 rounded-2xl border-2 bg-white cursor-default transition-all duration-300 overflow-hidden"
                style={{ borderColor: "transparent" }}
                onHoverStart={(e) => {
                  e.target.closest?.(".group")?.style && (e.target.closest(".group").style.borderColor = f.color + "40");
                }}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
                  style={{ background: `radial-gradient(circle at 20% 20%, ${f.color}06, transparent 70%)` }} />
                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                      style={{ background: `${f.color}12` }}>
                      {f.icon}
                    </div>
                    <span className="text-xs font-bold px-2 py-1 rounded-lg" style={{ background: `${f.color}12`, color: f.color }}>
                      {f.tag}
                    </span>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── LEVELS ────────────────────────────────────────────────────────────────
function Levels({ onAuthOpen }) {
  const { user } = useAuth();
  return (
    <section id="niveaux" className="py-24 overflow-hidden" style={{ background: "linear-gradient(180deg, #f0f7f3 0%, #fafaf8 100%)" }}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <Reveal>
            <span className="text-sm font-bold uppercase tracking-widest" style={{ color: "#d21034" }}>Tous les niveaux</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-4xl md:text-5xl font-black mt-3" style={{ fontFamily: "'Playfair Display', serif", color: "#111" }}>
              Du <span style={{ color: "#006633" }}>CP</span> au <span style={{ color: "#d21034" }}>BAC</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-gray-500 mt-3 max-w-md mx-auto">Chaque niveau dispose de son propre univers de jeu, adapté à l'âge et au programme officiel.</p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {LEVELS_PREVIEW.map((l, i) => (
            <motion.div
              key={l.id}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, type: "spring", stiffness: 160, damping: 18 }}
              whileHover={{ y: -8, scale: 1.03 }}
              className={`relative p-8 rounded-3xl bg-gradient-to-br ${l.bg} border-2 cursor-pointer group overflow-hidden`}
              style={{ borderColor: `${l.border}30` }}
              onClick={() => !user && onAuthOpen("signup")}
            >
              {/* Glow */}
              <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-20 transition-opacity group-hover:opacity-30"
                style={{ background: l.color, filter: "blur(30px)" }} />
              <div className="relative">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0], y: [0, -5, 0] }}
                  transition={{ duration: 4, delay: i * 1.2, repeat: Infinity, ease: "easeInOut" }}
                  className="text-5xl mb-4"
                >
                  {l.emoji}
                </motion.div>
                <h3 className="text-2xl font-black text-gray-900 mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{l.label}</h3>
                <div className="text-lg font-bold mb-2" style={{ color: l.color }}>{l.labelAr}</div>
                <div className="text-sm text-gray-500 mb-6">{l.years}</div>
                <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: l.color }}>
                  <span>Explorer</span>
                  <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>→</motion.span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── TESTIMONIALS ──────────────────────────────────────────────────────────
function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black" style={{ fontFamily: "'Playfair Display', serif", color: "#111" }}>
              Ce que disent nos <span style={{ color: "#006633" }}>élèves</span>
            </h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <div className="p-6 rounded-2xl border border-gray-100 bg-gray-50/50 hover:shadow-lg transition-shadow duration-300">
                <div className="text-3xl mb-4">{t.avatar}</div>
                <p className="text-gray-700 text-sm leading-relaxed mb-4 italic">"{t.text}"</p>
                <div>
                  <div className="font-bold text-gray-900 text-sm">{t.name}</div>
                  <div className="text-xs text-gray-400">{t.wilaya}, Algérie</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CTA BANNER ────────────────────────────────────────────────────────────
function CTABanner({ onAuthOpen }) {
  const { user } = useAuth();
  return (
    <section className="py-20 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #003d1f 0%, #006633 50%, #003d1f 100%)" }}>
      <FloatingOrb x={10} y={-20} size={400} color="#d21034" delay={0} duration={8} />
      <FloatingOrb x={80} y={50} size={350} color="#009944" delay={3} duration={10} />
      <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
        <Reveal>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Prêt à transformer l'apprentissage ?
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-white/70 text-lg mb-8">Rejoignez 10,000+ élèves algériens qui apprennent en jouant.</p>
        </Reveal>
        <Reveal delay={0.2}>
          {!user ? (
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onAuthOpen("signup")}
              className="px-10 py-4 rounded-2xl font-black text-[#006633] text-lg cursor-pointer"
              style={{ background: "white", boxShadow: "0 8px 32px rgba(0,0,0,0.2)" }}
            >
              🎮 Commencer gratuitement
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="px-10 py-4 rounded-2xl font-black text-[#006633] text-lg cursor-pointer"
              style={{ background: "white", boxShadow: "0 8px 32px rgba(0,0,0,0.2)" }}
            >
              🎮 Aller au tableau de bord
            </motion.button>
          )}
        </Reveal>
      </div>
    </section>
  );
}

// ── FOOTER ────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-white py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            {/* FOOTER LOGO - Square shape, no rounded corners */}
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 flex items-center justify-center overflow-hidden">
                <img 
                  src={logoImage} 
                  alt="Plearn DZ Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-2xl font-black" style={{ fontFamily: "'Playfair Display', serif" }}>
                Plearn<span style={{ color: "#d21034" }}>DZ</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              La première plateforme éducative gamifiée conçue spécifiquement pour les élèves algériens.
            </p>
            <div className="mt-4 flex gap-3">
              {["📧", "📱", "💬"].map((icon, i) => (
                <div key={i} className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer transition-colors text-sm">
                  {icon}
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="font-bold text-sm uppercase tracking-wide text-gray-300 mb-4">Plateforme</div>
            {["Fonctionnalités", "Niveaux", "Tarifs", "Blog"].map(item => (
              <div key={item} className="text-gray-500 text-sm mb-2 hover:text-white cursor-pointer transition-colors">{item}</div>
            ))}
          </div>
          <div>
            <div className="font-bold text-sm uppercase tracking-wide text-gray-300 mb-4">Contact</div>
            <div className="text-gray-500 text-sm mb-2">contact@plearndz.dz</div>
            <div className="text-gray-500 text-sm mb-2">Alger, Algérie 🇩🇿</div>
            <div className="mt-4 text-xs text-gray-600">
              Maquette hackathon — Moustghanem 2025
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-600">
          <span>© 2025 PlearnDZ. Tous droits réservés.</span>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#006633" }} />
            <span>Construit avec ❤️ en Algérie</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ── MAIN EXPORT ───────────────────────────────────────────────────────────
export default function LandingPage() {
  const [authOpen, setAuthOpen] = useState(false);

  return (
    <div className="font-sans antialiased" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <Navbar onAuthOpen={() => setAuthOpen(true)} />
      <Hero onAuthOpen={() => setAuthOpen(true)} />
      <Stats />
      <About />
      <Features />
      <Levels onAuthOpen={() => setAuthOpen(true)} />
      <Testimonials />
      <CTABanner onAuthOpen={() => setAuthOpen(true)} />
      <Footer />

      <AnimatePresence>
        {authOpen && <Auth onClose={() => setAuthOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}