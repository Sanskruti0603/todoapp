import { useState } from "react";

export default function EditTask({ index, task, onSave }) {
  const [title, setTitle] = useState(task.title);
  const [desc, setDesc] = useState(task.description);

  const handleSave = () => {
    if (title.trim()) {
      onSave(index, title, desc);
    }
  };

  return (
    <div className="flex flex-col gap-1">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="px-2 py-1 text-white rounded"
        placeholder="Edit title"
      />
      <textarea
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        className="px-2 py-1 text-white rounded"
        placeholder="Edit description"
      />
      <button
        onClick={handleSave}
        className="bg-green-600 hover:bg-green-700 text-white mt-1 rounded px-2 py-1"
      >
        Save
      </button>
    </div>
  );
}
