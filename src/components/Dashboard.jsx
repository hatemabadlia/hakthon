// src/components/Dashboard.jsx
// ─────────────────────────────────────────────────────────────────────────────
// Plearn DZ — Main Dashboard with Sidebar + React Router Outlet
// ─────────────────────────────────────────────────────────────────────────────
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Outlet, useLocation, useNavigate, NavLink } from "react-router-dom";
import { useAuth } from "../firebase/AuthContext";
// ─── Color tokens ─────────────────────────────────────────────────────────────
const GREEN = "#006633";
const RED   = "#d21034";

// ─── Nav items ────────────────────────────────────────────────────────────────
const NAV = [
  { id: "home",        path: "",              label: "Accueil",      labelAr: "الرئيسية",   emoji: "🏠",  color: GREEN },
  { id: "games",       path: "games",         label: "Jeux 3D",      labelAr: "ألعاب",      emoji: "🏰",  color: RED,   empty: true },
  { id: "quiz",        path: "quiz",          label: "Quiz",         labelAr: "اختبارات",   emoji: "⚡",  color: RED,   empty: true },
  { id: "mindmap",     path: "mindmap",       label: "Mindmap",      labelAr: "خريطة ذهنية",emoji: "🧠",  color: GREEN },
  { id: "pomodoro",    path: "pomodoro",      label: "Pomodoro",     labelAr: "بومودورو",    emoji: "🍅",  color: RED   },
  { id: "leaderboard", path: "leaderboard",   label: "Classement",   labelAr: "ترتيب",      emoji: "🏆",  color: GREEN },
  { id: "todo",        path: "todo",          label: "Todo",         labelAr: "مهامي",      emoji: "✅",  color: RED   },
  { id: "profile",     path: "profile",       label: "Profil",       labelAr: "ملفي",       emoji: "👤",  color: GREEN },
];

// ─── Floating orb ────────────────────────────────────────────────────────────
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

// ─── Glass card ────────────────────────────────────────────────────────────────
export function GlassCard({ children, className = "", style = {} }) {
  return (
    <div
      className={`rounded-2xl border border-white/60 backdrop-blur-md bg-white/70 shadow-lg ${className}`}
      style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.07)", ...style }}
    >
      {children}
    </div>
  );
}

// ─── Sidebar Nav Item ──────────────────────────────────────────────────────────
function SidebarItem({ item, isActive, onClick }) {
  return (
    <motion.button
      whileHover={{ x: 3 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-200 cursor-pointer group relative"
      style={{ background: isActive ? `${item.color}12` : "transparent" }}
    >
      {isActive && (
        <motion.div
          layoutId="activeBar"
          className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-full"
          style={{ background: item.color }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />
      )}
      <motion.span
        whileHover={{ scale: 1.2, rotate: 5 }}
        transition={{ type: "spring", stiffness: 400 }}
        className="text-xl w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ background: isActive ? `${item.color}18` : "transparent" }}
      >
        {item.emoji}
      </motion.span>
      <div className="min-w-0">
        <div className="text-sm font-bold whitespace-nowrap transition-colors"
          style={{ color: isActive ? item.color : "#4b5563" }}>
          {item.label}
        </div>
        <div className="text-[10px] text-gray-300 font-medium">{item.labelAr}</div>
      </div>
      {item.empty && (
        <span className="ml-auto text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-gray-100 text-gray-400">
          Bientôt
        </span>
      )}
    </motion.button>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ── MAIN DASHBOARD ────────────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════
export default function Dashboard() {
  const { user, profile } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  // Determine active nav from URL path
  const currentPath = location.pathname.replace("/dashboard", "").replace(/^\//, "");
  const activeItem = NAV.find(n => n.path === currentPath) || NAV[0];

  const handleNav = (path) => {
    navigate(`/dashboard/${path}`);
    if (window.innerWidth < 1024) {
    setCollapsed(true);
  }
  };

  return (
    <div className="min-h-screen font-sans antialiased" style={{ background: "#f5f5f2", fontFamily: "'DM Sans', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=DM+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

      {/* Mobile overlay */}
      <AnimatePresence>
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-20 lg:hidden"
            onClick={() => setCollapsed(true)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ x: collapsed ? -240 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
        className="fixed left-0 top-0 bottom-0 z-30 w-[240px] flex flex-col overflow-hidden lg:translate-x-0"
        style={{
          background: "rgba(255,255,255,0.88)",
          backdropFilter: "blur(20px)",
          borderRight: "1px solid rgba(255,255,255,0.6)",
          boxShadow: "4px 0 24px rgba(0,0,0,0.06)",
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-5 py-5 border-b border-gray-100/60">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg shadow-sm"
            style={{ background: `linear-gradient(135deg, ${GREEN}, #009944)` }}>🎮</div>
          <span className="text-xl font-black text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
            سند<span style={{ color: RED }}></span>
          </span>
          <button
            onClick={() => setCollapsed(true)}
            className="ml-auto text-gray-300 hover:text-gray-500 transition-colors cursor-pointer text-lg lg:hidden"
          >
            ✕
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04, type: "spring" }}
            >
              <SidebarItem
                item={item}
                isActive={activeItem.id === item.id}
                onClick={() => handleNav(item.path)}
              />
            </motion.div>
          ))}
        </nav>

        {/* Bottom user */}
        <div className="px-3 py-4 border-t border-gray-100/60">
          <div className="flex items-center gap-2.5 p-3 rounded-xl bg-gray-50/60">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-black"
              style={{ background: `linear-gradient(135deg, ${GREEN}, #009944)` }}>
              {(user?.displayName || "A")[0]}
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold text-gray-800 truncate">{user?.displayName || "Ahmed"}</div>
              <div className="text-[10px] text-gray-400">{profile?.educationYear} · #7 🏆</div>
            </div>
          </div>
        </div>
      </motion.aside>

      {/* Mobile topbar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-20 flex items-center justify-between px-4 py-3"
        style={{ background: "rgba(255,255,255,0.90)", backdropFilter: "blur(16px)", borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
        <button onClick={() => setCollapsed(false)} className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center cursor-pointer">
          <span className="text-lg">☰</span>
        </button>
        <span className="font-black text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
          Plearn<span style={{ color: RED }}>DZ</span>
        </span>
        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-black"
          style={{ background: `linear-gradient(135deg, ${GREEN}, #009944)` }}>
          {(user?.displayName || "A")[0]}
        </div>
      </div>

      {/* Main content */}
      <main className="lg:ml-[240px] min-h-screen">
        <div className="max-w-5xl mx-auto px-4 md:px-8 pt-20 lg:pt-10 pb-12">
          {/* Page header */}
          <div className="mb-6 flex items-center gap-3">
            <span className="text-2xl">{activeItem?.emoji}</span>
            <div>
              <h1 className="text-xl font-black text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                {activeItem?.label}
              </h1>
              <p className="text-xs text-gray-400">{activeItem?.labelAr}</p>
            </div>
          </div>

          {/* ── THIS IS THE KEY: Outlet renders the child route ── */}
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -12, filter: "blur(2px)" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}