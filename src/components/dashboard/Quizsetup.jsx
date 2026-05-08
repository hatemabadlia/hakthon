// QuizSetup.jsx
// ─────────────────────────────────────────────────────────────────────────────
// Plearn DZ — محاكاة الامتحان (Exam Simulation System)
// RTL Arabic · Glassmorphism · Framer Motion · Algeria Green/Red
// ─────────────────────────────────────────────────────────────────────────────
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useAnimation } from "framer-motion";

// ─── Design tokens ────────────────────────────────────────────────────────────
const G    = "#006633";
const R    = "#d21034";
const GOLD = "#c8a228";

// ─── Data ─────────────────────────────────────────────────────────────────────
const MODULES = [
  {
    id: "math",
    icon: "📐",
    name: "الرياضيات",
    sub: "جبر · هندسة · تحليل",
    color: G,
    glow: "rgba(0,102,51,0.35)",
    courses: [
      "الدوال العددية والحدية",
      "التفاضل والتكامل",
      "الأعداد المركبة",
      "الهندسة الفضائية",
      "الاحتمالات والإحصاء",
      "المتتاليات والتسلسلات",
      "حساب المثلثات",
      "نظرية الاقترانات",
    ],
  },
  {
    id: "physics",
    icon: "⚛️",
    name: "الفيزياء",
    sub: "ميكانيكا · كهرباء · بصريات",
    color: "#0369a1",
    glow: "rgba(3,105,161,0.35)",
    courses: [
      "الحركة الانتقالية للجملة",
      "ديناميكا الحركة الدورانية",
      "الكهرباء والمغناطيسية",
      "الموجات والبصريات",
      "الفيزياء النووية",
      "الظواهر الكهروضوئية",
      "التوافق الكهربائي",
      "الحركة التوافقية",
    ],
  },
  {
    id: "science",
    icon: "🧬",
    name: "علوم الطبيعة",
    sub: "أحياء · كيمياء · جيولوجيا",
    color: "#059669",
    glow: "rgba(5,150,105,0.35)",
    courses: [
      "الوراثة والجينات",
      "التوازن البيئي",
      "الجهاز العصبي والعضلي",
      "التكاثر والنمو",
      "الكيمياء العضوية",
      "التفاعلات الكيميائية",
      "الجيولوجيا الداخلية",
      "المناعة والصحة",
    ],
  },
  {
    id: "history",
    icon: "🏛️",
    name: "التاريخ والجغرافيا",
    sub: "ثورة · حضارة · جغرافيا",
    color: R,
    glow: "rgba(210,16,52,0.35)",
    courses: [
      "الثورة التحريرية الجزائرية",
      "الحرب العالمية الثانية",
      "الحركة الوطنية الجزائرية",
      "العلاقات الدولية المعاصرة",
      "الجغرافيا الاقتصادية",
      "التحولات السياسية العالمية",
      "الجزائر المستقلة",
      "المجال الجغرافي الجزائري",
    ],
  },
  {
    id: "arabic",
    icon: "📜",
    name: "اللغة العربية",
    sub: "نحو · أدب · نصوص",
    color: GOLD,
    glow: "rgba(200,162,40,0.35)",
    courses: [
      "النحو والصرف المتقدم",
      "الأدب الجزائري المعاصر",
      "الشعر الكلاسيكي والحديث",
      "البلاغة والأساليب",
      "تحليل النصوص الأدبية",
      "الكتابة الإبداعية والمقالة",
      "الأدب العربي القديم",
      "اللغويات التطبيقية",
    ],
  },
  {
    id: "philosophy",
    icon: "🔮",
    name: "الفلسفة",
    sub: "منطق · أخلاق · وجود",
    color: "#7c3aed",
    glow: "rgba(124,58,237,0.35)",
    courses: [
      "المنطق الصوري والرياضي",
      "الأخلاق والقيم",
      "نظرية المعرفة",
      "الفلسفة السياسية",
      "الوجود والوعي",
      "الفلسفة العلمية",
      "تاريخ الفلسفة الغربية",
      "الفلسفة الإسلامية",
    ],
  },
];

const SECTIONS = [
  { id: "3as", label: "السنة الثالثة ثانوي", short: "3 ث.ع" },
  { id: "2as", label: "السنة الثانية ثانوي", short: "2 ث.ع" },
  { id: "1as", label: "السنة الأولى ثانوي", short: "1 ث.ع" },
  { id: "4am", label: "السنة الرابعة متوسط", short: "4 م" },
  { id: "3am", label: "السنة الثالثة متوسط", short: "3 م" },
];

const Q_COUNTS = [10, 20, 30, 40];
const DURATIONS = [
  { value: 15,  label: "١٥ دقيقة",   icon: "⚡" },
  { value: 30,  label: "٣٠ دقيقة",   icon: "⏱️" },
  { value: 60,  label: "ساعة كاملة", icon: "🕐" },
  { value: 90,  label: "ساعة ونصف", icon: "🕑" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const toArabicNum = (n) =>
  String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);

// ─── Particle background ──────────────────────────────────────────────────────
function ParticleBg() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    let w = c.offsetWidth, h = c.offsetHeight;
    c.width = w; c.height = h;
    const dots = Array.from({ length: 60 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.5 + Math.random() * 1.5,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      col: Math.random() > 0.5 ? G : R,
      a: 0.1 + Math.random() * 0.2,
    }));
    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      dots.forEach(d => {
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0) d.x = w; if (d.x > w) d.x = 0;
        if (d.y < 0) d.y = h; if (d.y > h) d.y = 0;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = d.col + Math.floor(d.a * 255).toString(16).padStart(2,"0");
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    const onResize = () => {
      w = c.offsetWidth; h = c.offsetHeight;
      c.width = w; c.height = h;
    };
    window.addEventListener("resize", onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); };
  }, []);
  return (
    <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none" style={{ opacity: 0.6 }} />
  );
}

