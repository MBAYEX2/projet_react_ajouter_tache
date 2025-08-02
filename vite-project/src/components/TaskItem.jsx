import React from "react";
import { TrashIcon } from "@heroicons/react/24/solid";

export default function TaskItem({ todo, selected, toggleSelection, onDelete }) {
  return (
    <div className="flex justify-between items-center border p-2 rounded-lg mb-2 bg-white">
      {/* Checkbox pour sélectionner la tâche */}
      <input
        type="checkbox"
        checked={selected}
        onChange={() => toggleSelection(todo.id)}
        className="mr-2"
      />

      {/* Texte de la tâche */}
      <span className="text-gray-900 font-bold">{todo.text}</span>

      {/* Priorité avec couleur */}
      <span
        className={`text-sm font-bold ${
          todo.priority === "Urgent"
            ? "text-red-600"
            : todo.priority === "Moyenne"
            ? "text-green-700"
            : "text-orange-600"
        }`}
      >
        {todo.priority}
      </span>

      {/* Bouton supprimer */}
      <button
        onClick={() => onDelete(todo.id)}
        className="text-red-500 hover:text-red-700"
      >
        <TrashIcon className="h-5 w-5" />
      </button>
    </div>
  );
}
