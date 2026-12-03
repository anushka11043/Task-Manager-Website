import { useId } from "react";

const Modal = ({ children, isOpen, onClose, title }) => {
  const titleId = useId();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="w-full max-w-2xl max-h-full overflow-y-auto bg-white rounded-lg shadow-sm"
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-200 md:p-5 ">
          <h3
            id={titleId}
            className="text-lg font-medium text-gray-900 "
          >
            {title}
          </h3>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex items-center justify-center w-8 h-8 text-gray-400 rounded-lg hover:bg-gray-200 hover:text-gray-900 "
          >
            <svg
              className="w-3 h-3"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 14 14"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M1 1l12 12M13 1L1 13"
              />
            </svg>
          </button>
        </div>

        <div className="p-4 space-y-4 md:p-5">{children}</div>
      </div>
    </div>
  );
};

export default Modal;