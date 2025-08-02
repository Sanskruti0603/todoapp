import { MdDeleteForever } from "react-icons/md";
export default function DeleteTask({ onDelete }) {
  return (
    <button
      onClick={onDelete}
      className="text-white hover:text-red-700 text-xl"
    >
      <MdDeleteForever />
    </button>
  );
}
