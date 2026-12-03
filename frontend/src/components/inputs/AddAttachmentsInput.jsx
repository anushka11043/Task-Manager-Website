import { useState } from "react";
import { HiMiniPlus, HiOutlineTrash } from "react-icons/hi2";
import { LuPaperclip } from "react-icons/lu";

const AddAttachmentsInput = ({ attachments = [], setAttachments }) => {
  const [option, setOption] = useState("");

  const handleAddOption = () => {
    const link = option.trim();
    if (!link) return;

    setAttachments([...attachments, link]);
    setOption("");
  };

  const handleDeleteOption = (index) => {
    setAttachments(attachments.filter((_, idx) => idx !== index));
  };

  return (
    <div>
      {attachments.map((item, index) => (
        <div
          key={`${index}-${item}`}
          className="flex items-center justify-between gap-3 px-3 py-2 mt-2 mb-3 border border-gray-100 rounded-md bg-gray-50"
        >
          <div className="flex items-center flex-1 min-w-0 gap-3">
            <LuPaperclip className="text-gray-400 shrink-0" />
            <p className="min-w-0 text-xs text-black break-words">{item}</p>
          </div>

          <button
            type="button"
            className="cursor-pointer shrink-0"
            aria-label={`Remove attachment ${index + 1}`}
            onClick={() => handleDeleteOption(index)}
          >
            <HiOutlineTrash className="text-lg text-red-500" />
          </button>
        </div>
      ))}

      <div className="flex items-center gap-5 mt-4">
        <div className="flex items-center flex-1 min-w-0 gap-3 px-3 bg-white border border-gray-100 rounded-md focus-within:border-blue-400">
          <LuPaperclip className="text-gray-400 shrink-0" />

          <input
            type="text"
            placeholder="Add File Link"
            aria-label="Add File Link"
            value={option}
            onChange={({ target }) => setOption(target.value)}
            className="w-full min-w-0 bg-white py-2 text-[13px] text-black outline-none"
          />
        </div>

        <button
          type="button"
          className="card-btn text-nowrap"
          onClick={handleAddOption}
        >
          <HiMiniPlus className="text-lg" />
          Add
        </button>
      </div>
    </div>
  );
};

export default AddAttachmentsInput;