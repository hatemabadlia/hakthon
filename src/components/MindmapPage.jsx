// src/pages/MindmapPage.jsx
// ─────────────────────────────────────────────────────────────────────────────
// Plearn DZ — Premium Mind Map Generator (v2)
// ─────────────────────────────────────────────────────────────────────────────
import { useState, useRef, useCallback, useEffect, useMemo } from "react";
import { motion, AnimatePresence, useAnimation } from "framer-motion";
import { Transformer } from "markmap-lib";
import { Markmap } from "markmap-view";

// ─── Constants ────────────────────────────────────────────────────────────────
const G = "#006633";
const R = "#d21034";
const GRADIENT = `linear-gradient(135deg, ${G} 0%, #009944 100%)`;
const API_KEY = "AIzaSyDy6FTjLCZj26pG8qyHKHwD_xDTI71X0cI";
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${API_KEY}`;

const SYSTEM_PROMPT = `You are an expert educational content summarizer for "Plearn DZ", an Algerian gamified learning platform.
Your ONLY task: convert lesson text (Arabic or French) into rich Markdown for a markmap mind map.

STRICT OUTPUT RULES — violating ANY rule causes failure:
1. Output ONLY raw Markdown. No code blocks, no backticks, no greetings, no explanations.
2. Use # for the central topic (exactly ONE).
3. Use ## for main branches (4–7 max). Prefix each with a relevant emoji.
4. Use ### for sub-branches. Prefix with a different emoji.
5. Use - for leaf facts, definitions, dates, formulas.
6. Wrap key terms in **bold**. Use *italic* for Arabic transliterations.
7. Keep facts concise — max 12 words per bullet.
8. Preserve all dates, names, formulas accurately.
9. The output must be valid markmap-parseable Markdown.

EXAMPLE:
# الثورة الجزائرية
## 📅 التسلسل الزمني
### 🔥 اندلاع الثورة
- **1 نوفمبر 1954** — انطلاق المقاومة المسلحة
- **هجمات التوسانت الأحمر** — 70 عملية متزامنة
## 🧠 الأسباب
- **الاستعمار الفرنسي** دام **132 سنة**
- مجزرة *سطيف* 1945 — 45,000 شهيد

