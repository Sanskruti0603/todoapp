import { useState, useEffect } from "react";
import TaskList from "./TaskList";

export default function CreateTask() {
  const [tasks, setTasks] = useState(() => {
    const stored = localStorage.getItem("tasks");
    return stored ? JSON.parse(stored) : [];
  });

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [titleError, setTitleError] = useState("");
  const [descError, setDescError] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    let hasError = false;

    if (!title.trim()) {
      setTitleError("Title is required");
      hasError = true;
    } else {
      setTitleError("");
    }

    if (!description.trim()) {
      setDescError("Description is required");
      hasError = true;
    } else {
      setDescError("");
    }

    if (hasError) return;

    const newTask = { title, description, done: false };
    setTasks((prev) => [...prev, newTask]);
    setTitle("");
    setDescription("");
    alert("Your task has been added.");
  };

  const toggleDone = (index) => {
    const updated = [...tasks];
    updated[index].done = !updated[index].done;
    setTasks(updated);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const editTask = (index, newTitle, newDesc) => {
    const updated = [...tasks];
    updated[index] = {
      ...updated[index],
      title: newTitle,
      description: newDesc,
    };
    setTasks(updated);
  };

  return (
    <div className="min-h-screen bg-gray-200 text-black flex flex-col items-center justify-center p-4">
      <h1 className="text-3xl font-bold mb-4">To-Do List App</h1>

      <div className="flex flex-col gap-2 mb-6 w-full max-w-md">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="px-4 py-2 rounded bg-gray-800 text-white focus:outline-none"
          placeholder="Title"
        />
        {titleError && (
          <span className="text-red-500 text-sm">{titleError}</span>
        )}

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="px-4 py-2 rounded bg-gray-800 text-white focus:outline-none"
          placeholder="Description"
        ></textarea>
        {descError && <span className="text-red-500 text-sm">{descError}</span>}

        <button
          onClick={addTask}
          className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded"
        >
          Add Task
        </button>
      </div>

      <TaskList
        tasks={tasks}
        toggleDone={toggleDone}
        deleteTask={deleteTask}
        editTask={editTask}
      />
    </div>
  );
}
