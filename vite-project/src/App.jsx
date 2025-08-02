import { useState, useEffect } from "react";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";
import FilterButtons from "./components/FilterButtons";
import ConfirmModal from "./components/ConfirmModal";

function App() {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("Urgent");

  const [todos, setTodos] = useState(() => {
    const stored = localStorage.getItem("todos");
    return stored ? JSON.parse(stored) : [];
  });

  const [filter, setFilter] = useState("Tous");
  const [selectedIds, setSelectedIds] = useState([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteMode, setDeleteMode] = useState(null);
  const [deleteTargetId, setDeleteTargetId] = useState(null);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (text.trim() === "") return;
    setTodos([...todos, { id: Date.now(), text, priority }]);
    setText("");
    setPriority("Urgent");
  };

  const confirmDelete = (mode, id = null) => {
    setDeleteMode(mode);
    setDeleteTargetId(id);
    setIsModalOpen(true);
  };

  const executeDelete = () => {
    if (deleteMode === "single") {
      setTodos(todos.filter((todo) => todo.id !== deleteTargetId));
    } else if (deleteMode === "multiple") {
      setTodos(todos.filter((todo) => !selectedIds.includes(todo.id)));
      setSelectedIds([]);
    }
    setIsModalOpen(false);
  };

  const toggleSelection = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const toggleAll = (checked) => {
    setSelectedIds(checked ? filteredTodos.map((todo) => todo.id) : []);
  };

  const totalCount = todos.length;
  const urgentCount = todos.filter((t) => t.priority === "Urgent").length;
  const moyenneCount = todos.filter((t) => t.priority === "Moyenne").length;
  const basseCount = todos.filter((t) => t.priority === "Basse").length;

  const filteredTodos = todos.filter((todo) =>
    filter === "Tous" ? true : todo.priority === filter
  );

  return (
    <div
      className="min-h-screen bg-black bg-opacity-40"
      style={{
        backgroundImage: "url('/background.jpg')", // Image depuis public/
        backgroundSize: "10%",
        backgroundPosition: "center",
        backgroundRepeat: "repeat",
      }}
    >
      <div className="flex justify-center pt-10">
        <div className="w-1/3.2 flex flex-col gap-4 my-15 bg-amber-200 bg-opacity-30 p-4 rounded-2xl shadow-lg">
          {/* Champ d'ajout de tâche */}
          <AddTask
            text={text}
            setText={setText}
            priority={priority}
            setPriority={setPriority}
            onAdd={addTodo}
          />

          {/* Boutons de filtre */}
          <FilterButtons
            totalCount={totalCount}
            urgentCount={urgentCount}
            moyenneCount={moyenneCount}
            basseCount={basseCount}
            filter={filter}
            setFilter={setFilter}
            selectedCount={selectedIds.length}
            onDeleteSelection={() => confirmDelete("multiple")}
          />

          {/* Liste des tâches */}
          <TaskList
            todos={filteredTodos}
            selectedIds={selectedIds}
            toggleSelection={toggleSelection}
            onDelete={(id) => confirmDelete("single", id)}
            toggleAll={toggleAll}
          />

          {/* Modale de confirmation */}
          <ConfirmModal
            isOpen={isModalOpen}
            onConfirm={executeDelete}
            onCancel={() => setIsModalOpen(false)}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