Now generate the mind map for the lesson text below.`;

// ─── Transformer (singleton) ─────────────────────────────────────────────────
const transformer = new Transformer();

// ─── Markmap Colors ───────────────────────────────────────────────────────────
const NODE_COLORS = [G, R, "#0077cc", "#7c3aed", "#b45309", "#0e7490", "#be123c", "#166534"];

// ─── Custom markmap CSS injected into the SVG ────────────────────────────────
function getMarkmapCSS(uid) {
  return `
    #${uid} { font-family: 'Lexend', 'DM Sans', sans-serif; }
    #${uid} .markmap-node-circle {
      stroke-width: 3px;
      fill: white;
      r: 7;
      transition: r 0.2s ease;
    }
    #${uid} .markmap-node-circle:hover { r: 10; }
    #${uid} .markmap-node > path.markmap-link { stroke-opacity: 0.35; stroke-width: 1.8px; }
    #${uid} .markmap-node text {
      font-size: 13.5px;
      font-weight: 500;
      fill: #1e293b;
    }
    #${uid} .markmap-node[data-depth="0"] text {
      font-size: 18px;
      font-weight: 800;
      fill: ${G};
      letter-spacing: -0.3px;
    }
    #${uid} .markmap-node[data-depth="1"] text {
      font-size: 14.5px;
      font-weight: 700;
    }
    #${uid} .markmap-node[data-depth="1"] .markmap-node-circle {
      stroke: ${R};
      fill: ${R}15;
    }
    #${uid} .markmap-node[data-depth="2"] .markmap-node-circle {
      stroke: ${G};
      fill: ${G}10;
    }
    #${uid} .markmap-node[data-depth="3"] .markmap-node-circle {
      stroke: #94a3b8;
      fill: #f1f5f9;
    }
    #${uid} .markmap-node > g { cursor: pointer; }
    #${uid} .markmap-node > g:hover > text { fill: ${G}; }
  `;
}

// ─── Render helper ────────────────────────────────────────────────────────────
function buildMindmap(svgEl, markdown) {
  if (!svgEl || !markdown.trim()) return null;
  const { root } = transformer.transform(markdown);
  svgEl.innerHTML = "";
  const uid = "mm" + Math.random().toString(36).slice(2, 8);
  svgEl.id = uid;

  // Inject style
  const style = document.createElementNS("http://www.w3.org/2000/svg", "style");
  style.textContent = getMarkmapCSS(uid);
  svgEl.appendChild(style);

  const mm = Markmap.create(
    svgEl,
    {
      autoFit: true,
      color: (node) => NODE_COLORS[node.depth % NODE_COLORS.length],
      duration: 600,
      maxWidth: 260,
      paddingX: 20,
    },
    root
  );
  return mm;
}

// ─── PNG export ───────────────────────────────────────────────────────────────
async function exportPNG(svgEl) {
  if (!svgEl) return;
  const svgData = new XMLSerializer().serializeToString(svgEl);
  const svgBlob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(svgBlob);
  const img = new Image();
  img.onload = () => {
    const scale = 2;
    const canvas = document.createElement("canvas");
    canvas.width = svgEl.clientWidth * scale;
    canvas.height = svgEl.clientHeight * scale;
    const ctx = canvas.getContext("2d");
    ctx.scale(scale, scale);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0);
    const a = document.createElement("a");
    a.download = "plearn-mindmap.png";
    a.href = canvas.toDataURL("image/png");
    a.click();
    URL.revokeObjectURL(url);
  };
  img.src = url;
}

function exportSVG(svgEl) {
  if (!svgEl) return;
  const data = new XMLSerializer().serializeToString(svgEl);
  const blob = new Blob([data], { type: "image/svg+xml" });
  const a = document.createElement("a");
  a.download = "plearn-mindmap.svg";
  a.href = URL.createObjectURL(blob);
  a.click();
}

// ─── AI Scanning animation ────────────────────────────────────────────────────
const SCAN_STEPS = [
  { icon: "🔍", label: "Analyse du texte…",         pct: 15 },
  { icon: "🧩", label: "Extraction des concepts…",   pct: 35 },
  { icon: "🌿", label: "Construction des branches…", pct: 60 },
  { icon: "✨", label: "Finalisation de la carte…",  pct: 85 },
  { icon: "🗺️", label: "Rendu en cours…",            pct: 97 },
];

function AIScanner({ active }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!active) { setStep(0); return; }
    const timers = SCAN_STEPS.map((_, i) =>
      setTimeout(() => setStep(i), i * 900)
    );
    return () => timers.forEach(clearTimeout);
  }, [active]);

  const current = SCAN_STEPS[step];

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 flex flex-col items-center justify-center z-20"
          style={{ background: "rgba(255,255,255,0.95)", backdropFilter: "blur(8px)" }}
        >
          {/* Pulsing rings */}
          <div className="relative flex items-center justify-center mb-8">
            {[0,1,2].map(i => (
              <motion.div key={i}
                className="absolute rounded-full border-2"
                style={{ borderColor: i === 0 ? G : i === 1 ? R : G + "40" }}
                animate={{ scale: [1, 2.2, 1], opacity: [0.7, 0, 0.7] }}
                transition={{ duration: 2.4, delay: i * 0.7, repeat: Infinity, ease: "easeOut" }}
                initial={{ width: 60, height: 60 }}
              />
            ))}
            <motion.div
              className="relative w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-xl z-10"
              style={{ background: GRADIENT }}
              animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.08, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              🧠
            </motion.div>
          </div>

          {/* Step label */}
          <AnimatePresence mode="wait">
            <motion.div key={step}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-center gap-2 mb-6"
            >
              <span className="text-xl">{current.icon}</span>
              <span className="text-sm font-semibold text-gray-700" style={{ fontFamily: "'Lexend', sans-serif" }}>
                {current.label}
              </span>
            </motion.div>
          </AnimatePresence>

          {/* Progress bar */}
          <div className="w-56 h-1.5 rounded-full bg-gray-100 overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: GRADIENT }}
              animate={{ width: `${current.pct}%` }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          </div>
          <p className="text-xs text-gray-400 mt-2 font-mono">{current.pct}%</p>

          {/* Scanning dots */}
          <div className="flex gap-1.5 mt-6">
            {[0,1,2,3].map(i => (
              <motion.div key={i}
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: G }}
                animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.3, 0.8] }}
                transition={{ duration: 1.2, delay: i * 0.2, repeat: Infinity }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Toolbar button ───────────────────────────────────────────────────────────
function ToolBtn({ icon, label, onClick, disabled, accent }) {
  return (
    <motion.button
      whileHover={{ scale: 1.06, y: -1 }}
      whileTap={{ scale: 0.94 }}
      onClick={onClick}
      disabled={disabled}
      title={label}
      className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed select-none"
      style={accent
        ? { background: GRADIENT, color: "white", boxShadow: `0 3px 12px ${G}30` }
        : { background: "rgba(255,255,255,0.7)", color: "#374151", border: "1px solid rgba(0,0,0,0.08)", backdropFilter: "blur(8px)" }}
    >
      <span className="text-sm">{icon}</span>
      <span className="hidden sm:inline">{label}</span>
    </motion.button>
  );
}

// ─── Mobile toggle tab ────────────────────────────────────────────────────────
function MobileTab({ active, children, onClick }) {
  return (
    <button onClick={onClick}
      className="flex-1 py-2.5 text-sm font-semibold transition-all cursor-pointer relative"
      style={{ color: active ? G : "#94a3b8" }}
    >
      {children}
      {active && (
        <motion.div layoutId="tab-indicator"
          className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
          style={{ background: GRADIENT }} />
      )}
    </button>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function MindmapPage() {
  const [lessonText, setLessonText]     = useState("");
  const [markdown, setMarkdown]         = useState("");
  const [loading, setLoading]           = useState(false);
  const [error, setError]               = useState("");
  const [mobileView, setMobileView]     = useState("input"); // "input" | "map"
  const [showMarkdown, setShowMarkdown] = useState(false);
  const [exported, setExported]         = useState("");

  const svgRef = useRef(null);
  const mmRef  = useRef(null);

  // ── Generate ────────────────────────────────────────────────────────────────
  const handleGenerate = useCallback(async () => {
    if (!lessonText.trim()) { setError("Collez d'abord le texte de la leçon."); return; }
    setLoading(true); setError(""); setMarkdown("");

    try {
      const res = await fetch(GEMINI_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents: [{ parts: [{ text: lessonText }] }],
          generationConfig: { temperature: 0.4, maxOutputTokens: 2048 },
        }),
      });

      if (!res.ok) throw new Error(`API ${res.status}`);
      const data = await res.json();
      const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
      if (!raw) throw new Error("Empty response");

      // Strip possible code fences
      const cleaned = raw.replace(/^```[\w]*\n?/, "").replace(/\n?```$/, "").trim();
      setMarkdown(cleaned);
      setMobileView("map");
    } catch (e) {
      setError(`Erreur: ${e.message}. Vérifiez la clé API et réessayez.`);
    } finally {
      setLoading(false);
    }
  }, [lessonText]);

  // ── Render markmap ──────────────────────────────────────────────────────────
  useEffect(() => {
    if (!markdown || !svgRef.current) return;
    // Small RAF to ensure DOM is ready
    requestAnimationFrame(() => {
      mmRef.current = buildMindmap(svgRef.current, markdown);
    });
  }, [markdown]);

  // ── Controls ────────────────────────────────────────────────────────────────
  const zoomIn    = () => mmRef.current?.rescale(1.3);
  const zoomOut   = () => mmRef.current?.rescale(0.77);
  const resetZoom = () => mmRef.current?.fit();

  const handleExport = async (type) => {
    if (type === "png") { await exportPNG(svgRef.current); }
    else                { exportSVG(svgRef.current); }
    setExported(type);
    setTimeout(() => setExported(""), 2000);
  };

  const hasMM = !!markdown;

  return (
    <>
      {/* Google Font */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700;800;900&family=DM+Mono:wght@400;500&display=swap');

        .mm-grid-bg {
          background-color: #f8faf8;
          background-image:
            linear-gradient(rgba(0,102,51,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,102,51,0.06) 1px, transparent 1px);
          background-size: 32px 32px;
        }

        .glass-panel {
          background: rgba(255,255,255,0.72);
          backdrop-filter: blur(18px) saturate(160%);
          -webkit-backdrop-filter: blur(18px) saturate(160%);
          border: 1px solid rgba(255,255,255,0.55);
          box-shadow: 0 8px 32px rgba(0,0,0,0.07), 0 1px 2px rgba(0,0,0,0.04);
        }

        .glass-dark {
          background: rgba(15,30,20,0.82);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border: 1px solid rgba(0,102,51,0.25);
        }

        .textarea-field {
          font-family: 'Lexend', sans-serif;
          font-size: 13.5px;
          line-height: 1.75;
          caret-color: #006633;
        }
        .textarea-field::placeholder { color: #b0bec5; }
        .textarea-field:focus { outline: none; border-color: #006633 !important; box-shadow: 0 0 0 3px rgba(0,102,51,0.1); }

        .markmap-node circle, .markmap-node path { transition: all 0.25s ease; }

        .scan-ring { position: absolute; border-radius: 50%; pointer-events: none; }

        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .shimmer-text {
          background: linear-gradient(90deg, #006633 0%, #d21034 30%, #009944 60%, #006633 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 3s linear infinite;
        }
      `}</style>

      <div className="min-h-screen mm-grid-bg" style={{ fontFamily: "'Lexend', sans-serif" }}>

        {/* ── Header ────────────────────────────────────────────────────────── */}
        <motion.header
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 22 }}
          className="sticky top-0 z-40 glass-panel"
        >
          {/* Accent bar */}
          <div className="h-[3px] w-full" style={{ background: `linear-gradient(90deg, ${G}, ${R}, ${G})` }} />

          <div className="max-w-7xl mx-auto px-5 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                className="w-10 h-10 rounded-2xl flex items-center justify-center text-xl text-white shadow-lg flex-shrink-0"
                style={{ background: GRADIENT }}
              >
                🧠
              </motion.div>
              <div>
                <h1 className="text-xl font-black leading-none" style={{ letterSpacing: "-0.5px" }}>
                  <span style={{ color: "#1e293b" }}>Plearn</span>
                  <span style={{ color: R }}>DZ</span>
                  <span className="ml-2 text-[11px] font-semibold px-2 py-0.5 rounded-full align-middle"
                    style={{ background: `${G}18`, color: G, border: `1px solid ${G}30` }}>
                    Mind Map AI
                  </span>
                </h1>
                <p className="text-[11px] text-gray-400 mt-0.5 font-light">Transformez vos leçons en cartes mentales interactives</p>
              </div>
            </div>

            {/* Desktop status */}
            {hasMM && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold"
                style={{ background: `${G}12`, color: G, border: `1px solid ${G}25` }}
              >
                <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: G }} />
                Carte générée
              </motion.div>
            )}
          </div>
        </motion.header>

        {/* ── Mobile tabs ───────────────────────────────────────────────────── */}
        <div className="lg:hidden glass-panel border-x-0 border-t-0 sticky top-[57px] z-30">
          <div className="max-w-7xl mx-auto px-5 flex border-b border-gray-100">
            <MobileTab active={mobileView === "input"} onClick={() => setMobileView("input")}>
              📝 Leçon
            </MobileTab>
            <MobileTab active={mobileView === "map"} onClick={() => setMobileView("map")}>
              🗺️ Carte{hasMM ? " ✓" : ""}
            </MobileTab>
          </div>
        </div>

        {/* ── Main layout ───────────────────────────────────────────────────── */}
        <main className="max-w-7xl mx-auto px-4 lg:px-6 py-6 lg:py-8 flex flex-col lg:flex-row gap-6">

          {/* ── LEFT PANEL ────────────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={`lg:w-[420px] flex-shrink-0 flex flex-col gap-4 ${mobileView === "map" ? "hidden lg:flex" : "flex"}`}
          >
            {/* Input card */}
            <div className="glass-panel rounded-3xl overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100/60">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center text-base"
                    style={{ background: `${G}15` }}>
                    📚
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-gray-800">Texte de la leçon</h2>
                    <p className="text-[11px] text-gray-400">Arabe · Français · Tamazight</p>
                  </div>
                  {lessonText && (
                    <motion.span initial={{ opacity:0 }} animate={{ opacity:1 }}
                      className="ml-auto text-[10px] px-2 py-0.5 rounded-full font-mono"
                      style={{ background: "#f1f5f9", color: "#64748b" }}>
                      {lessonText.length} chars
                    </motion.span>
                  )}
                </div>
              </div>

              <div className="p-4">
                <textarea
                  value={lessonText}
                  onChange={e => { setLessonText(e.target.value); setError(""); }}
                  placeholder={"Collez ici le texte complet de votre leçon…\n\nEx: الثورة الجزائرية أو La Révolution Algérienne…"}
                  rows={12}
                  className="textarea-field w-full p-4 rounded-2xl border-2 bg-gray-50/60 text-gray-800 resize-none transition-all"
                  style={{ borderColor: "#e8ecef", lineHeight: "1.75" }}
                />

                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity:0, y:-6 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
                      className="mt-3 flex items-start gap-2 px-3 py-2.5 rounded-xl text-xs"
                      style={{ background: `${R}0D`, border: `1px solid ${R}20`, color: R }}
                    >
                      <span className="text-sm flex-shrink-0">⚠</span>
                      <span>{error}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.button
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleGenerate}
                  disabled={loading || !lessonText.trim()}
                  className="mt-4 w-full py-3.5 rounded-2xl font-bold text-sm text-white relative overflow-hidden cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 transition-all"
                  style={{ background: GRADIENT, boxShadow: `0 4px 20px ${G}35` }}
                >
                  <AnimatePresence mode="wait">
                    {loading ? (
                      <motion.span key="loading" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
                        className="flex items-center justify-center gap-2">
                        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                        </svg>
                        IA en cours…
                      </motion.span>
                    ) : (
                      <motion.span key="idle" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
                        className="flex items-center justify-center gap-2">
                        ✨ Générer la Mind Map
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>
            </div>

            {/* Markdown preview */}
            <AnimatePresence>
              {markdown && (
                <motion.div
                  initial={{ opacity:0, height:0 }}
                  animate={{ opacity:1, height:"auto" }}
                  exit={{ opacity:0, height:0 }}
                  className="glass-panel rounded-3xl overflow-hidden"
                >
                  <button
                    onClick={() => setShowMarkdown(v => !v)}
                    className="w-full flex items-center justify-between px-5 py-3.5 text-sm cursor-pointer hover:bg-gray-50/50 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <span>📝</span>
                      <span className="font-semibold text-gray-700">Markdown généré</span>
                    </div>
                    <motion.span animate={{ rotate: showMarkdown ? 180 : 0 }} className="text-gray-400 text-xs">▼</motion.span>
                  </button>
                  <AnimatePresence>
                    {showMarkdown && (
                      <motion.div
                        initial={{ height:0 }} animate={{ height:"auto" }} exit={{ height:0 }}
                        className="overflow-hidden border-t border-gray-100/60"
                      >
                        <pre className="p-4 text-[11px] leading-relaxed font-mono text-gray-500 bg-gray-50/50 overflow-auto max-h-52 whitespace-pre-wrap">
                          {markdown}
                        </pre>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Tips card */}
            <AnimatePresence>
              {!markdown && !loading && (
                <motion.div
                  initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
                  className="glass-panel rounded-3xl p-5"
                >
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Astuces</p>
                  <div className="space-y-2.5">
                    {[
                      ["🇩🇿", "Fonctionne en arabe, français et darija"],
                      ["📄", "Plus le texte est long, plus la carte est riche"],
                      ["🖱️", "Zoomez et faites glisser la carte interactive"],
                      ["💾", "Exportez en PNG ou SVG pour réviser hors-ligne"],
                    ].map(([ic, txt]) => (
                      <div key={txt} className="flex items-start gap-2 text-xs text-gray-500">
                        <span className="flex-shrink-0">{ic}</span>
                        <span>{txt}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* ── RIGHT: Mind Map canvas ────────────────────────────────────── */}
          <motion.div
            initial={{ opacity:0, x:24 }}
            animate={{ opacity:1, x:0 }}
            transition={{ duration:0.5, delay:0.08, ease:[0.22,1,0.36,1] }}
            className={`flex-1 flex flex-col gap-3 ${mobileView === "input" ? "hidden lg:flex" : "flex"}`}
          >
            {/* Map card */}
            <div className="glass-panel rounded-3xl overflow-hidden flex flex-col"
              style={{ minHeight: "520px", height: "calc(100vh - 200px)", maxHeight: "800px" }}>

              {/* Map toolbar */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100/60 bg-white/30 flex-shrink-0">
                <div className="flex items-center gap-2">
                  <span className="text-base">🗺️</span>
                  <span className="text-sm font-semibold text-gray-700">Carte Mentale Interactive</span>
                  {hasMM && (
                    <motion.span initial={{ opacity:0 }} animate={{ opacity:1 }}
                      className="text-[10px] px-1.5 py-0.5 rounded-md font-semibold"
                      style={{ background:`${G}15`, color:G }}>
                      Interactif
                    </motion.span>
                  )}
                </div>

                {/* Zoom controls */}
                <div className="flex items-center gap-1.5">
                  <ToolBtn icon="−" label="Zoom −" onClick={zoomOut} disabled={!hasMM} />
                  <ToolBtn icon="⊕" label="Réinitialiser" onClick={resetZoom} disabled={!hasMM} />
                  <ToolBtn icon="+" label="Zoom +" onClick={zoomIn} disabled={!hasMM} />
                  <div className="w-px h-5 bg-gray-200 mx-0.5" />
                  <ToolBtn icon="🖼️" label="PNG" onClick={() => handleExport("png")} disabled={!hasMM}
                    accent={exported==="png"} />
                  <ToolBtn icon="📐" label="SVG" onClick={() => handleExport("svg")} disabled={!hasMM}
                    accent={exported==="svg"} />
                </div>
              </div>

              {/* Canvas */}
              <div className="flex-1 relative mm-grid-bg overflow-hidden rounded-b-3xl">
                {/* AI Scanner overlay */}
                <AIScanner active={loading} />

                {/* Empty state */}
                <AnimatePresence>
                  {!hasMM && !loading && (
                    <motion.div
                      initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0, scale:0.95 }}
                      className="absolute inset-0 flex flex-col items-center justify-center gap-4 select-none pointer-events-none"
                    >
                      <motion.div
                        animate={{ y:[0,-12,0] }}
                        transition={{ duration:3, repeat:Infinity, ease:"easeInOut" }}
                        className="text-6xl"
                      >
                        🧠
                      </motion.div>
                      <div className="text-center">
                        <p className="shimmer-text text-lg font-black">Mind Map AI</p>
                        <p className="text-sm text-gray-400 mt-1">Collez une leçon et cliquez sur Générer</p>
                      </div>
                      <div className="flex gap-2 mt-2">
                        {[G, R, G].map((c, i) => (
                          <motion.div key={i}
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ background: c }}
                            animate={{ opacity:[0.3,1,0.3] }}
                            transition={{ duration:1.4, delay:i*0.3, repeat:Infinity }}
                          />
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Markmap SVG */}
                <AnimatePresence>
                  {hasMM && (
                    <motion.div
                      key="mindmap"
                      initial={{ opacity:0, scale:0.96 }}
                      animate={{ opacity:1, scale:1 }}
                      exit={{ opacity:0 }}
                      transition={{ duration:0.55, ease:[0.22,1,0.36,1] }}
                      className="absolute inset-0"
                    >
                      <svg
                        ref={svgRef}
                        className="w-full h-full"
                        style={{ minHeight:"100%", cursor:"grab" }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Export success hint */}
            <AnimatePresence>
              {exported && (
                <motion.div
                  initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-8 }}
                  className="text-center text-xs font-semibold py-2 rounded-xl"
                  style={{ background:`${G}12`, color:G }}
                >
                  ✓ Exporté en {exported.toUpperCase()} — vérifiez vos téléchargements
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </main>
      </div>
    </>
  );
}