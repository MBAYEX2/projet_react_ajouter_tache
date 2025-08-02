import React from "react";

export default function FilterButtons({
  totalCount,
  urgentCount,
  moyenneCount,
  basseCount,
  filter,
  setFilter,
  selectedCount,
  onDeleteSelection,
}) {
  return (
    <div className="flex gap-4 justify-center font-bold mt-2">
      <button
        onClick={() => setFilter("Tous")}
        className={`text-gray-900 font-bold ${
          filter === "Tous" ? "underline" : ""
        }`}
      >
        Tous({totalCount})
      </button>

      <button
        onClick={() => setFilter("Urgent")}
        className={`text-gray-900 font-bold ${
          filter === "Urgent" ? "underline" : ""
        }`}
      >
        Urgent({urgentCount})
      </button>

      <button
        onClick={() => setFilter("Moyenne")}
        className={`text-gray-900 font-bold ${
          filter === "Moyenne" ? "underline" : ""
        }`}
      >
        Moyenne({moyenneCount})
      </button>

      <button
        onClick={() => setFilter("Basse")}
        className={`text-gray-900 font-bold ${
          filter === "Basse" ? "underline" : ""
        }`}
      >
        Basse({basseCount})
      </button>

      {selectedCount > 0 && (
        <button
          onClick={onDeleteSelection}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
        >
          Supprimer sélection
        </button>
      )}
    </div>
  );
}