// ─── Step indicator ───────────────────────────────────────────────────────────
function StepBar({ step, total }) {
  const steps = [
    { icon: "📚", label: "المادة" },
    { icon: "📖", label: "الدرس" },
    { icon: "⚙️", label: "الإعدادات" },
    { icon: "🚀", label: "البدء" },
  ];
  return (
    <div className="flex items-center justify-center gap-0 mb-10 select-none">
      {steps.map((s, i) => {
        const done    = i < step;
        const current = i === step;
        return (
          <div key={i} className="flex items-center">
            <motion.div
              animate={{
                scale: current ? 1.12 : 1,
                background: done ? G : current ? G : "rgba(255,255,255,0.06)",
              }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className="flex flex-col items-center gap-1.5"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-lg border-2 transition-all duration-300"
                style={{
                  background: done ? G : current ? "rgba(0,102,51,0.15)" : "rgba(255,255,255,0.05)",
                  borderColor: done || current ? G : "rgba(255,255,255,0.1)",
                  boxShadow: current ? `0 0 20px ${G}50` : "none",
                }}
              >
                {done ? (
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }}>
                    ✓
                  </motion.span>
                ) : (
                  s.icon
                )}
              </div>
              <span className="text-[10px] font-bold tracking-wide"
                style={{ color: current ? G : done ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.25)" }}>
                {s.label}
              </span>
            </motion.div>
            {i < steps.length - 1 && (
              <div className="w-12 md:w-20 h-px mx-2 mb-5 transition-all duration-500"
                style={{ background: i < step ? G : "rgba(255,255,255,0.1)" }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Glass card ───────────────────────────────────────────────────────────────
function Glass({ children, className = "", style = {}, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`rounded-2xl border transition-all duration-300 ${className}`}
      style={{
        background: "rgba(255,255,255,0.06)",
        backdropFilter: "blur(20px)",
        borderColor: "rgba(255,255,255,0.10)",
        boxShadow: "0 4px 32px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.07)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ─── Section label ────────────────────────────────────────────────────────────
function SectionLabel({ children, icon }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className="w-8 h-8 rounded-xl flex items-center justify-center text-sm"
        style={{ background: `${G}20`, border: `1px solid ${G}30` }}>
        {icon}
      </div>
      <h3 className="text-sm font-bold text-white/70 uppercase tracking-[0.2em]">{children}</h3>
      <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.06)" }} />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// STEP 1 — Module Selection
// ═══════════════════════════════════════════════════════════════════════════════
function StepModule({ onSelect, selected }) {
  return (
    <motion.div
      key="step-module"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <SectionLabel icon="📚">اختر المادة الدراسية</SectionLabel>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {MODULES.map((mod, i) => {
          const isSelected = selected?.id === mod.id;
          return (
            <motion.button
              key={mod.id}
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: i * 0.06, type: "spring", stiffness: 280, damping: 24 }}
              whileHover={{ y: -5, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelect(mod)}
              className="relative p-5 rounded-2xl text-right cursor-pointer overflow-hidden group"
              style={{
                background: isSelected
                  ? `linear-gradient(135deg, ${mod.color}22, ${mod.color}10)`
                  : "rgba(255,255,255,0.04)",
                border: `2px solid ${isSelected ? mod.color : "rgba(255,255,255,0.08)"}`,
                boxShadow: isSelected ? `0 0 30px ${mod.glow}, 0 8px 32px rgba(0,0,0,0.3)` : "none",
              }}
            >
              {/* Glow bg */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `radial-gradient(circle at 30% 30%, ${mod.color}12, transparent 70%)` }}
              />

              {/* Selected checkmark */}
              <AnimatePresence>
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute top-3 left-3 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: mod.color }}
                  >
                    ✓
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="relative">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-3"
                  style={{ background: `${mod.color}18` }}
                >
                  {mod.icon}
                </div>
                <div className="text-base font-black text-white mb-0.5"
                  style={{ fontFamily: "'Cairo', 'Amiri', sans-serif" }}>
                  {mod.name}
                </div>
                <div className="text-xs text-white/40 font-medium">{mod.sub}</div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// STEP 2 — Course Selection
// ═══════════════════════════════════════════════════════════════════════════════
function StepCourse({ module, onSelect, selected }) {
  return (
    <motion.div
      key="step-course"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Module header */}
      <div className="flex items-center gap-3 mb-6 p-4 rounded-2xl"
        style={{ background: `${module.color}12`, border: `1px solid ${module.color}25` }}>
        <span className="text-3xl">{module.icon}</span>
        <div>
          <div className="text-xs text-white/40 uppercase tracking-widest">المادة المختارة</div>
          <div className="text-lg font-black text-white" style={{ fontFamily: "'Cairo', sans-serif" }}>
            {module.name}
          </div>
        </div>
      </div>

      <SectionLabel icon="📖">اختر الدرس أو الوحدة</SectionLabel>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {module.courses.map((course, i) => {
          const isSelected = selected === course;
          return (
            <motion.button
              key={course}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05, type: "spring", stiffness: 260 }}
              whileHover={{ x: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect(course)}
              className="flex items-center justify-between gap-3 p-4 rounded-xl text-right cursor-pointer transition-all duration-200"
              style={{
                background: isSelected ? `${module.color}18` : "rgba(255,255,255,0.04)",
                border: `1.5px solid ${isSelected ? module.color : "rgba(255,255,255,0.07)"}`,
                boxShadow: isSelected ? `0 0 20px ${module.glow}` : "none",
              }}
            >
              <AnimatePresence>
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                    className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0"
                    style={{ background: module.color }}
                  >
                    ✓
                  </motion.div>
                )}
              </AnimatePresence>
              <div className="flex items-center gap-3 flex-1">
                <span className="text-sm text-white/80 font-bold" style={{ fontFamily: "'Cairo', sans-serif" }}>
                  {course}
                </span>
              </div>
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center text-xs flex-shrink-0"
                style={{ background: `${module.color}15` }}
              >
                📌
              </div>
            </motion.button>
          );
        })}

        {/* All courses option */}
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: module.courses.length * 0.05, type: "spring" }}
          whileHover={{ x: -4 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelect("كل الدروس")}
          className="flex items-center justify-between gap-3 p-4 rounded-xl text-right cursor-pointer md:col-span-2"
          style={{
            background: selected === "كل الدروس" ? `${GOLD}18` : "rgba(255,255,255,0.03)",
            border: `1.5px dashed ${selected === "كل الدروس" ? GOLD : "rgba(255,255,255,0.12)"}`,
          }}
        >
          <span className="text-sm font-black text-white/70" style={{ fontFamily: "'Cairo', sans-serif" }}>
            ⭐ كل الدروس — امتحان شامل
          </span>
        </motion.button>
      </div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// STEP 3 — Settings
// ═══════════════════════════════════════════════════════════════════════════════
function StepSettings({ settings, onChange }) {
  const { qCount, section, timerEnabled, duration } = settings;

  return (
    <motion.div
      key="step-settings"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-8"
    >
      {/* Question count */}
      <div>
        <SectionLabel icon="🔢">عدد الأسئلة</SectionLabel>
        <div className="grid grid-cols-4 gap-3">
          {Q_COUNTS.map(n => (
            <motion.button
              key={n}
              whileHover={{ scale: 1.06, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onChange("qCount", n)}
              className="py-4 rounded-2xl font-black text-center cursor-pointer transition-all duration-200 relative overflow-hidden"
              style={{
                background: qCount === n ? `linear-gradient(135deg, ${G}, #009944)` : "rgba(255,255,255,0.05)",
                border: `2px solid ${qCount === n ? G : "rgba(255,255,255,0.08)"}`,
                boxShadow: qCount === n ? `0 6px 24px ${G}50` : "none",
              }}
            >
              {qCount === n && (
                <motion.div
                  layoutId="q-active"
                  className="absolute inset-0 rounded-2xl"
                  style={{ background: `linear-gradient(135deg, ${G}40, transparent)` }}
                />
              )}
              <div className="relative">
                <div className="text-2xl font-black text-white" style={{ fontFamily: "'Cairo', sans-serif" }}>
                  {toArabicNum(n)}
                </div>
                <div className="text-[10px] text-white/50 tracking-wide">سؤال</div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Custom slider */}
        <div className="mt-4 px-1">
          <input
            type="range"
            min={5}
            max={50}
            step={5}
            value={qCount}
            onChange={e => onChange("qCount", Number(e.target.value))}
            className="w-full h-2 rounded-full appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to left, rgba(255,255,255,0.1) ${100 - (qCount / 50) * 100}%, ${G} ${100 - (qCount / 50) * 100}%)`,
              accentColor: G,
            }}
          />
          <div className="flex justify-between text-xs text-white/30 mt-2" style={{ fontFamily: "'Cairo', sans-serif" }}>
            <span>٥</span>
            <span className="text-white/60 font-bold">{toArabicNum(qCount)} سؤال</span>
            <span>٥٠</span>
          </div>
        </div>
      </div>

      {/* Section / Level */}
      <div>
        <SectionLabel icon="🎓">المستوى الدراسي</SectionLabel>
        <div className="flex flex-wrap gap-2">
          {SECTIONS.map(sec => (
            <motion.button
              key={sec.id}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onChange("section", sec.id)}
              className="px-4 py-2.5 rounded-xl font-bold text-sm cursor-pointer transition-all duration-200"
              style={{
                background: section === sec.id ? G : "rgba(255,255,255,0.05)",
                border: `1.5px solid ${section === sec.id ? G : "rgba(255,255,255,0.1)"}`,
                color: section === sec.id ? "white" : "rgba(255,255,255,0.55)",
                boxShadow: section === sec.id ? `0 4px 18px ${G}45` : "none",
                fontFamily: "'Cairo', sans-serif",
              }}
            >
              {sec.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Timer */}
      <div>
        <SectionLabel icon="⏳">المؤقت الزمني</SectionLabel>

        {/* Toggle */}
        <div className="flex items-center justify-between p-4 rounded-xl mb-4"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <div>
            <div className="font-black text-white text-sm" style={{ fontFamily: "'Cairo', sans-serif" }}>
              تفعيل المؤقت
            </div>
            <div className="text-xs text-white/40 mt-0.5">محاكاة ضغط الوقت الحقيقي</div>
          </div>
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => onChange("timerEnabled", !timerEnabled)}
            className="relative w-14 h-7 rounded-full cursor-pointer flex-shrink-0"
            style={{
              background: timerEnabled ? `linear-gradient(135deg, ${R}, #ff2244)` : "rgba(255,255,255,0.1)",
              boxShadow: timerEnabled ? `0 0 18px ${R}60` : "none",
            }}
          >
            <motion.div
              animate={{ x: timerEnabled ? 28 : 4 }}
              transition={{ type: "spring", stiffness: 400, damping: 28 }}
              className="absolute top-1 w-5 h-5 rounded-full bg-white shadow-md"
            />
          </motion.button>
        </div>

        {/* Duration */}
        <AnimatePresence>
          {timerEnabled && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {DURATIONS.map(d => (
                  <motion.button
                    key={d.value}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onChange("duration", d.value)}
                    className="py-4 px-2 rounded-xl text-center cursor-pointer transition-all duration-200"
                    style={{
                      background: duration === d.value ? `linear-gradient(135deg, ${R}, #ff2244)` : "rgba(255,255,255,0.05)",
                      border: `2px solid ${duration === d.value ? R : "rgba(255,255,255,0.08)"}`,
                      boxShadow: duration === d.value ? `0 6px 24px ${R}45` : "none",
                    }}
                  >
                    <div className="text-xl mb-1">{d.icon}</div>
                    <div className="text-xs font-black text-white" style={{ fontFamily: "'Cairo', sans-serif" }}>
                      {d.label}
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* Urgency warning */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-2 mt-3 px-4 py-3 rounded-xl"
                style={{ background: `${R}10`, border: `1px solid ${R}25` }}
              >
                <span className="text-lg">⚠️</span>
                <p className="text-xs font-medium" style={{ color: `${R}cc`, fontFamily: "'Cairo', sans-serif" }}>
                  بعد انتهاء الوقت سيتم إنهاء الامتحان تلقائياً وتصحيح ما أُجيب عليه
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// STEP 4 — Summary + Launch
// ═══════════════════════════════════════════════════════════════════════════════
function StepLaunch({ state, onStart, onBack }) {
  const mod     = state.module;
  const section = SECTIONS.find(s => s.id === state.settings.section);
  const dur     = DURATIONS.find(d => d.value === state.settings.duration);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setPulse(p => !p), 1200);
    return () => clearInterval(t);
  }, []);

  const rows = [
    { icon: mod?.icon,  label: "المادة",      val: mod?.name },
    { icon: "📖",        label: "الدرس",       val: state.course },
    { icon: "🎓",        label: "المستوى",     val: section?.label || "—" },
    { icon: "🔢",        label: "الأسئلة",     val: `${toArabicNum(state.settings.qCount)} سؤال` },
    { icon: "⏱️",        label: "الوقت",       val: state.settings.timerEnabled ? (dur?.label || "—") : "بدون مؤقت" },
  ];

  return (
    <motion.div
      key="step-launch"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center gap-8"
    >
      {/* Summary card */}
      <div className="w-full max-w-lg">
        <div className="text-center mb-6">
          <motion.div
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-5xl mb-2"
          >
            {mod?.icon}
          </motion.div>
          <h2 className="text-2xl font-black text-white" style={{ fontFamily: "'Cairo', sans-serif" }}>
            ملخص الامتحان
          </h2>
          <p className="text-white/40 text-sm mt-1" style={{ fontFamily: "'Cairo', sans-serif" }}>
            راجع الإعدادات قبل البدء
          </p>
        </div>

        <Glass className="overflow-hidden">
          {rows.map((row, i) => (
            <motion.div
              key={row.label}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex items-center justify-between px-5 py-4 border-b last:border-b-0"
              style={{ borderColor: "rgba(255,255,255,0.06)" }}
            >
              <span className="text-sm font-black text-white" style={{ fontFamily: "'Cairo', sans-serif" }}>
                {row.val}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-white/35" style={{ fontFamily: "'Cairo', sans-serif" }}>
                  {row.label}
                </span>
                <span className="text-lg">{row.icon}</span>
              </div>
            </motion.div>
          ))}
        </Glass>
      </div>

      {/* Estimated score & difficulty indicator */}
      <div className="flex gap-4 w-full max-w-lg">
        <Glass className="flex-1 p-4 text-center">
          <div className="text-2xl mb-1">📊</div>
          <div className="text-lg font-black text-white" style={{ fontFamily: "'Cairo', sans-serif" }}>
            {toArabicNum(state.settings.qCount * 2)} نقطة
          </div>
          <div className="text-xs text-white/35 mt-0.5" style={{ fontFamily: "'Cairo', sans-serif" }}>
            مجموع العلامات
          </div>
        </Glass>
        <Glass className="flex-1 p-4 text-center">
          <div className="text-2xl mb-1">⚡</div>
          <div className="text-lg font-black text-white" style={{ fontFamily: "'Cairo', sans-serif" }}>
            {state.settings.timerEnabled
              ? `${toArabicNum(Math.round((state.settings.duration * 60) / state.settings.qCount))} ثا`
              : "بلا حد"}
          </div>
          <div className="text-xs text-white/35 mt-0.5" style={{ fontFamily: "'Cairo', sans-serif" }}>
            {state.settings.timerEnabled ? "لكل سؤال تقريباً" : "لكل سؤال"}
          </div>
        </Glass>
        <Glass className="flex-1 p-4 text-center">
          <div className="text-2xl mb-1">🏆</div>
          <div className="text-lg font-black" style={{ color: G, fontFamily: "'Cairo', sans-serif" }}>
            {toArabicNum(Math.round(state.settings.qCount * 0.6))}
          </div>
          <div className="text-xs text-white/35 mt-0.5" style={{ fontFamily: "'Cairo', sans-serif" }}>
            للنجاح
          </div>
        </Glass>
      </div>

      {/* Launch button */}
      <div className="flex flex-col items-center gap-4 w-full max-w-sm">
        <motion.button
          whileHover={{ scale: 1.04, y: -3 }}
          whileTap={{ scale: 0.97 }}
          onClick={onStart}
          className="relative w-full py-5 rounded-2xl font-black text-xl text-white cursor-pointer overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${G} 0%, #009944 50%, ${G} 100%)`,
            boxShadow: `0 0 ${pulse ? "50px" : "28px"} ${G}${pulse ? "80" : "50"}, 0 12px 40px rgba(0,0,0,0.4)`,
            transition: "box-shadow 1.2s ease",
            backgroundSize: "200% 100%",
            fontFamily: "'Cairo', sans-serif",
          }}
          animate={{
            backgroundPosition: pulse ? "right center" : "left center",
          }}
        >
          {/* Shine sweep */}
          <motion.div
            className="absolute inset-0 opacity-20"
            style={{ background: "linear-gradient(105deg, transparent 30%, white, transparent 70%)" }}
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
          />
          <span className="relative flex items-center justify-center gap-3">
            <span>ابدأ المحاكاة</span>
            <motion.span
              animate={{ x: [0, -4, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              🚀
            </motion.span>
          </span>
        </motion.button>

        <motion.button
          whileHover={{ opacity: 0.8 }}
          whileTap={{ scale: 0.97 }}
          onClick={onBack}
          className="text-sm text-white/35 hover:text-white/60 transition-colors cursor-pointer"
          style={{ fontFamily: "'Cairo', sans-serif" }}
        >
          ← تعديل الإعدادات
        </motion.button>
      </div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// EXAM SIMULATION SCREEN
// ═══════════════════════════════════════════════════════════════════════════════
const DUMMY_QUESTIONS = {
  math: [
    { q: "احسب نهاية الدالة عند اللانهاية: lim(x→∞) (3x² + 2x) / (x² - 5)", choices: ["٣", "صفر", "+∞", "−∞"], ans: 0 },
    { q: "إذا كانت f(x) = x³ − 3x² + 2، أوجد f'(x)", choices: ["3x² − 6x", "3x² − 3", "x² − 6x", "3x − 6"], ans: 0 },
    { q: "ما قيمة التكامل: ∫₀¹ (2x + 1) dx ؟", choices: ["٢", "٣", "١", "٤"], ans: 0 },
  ],
  history: [
    { q: "في أي تاريخ انطلقت الثورة التحريرية الجزائرية؟", choices: ["١ نوفمبر ١٩٥٤", "٥ جويلية ١٩٦٢", "٨ ماي ١٩٤٥", "٢٠ أوت ١٩٥٦"], ans: 0 },
    { q: "ما هو مؤتمر الصومام؟", choices: ["مؤتمر ٢٠ أوت ١٩٥٦ لتنظيم الثورة", "بداية الثورة", "اتفاقية إيفيان", "اجتماع الحكومة"], ans: 0 },
  ],
  physics: [
    { q: "جسم كتلته ٢ كغ يتحرك بسرعة ١٠ م/ث، ما طاقته الحركية؟", choices: ["١٠٠ جول", "٢٠ جول", "٢٠٠ جول", "٥٠ جول"], ans: 0 },
    { q: "ما قانون حفظ الطاقة الميكانيكية؟", choices: ["Ec + Ep = ثابت", "E = mc²", "F = ma", "P = F.v"], ans: 0 },
  ],
};

function ExamScreen({ state, onFinish }) {
  const mod      = state.module;
  const qs       = DUMMY_QUESTIONS[mod.id] || DUMMY_QUESTIONS.math;
  const totalQs  = Math.min(state.settings.qCount, qs.length * 3); // repeat pool
  const allQs    = Array.from({ length: totalQs }, (_, i) => qs[i % qs.length]);

  const [idx, setIdx]         = useState(0);
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [answers, setAnswers]   = useState([]);
  const [timeLeft, setTimeLeft] = useState(state.settings.timerEnabled ? state.settings.duration * 60 : null);

  useEffect(() => {
    if (!state.settings.timerEnabled || timeLeft === null || timeLeft <= 0) return;
    const t = setInterval(() => setTimeLeft(s => {
      if (s <= 1) { clearInterval(t); onFinish(answers, allQs); return 0; }
      return s - 1;
    }), 1000);
    return () => clearInterval(t);
  }, [state.settings.timerEnabled, timeLeft]);

  const current = allQs[idx];
  const pct     = ((idx) / allQs.length) * 100;

  const handleAnswer = (i) => {
    if (revealed) return;
    setSelected(i);
    setRevealed(true);
  };

  const handleNext = () => {
    setAnswers(prev => [...prev, { q: current.q, selected, correct: current.ans, isCorrect: selected === current.ans }]);
    if (idx >= allQs.length - 1) { onFinish([...answers, { isCorrect: selected === current.ans }], allQs); return; }
    setIdx(i => i + 1);
    setSelected(null);
    setRevealed(false);
  };

  const mm = timeLeft !== null ? String(Math.floor(timeLeft / 60)).padStart(2, "0") : "--";
  const ss = timeLeft !== null ? String(timeLeft % 60).padStart(2, "0") : "--";
  const timeUrgent = timeLeft !== null && timeLeft < 120;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.22,1,0.36,1] }}
      className="min-h-screen flex flex-col"
      style={{ direction: "rtl" }}
    >
      {/* Top bar */}
      <div className="sticky top-0 z-10 px-4 md:px-8 py-4 flex items-center gap-4"
        style={{ background: "rgba(5,8,18,0.95)", backdropFilter: "blur(16px)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        
        <div className="flex items-center gap-2">
          <span className="text-xl">{mod.icon}</span>
          <span className="font-black text-white text-sm" style={{ fontFamily: "'Cairo', sans-serif" }}>{mod.name}</span>
        </div>

        {/* Progress */}
        <div className="flex-1">
          <div className="h-2 rounded-full bg-white/10 overflow-hidden">
            <motion.div className="h-full rounded-full"
              style={{ background: `linear-gradient(90deg, ${G}, #34d399)` }}
              animate={{ width: `${pct}%` }} transition={{ duration: 0.4 }} />
          </div>
          <div className="flex justify-between text-[10px] text-white/30 mt-1" style={{ fontFamily: "'Cairo', sans-serif" }}>
            <span>السؤال {toArabicNum(idx + 1)} من {toArabicNum(allQs.length)}</span>
            <span>{Math.round(pct)}٪</span>
          </div>
        </div>

        {/* Timer */}
        {state.settings.timerEnabled && (
          <motion.div
            animate={{ scale: timeUrgent ? [1, 1.05, 1] : 1 }}
            transition={{ duration: 0.5, repeat: timeUrgent ? Infinity : 0 }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono font-black text-base"
            style={{
              background: timeUrgent ? `${R}20` : "rgba(255,255,255,0.07)",
              border: `1px solid ${timeUrgent ? R : "rgba(255,255,255,0.1)"}`,
              color: timeUrgent ? R : "white",
            }}
          >
            ⏱ {mm}:{ss}
          </motion.div>
        )}
      </div>

      {/* Question area */}
      <div className="flex-1 flex items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.35, ease: [0.22,1,0.36,1] }}
            >
              {/* Question */}
              <Glass className="p-6 mb-5">
                <div className="text-xs text-white/35 uppercase tracking-widest mb-3 flex items-center gap-2" style={{ fontFamily: "'Cairo', sans-serif" }}>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold"
                    style={{ background: `${mod.color}20`, color: mod.color }}>
                    سؤال {toArabicNum(idx + 1)}
                  </span>
                </div>
                <p className="text-lg md:text-xl font-bold text-white leading-relaxed"
                  style={{ fontFamily: "'Cairo', sans-serif" }}>
                  {current.q}
                </p>
              </Glass>

              {/* Choices */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {current.choices.map((ch, i) => {
                  const letters = ["أ", "ب", "ج", "د"];
                  let bg = "rgba(255,255,255,0.04)";
                  let border = "rgba(255,255,255,0.08)";
                  let tc = "rgba(255,255,255,0.75)";
                  if (revealed) {
                    if (i === current.ans) { bg = `${G}22`; border = G; tc = "#5dff9a"; }
                    else if (i === selected) { bg = `${R}20`; border = R; tc = "#ff8888"; }
                  } else if (selected === i) { bg = `${mod.color}18`; border = mod.color; tc = "white"; }

                  return (
                    <motion.button
                      key={i}
                      whileHover={!revealed ? { scale: 1.02, x: -3 } : {}}
                      whileTap={!revealed ? { scale: 0.98 } : {}}
                      onClick={() => handleAnswer(i)}
                      disabled={revealed}
                      className="flex items-center gap-3 p-4 rounded-xl text-right cursor-pointer transition-all duration-200"
                      style={{ background: bg, border: `1.5px solid ${border}`, color: tc }}
                    >
                      <span className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black flex-shrink-0"
                        style={{ background: "rgba(255,255,255,0.07)", fontFamily: "'Cairo', sans-serif" }}>
                        {letters[i]}
                      </span>
                      <span className="font-bold text-sm flex-1" style={{ fontFamily: "'Cairo', sans-serif" }}>
                        {ch}
                      </span>
                      {revealed && i === current.ans && <span>✅</span>}
                      {revealed && i === selected && i !== current.ans && <span>❌</span>}
                    </motion.button>
                  );
                })}
              </div>

              {/* Next */}
              <AnimatePresence>
                {revealed && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-5 flex justify-center"
                  >
                    <motion.button
                      whileHover={{ scale: 1.04, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={handleNext}
                      className="px-10 py-3.5 rounded-xl font-black text-white cursor-pointer"
                      style={{
                        background: `linear-gradient(135deg, ${G}, #009944)`,
                        boxShadow: `0 6px 22px ${G}45`,
                        fontFamily: "'Cairo', sans-serif",
                      }}
                    >
                      {idx >= allQs.length - 1 ? "إنهاء الامتحان 🏁" : "السؤال التالي ←"}
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// RESULTS SCREEN
// ═══════════════════════════════════════════════════════════════════════════════
function ResultsScreen({ answers, totalQs, state, onRetry, onBack }) {
  const correct = answers.filter(a => a.isCorrect).length;
  const pct     = Math.round((correct / answers.length) * 100) || 0;
  const passed  = pct >= 50;

  const grade =
    pct >= 90 ? { label: "ممتاز", color: "#06d6a0", icon: "🏆" } :
    pct >= 75 ? { label: "جيد جداً", color: G,       icon: "⭐" } :
    pct >= 60 ? { label: "جيد",     color: GOLD,     icon: "👍" } :
    pct >= 50 ? { label: "مقبول",   color: "#f4a261",icon: "📈" } :
                { label: "راسب",    color: R,        icon: "📚" };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.22,1,0.36,1] }}
      className="flex flex-col items-center gap-8 py-8"
      style={{ direction: "rtl" }}
    >
      {/* Score ring */}
      <div className="relative flex items-center justify-center w-48 h-48">
        <svg width="192" height="192" className="-rotate-90">
          <circle cx="96" cy="96" r="80" stroke="rgba(255,255,255,0.07)" strokeWidth="14" fill="none"/>
          <motion.circle cx="96" cy="96" r="80"
            stroke={grade.color} strokeWidth="14" fill="none"
            strokeLinecap="round"
            strokeDasharray={2 * Math.PI * 80}
            initial={{ strokeDashoffset: 2 * Math.PI * 80 }}
            animate={{ strokeDashoffset: 2 * Math.PI * 80 * (1 - pct / 100) }}
            transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
            style={{ filter: `drop-shadow(0 0 12px ${grade.color}80)` }}
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <div className="text-4xl mb-1">{grade.icon}</div>
          <div className="text-3xl font-black text-white" style={{ fontFamily: "'Cairo', sans-serif" }}>
            {toArabicNum(pct)}٪
          </div>
          <div className="text-xs font-bold mt-0.5" style={{ color: grade.color, fontFamily: "'Cairo', sans-serif" }}>
            {grade.label}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 w-full max-w-md">
        {[
          { label: "صحيح",   val: toArabicNum(correct),                   icon:"✅", color: "#06d6a0" },
          { label: "خطأ",    val: toArabicNum(answers.length - correct),  icon:"❌", color: R },
          { label: "النسبة", val: `${toArabicNum(pct)}٪`,                 icon:"📊", color: grade.color },
        ].map(s => (
          <Glass key={s.label} className="p-4 text-center">
            <div className="text-xl mb-1">{s.icon}</div>
            <div className="text-xl font-black" style={{ color: s.color, fontFamily: "'Cairo', sans-serif" }}>
              {s.val}
            </div>
            <div className="text-xs text-white/35" style={{ fontFamily: "'Cairo', sans-serif" }}>{s.label}</div>
          </Glass>
        ))}
      </div>

      {/* Action buttons */}
      <div className="flex flex-col gap-3 w-full max-w-xs">
        <motion.button
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
          onClick={onRetry}
          className="py-4 rounded-xl font-black text-white cursor-pointer"
          style={{
            background: `linear-gradient(135deg, ${G}, #009944)`,
            boxShadow: `0 6px 22px ${G}45`,
            fontFamily: "'Cairo', sans-serif",
          }}
        >
          🔄 إعادة الامتحان
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onBack}
          className="py-4 rounded-xl font-bold cursor-pointer"
          style={{
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "rgba(255,255,255,0.65)",
            fontFamily: "'Cairo', sans-serif",
          }}
        >
          ← اختيار امتحان آخر
        </motion.button>
      </div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════════════════
export default function QuizSetup() {
  const [step, setStep] = useState(0);
  const [screen, setScreen] = useState("setup"); // setup | exam | results

  const [module, setModule]   = useState(null);
  const [course, setCourse]   = useState(null);
  const [settings, setSettings] = useState({
    qCount: 20,
    section: "3as",
    timerEnabled: false,
    duration: 30,
  });
  const [examResults, setExamResults] = useState(null);

  const handleSetting = (key, val) => setSettings(prev => ({ ...prev, [key]: val }));

  const canProceed = [
    !!module,
    !!course,
    !!settings.section,
    true,
  ][step];

  const handleStart = () => setScreen("exam");

  const handleFinish = (answers, totalQs) => {
    setExamResults({ answers, totalQs });
    setScreen("results");
  };

  const handleReset = () => {
    setStep(0);
    setModule(null);
    setCourse(null);
    setSettings({ qCount: 20, section: "3as", timerEnabled: false, duration: 30 });
    setExamResults(null);
    setScreen("setup");
  };

  // Full-screen exam
  if (screen === "exam") {
    return (
      <div className="fixed inset-0 z-50" style={{ background: "#050812", direction: "rtl" }}>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap" />
        <ExamScreen
          state={{ module, course, settings }}
          onFinish={handleFinish}
        />
      </div>
    );
  }

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{ background: "linear-gradient(160deg, #050812 0%, #0a1020 50%, #050810 100%)", direction: "rtl" }}
    >
      {/* Fonts */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&family=Tajawal:wght@400;500;700;900&display=swap" />

      {/* Particle bg */}
      <ParticleBg />

      {/* Decorative orbs */}
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full opacity-10 pointer-events-none"
        style={{ background: G, filter: "blur(80px)", transform: "translate(-50%,-50%)" }} />
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full opacity-8 pointer-events-none"
        style={{ background: R, filter: "blur(80px)", transform: "translate(40%,40%)" }} />

      {/* Grid pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: `linear-gradient(${G} 1px, transparent 1px), linear-gradient(90deg, ${G} 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }} />

      {/* Results overlay */}
      <AnimatePresence>
        {screen === "results" && examResults && (
          <div className="fixed inset-0 z-40 flex items-center justify-center p-4"
            style={{ background: "rgba(5,8,18,0.97)", backdropFilter: "blur(12px)" }}>
            <ResultsScreen
              answers={examResults.answers}
              totalQs={examResults.totalQs}
              state={{ module, course, settings }}
              onRetry={handleStart}
              onBack={handleReset}
            />
          </div>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-8 py-10 md:py-14">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22,1,0.36,1] }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4 text-xs font-bold uppercase tracking-widest"
            style={{ background: `${G}18`, border: `1px solid ${G}30`, color: G, fontFamily: "'Cairo', sans-serif" }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: G }} />
            محاكاة الامتحانات — Plearn DZ
          </div>

          <h1 className="text-3xl md:text-5xl font-black text-white leading-tight mb-3"
            style={{ fontFamily: "'Cairo', sans-serif", letterSpacing: "-0.02em" }}>
            اختبر نفسك{" "}
            <span style={{
              background: `linear-gradient(135deg, ${G}, #34d399)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>
              قبل الامتحان
            </span>
          </h1>
          <p className="text-white/40 text-base max-w-md mx-auto"
            style={{ fontFamily: "'Tajawal', sans-serif", lineHeight: 1.8 }}>
            اختر مادتك، حدد الدرس، واضبط إعداداتك لمحاكاة امتحان حقيقي
          </p>
        </motion.div>

        {/* Step bar */}
        <StepBar step={step} total={4} />

        {/* Step content */}
        <Glass className="p-6 md:p-8 relative overflow-hidden">
          {/* Subtle inner glow */}
          {module && (
            <div className="absolute top-0 right-0 w-64 h-64 opacity-10 pointer-events-none"
              style={{ background: module.color, filter: "blur(60px)", transform: "translate(30%,-30%)" }} />
          )}

          <div className="relative">
            <AnimatePresence mode="wait">
              {step === 0 && (
                <StepModule key="mod" selected={module} onSelect={m => { setModule(m); setCourse(null); }} />
              )}
              {step === 1 && module && (
                <StepCourse key="course" module={module} selected={course} onSelect={setCourse} />
              )}
              {step === 2 && (
                <StepSettings key="settings" settings={settings} onChange={handleSetting} />
              )}
              {step === 3 && (
                <StepLaunch
                  key="launch"
                  state={{ module, course, settings }}
                  onStart={handleStart}
                  onBack={() => setStep(2)}
                />
              )}
            </AnimatePresence>
          </div>
        </Glass>

        {/* Navigation */}
        {step < 3 && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex items-center justify-between mt-6"
          >
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setStep(s => Math.max(0, s - 1))}
              disabled={step === 0}
              className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold transition-all disabled:opacity-20 disabled:cursor-not-allowed cursor-pointer"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "rgba(255,255,255,0.65)",
                fontFamily: "'Cairo', sans-serif",
              }}
            >
              ← رجوع
            </motion.button>

            <span className="text-white/25 text-xs" style={{ fontFamily: "'Cairo', sans-serif" }}>
              الخطوة {toArabicNum(step + 1)} من ٤
            </span>

            <motion.button
              whileHover={canProceed ? { scale: 1.04, y: -1 } : {}}
              whileTap={canProceed ? { scale: 0.97 } : {}}
              onClick={() => canProceed && setStep(s => Math.min(3, s + 1))}
              disabled={!canProceed}
              className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-black text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              style={{
                background: canProceed ? `linear-gradient(135deg, ${G}, #009944)` : "rgba(255,255,255,0.06)",
                boxShadow: canProceed ? `0 4px 18px ${G}45` : "none",
                fontFamily: "'Cairo', sans-serif",
              }}
            >
              {step === 2 ? "مراجعة وبدء →" : "التالي →"}
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
}