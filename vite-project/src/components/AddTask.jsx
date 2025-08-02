import React from "react";
import { motion } from "framer-motion";

export default function AddTask({ text, setText, priority, setPriority, onAdd }) {
  return (
    <div className="flex gap-2">
      <input
        type="text"
        placeholder="Ajouter une tâche"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="flex-1 border rounded-lg p-2 text-gray-900 font-bold"
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="border rounded-lg p-2"
      >
        <option value="Urgent">Urgent</option>
        <option value="Moyenne">Moyenne</option>
        <option value="Basse">Basse</option>
      </select>

      <motion.button
        onClick={onAdd}
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.05 }}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
      >
        Ajouter
      </motion.button>
    </div>
  );
}
