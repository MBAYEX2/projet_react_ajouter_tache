import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import TaskItem from "./TaskItem";

export default function TaskList({
  todos,
  selectedIds,
  toggleSelection,
  onDelete,
  toggleAll
}) {
  const allSelected = todos.length > 0 && selectedIds.length === todos.length;

  return (
    <div className="mt-4">
      {/* Checkbox Tout sélectionner */}
      <div className="flex items-center mb-2">
        <input
          type="checkbox"
          checked={allSelected}
          onChange={(e) => toggleAll(e.target.checked)}
          className="mr-2"
        />
        <label className="font-semibold select-none cursor-pointer text-gray-900">
          Tout sélectionner
        </label>
      </div>

      {/* Liste avec animation */}
      <AnimatePresence>
        {todos.map((todo) => (
          <motion.div
            key={todo.id}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3 }}
          >
            <TaskItem
              todo={todo}
              selected={selectedIds.includes(todo.id)}
              toggleSelection={toggleSelection}
              onDelete={onDelete}
            />
          </motion.div>
        ))}
      </AnimatePresence>

      {todos.length === 0 && (
        <p className="text-center text-gray-600">Aucune tâche trouvée</p>
      )}
    </div>
  );
}
