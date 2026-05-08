// src/components/dashboard/TodoView.jsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "../Dashboard";

const GREEN = "#006633";
const RED   = "#d21034";

export default function TodoView() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Réviser l'histoire de l'Algérie (Ch.3)", done: false, color: RED },
    { id: 2, text: "Faire 10 exercices de maths", done: false, color: GREEN },
    { id: 3, text: "Lire le chapitre 5 de SVT", done: true, color: GREEN },
    { id: 4, text: "Préparer l'exposé sur Tamazight", done: false, color: RED },
  ]);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (!input.trim()) return;
    setTasks(t => [...t, { id: Date.now(), text: input.trim(), done: false, color: GREEN }]);
    setInput("");
  };

  const toggle = (id) => setTasks(t => t.map(task => task.id === id ? { ...task, done: !task.done } : task));
  const remove = (id) => setTasks(t => t.filter(task => task.id !== id));

  const done = tasks.filter(t => t.done).length;
  const pct = tasks.length ? (done / tasks.length) * 100 : 0;

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-black text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>✅ Mes Tâches</h1>
        <span className="text-sm font-bold text-gray-500">{done}/{tasks.length}</span>
      </div>

      <GlassCard className="p-4">
        <div className="flex justify-between text-xs text-gray-400 mb-2">
          <span>Progression du jour</span>
          <span style={{ color: GREEN }}>{Math.round(pct)}%</span>
        </div>
        <div className="h-2.5 rounded-full bg-gray-100 overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: `linear-gradient(90deg, ${GREEN}, #34d399)` }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </GlassCard>

      <div className="flex gap-2">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && addTask()}
          placeholder="Nouvelle tâche…"
          className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-100 bg-white/80 text-sm text-gray-900 focus:outline-none focus:border-[#006633] placeholder-gray-300 transition-all"
        />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          onClick={addTask}
          className="px-5 py-3 rounded-xl font-bold text-white cursor-pointer"
          style={{ background: `linear-gradient(135deg, ${GREEN}, #009944)` }}
        >
          +
        </motion.button>
      </div>

      <GlassCard className="p-2 space-y-1">
        <AnimatePresence>
          {tasks.map(task => (
            <motion.div
              key={task.id}
              layout
              initial={{ opacity: 0, x: -10, height: 0 }}
              animate={{ opacity: 1, x: 0, height: "auto" }}
              exit={{ opacity: 0, x: 10, height: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="flex items-center gap-3 p-3 rounded-xl group hover:bg-white/60 transition-all"
            >
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={() => toggle(task.id)}
                className="w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 cursor-pointer transition-all"
                style={{
                  borderColor: task.done ? task.color : "#d1d5db",
                  background: task.done ? task.color : "white",
                }}
              >
                {task.done && <span className="text-white text-[10px] font-bold">✓</span>}
              </motion.button>
              <span className={`flex-1 text-sm text-gray-800 transition-all ${task.done ? "line-through text-gray-400" : ""}`}>
                {task.text}
              </span>
              <button
                onClick={() => remove(task.id)}
                className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-400 transition-all text-lg cursor-pointer"
              >
                ×
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
        {tasks.length === 0 && (
          <div className="text-center py-10 text-gray-300 text-4xl">🎉</div>
        )}
      </GlassCard>
    </div>
  );
}