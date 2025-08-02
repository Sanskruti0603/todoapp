import { useState } from "react";
import EditTask from "./EditTask";
import DeleteTask from "./DeleteTask";
import { CiEdit } from "react-icons/ci";

export default function TaskList({ tasks, toggleDone, deleteTask, editTask }) {
  const [editIndex, setEditIndex] = useState(null);

  return (
    <div className="text-black mt-4 w-full max-w-md">
      <h1 className="text-center font-bold text-xl mb-4">Your To-Do List</h1>

      {tasks.length === 0 ? (
        <p className="text-center text-gray-500">No todos yet. Add one!</p>
      ) : (
        <ul className="space-y-2">
          {tasks.map((task, index) => (
            <li
              key={index}
              className={`flex flex-col gap-2 bg-gray-800 text-white px-4 py-3 rounded ${
                task.done ? "line-through text-gray-400" : ""
              }`}
            >
              {editIndex === index ? (
                <EditTask
                  index={index}
                  task={task}
                  onSave={(i, newTitle, newDesc) => {
                    editTask(i, newTitle, newDesc);
                    setEditIndex(null);
                  }}
                />
              ) : (
                <div
                  onClick={() => toggleDone(index)}
                  className="cursor-pointer"
                >
                  <h2 className="text-lg font-semibold">{task.title}</h2>
                  <p className="text-sm">{task.description}</p>
                  {task.done && (
                    <p className="bg-green-600 mt-1 px-2 py-1 rounded text-sm inline-block">
                      Task completed!
                    </p>
                  )}
                </div>
              )}

              <div className="flex justify-end gap-3">
                <DeleteTask onDelete={() => deleteTask(index)} />
                <button
                  onClick={() => setEditIndex(index)}
                  className="text-white hover:text-blue-400"
                >
                  <CiEdit />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
