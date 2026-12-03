import { useState } from "react";
import { HiMiniPlus, HiOutlineTrash } from "react-icons/hi2";

const TodoListInput = ({ todoList = [], setTodoList }) => {
  const [option, setOption] = useState("");

  const handleAddOption = () => {
    const task = option.trim();
    if (!task) return;

    setTodoList([...todoList, task]);
    setOption("");
  };

  const handleDeleteOption = (index) => {
    setTodoList(todoList.filter((_, itemIndex) => itemIndex !== index));
  };

  return (
    <div>
      {todoList.map((item, index) => (
        <div
          key={`${index}-${item}`}
          className="flex items-center justify-between gap-3 px-3 py-2 mt-2 mb-3 border border-gray-100 rounded-md bg-gray-50"
        >
          <p className="min-w-0 text-xs text-black break-words">
            <span className="mr-2 text-xs font-semibold text-gray-400">
              {String(index + 1).padStart(2, "0")}
            </span>
            {item}
          </p>

          <button
            type="button"
            className="cursor-pointer shrink-0"
            aria-label={`Delete checklist item ${index + 1}`}
            onClick={() => handleDeleteOption(index)}
          >
            <HiOutlineTrash className="text-lg text-red-500" />
          </button>
        </div>
      ))}

      <div className="flex items-center gap-5 mt-4">
        <input
          type="text"
          placeholder="Enter Task"
          aria-label="New checklist task"
          value={option}
          onChange={({ target }) => setOption(target.value)}
          className="min-w-0 w-full rounded-md border border-gray-100 bg-white px-3 py-2 text-[13px] text-black focus:border-blue-400"
        />

        <button
          type="button"
          className="card-btn shrink-0 whitespace-nowrap"
          onClick={handleAddOption}
        >
          <HiMiniPlus className="text-lg" />
          Add
        </button>
      </div>
    </div>
  );
};

export default TodoListInput;