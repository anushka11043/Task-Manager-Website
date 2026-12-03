import React from "react";

const InfoCard = ({ label, value, color }) => {
  return (
    <div className="flex items-center gap-3">
      <div className={`h-3 w-2 shrink-0 rounded-full md:h-5 ${color}`} />

      <p className="text-xs text-gray-500 md:text-[14px]">
        {/* <span className="text-sm font-semibold text-black md:text-[15px]"> */}
        <span className="text-base font-bold text-slate-900 md:text-lg">
          {value}
        </span>{" "}
        {label}
      </p>
    </div>
  );
};

export default InfoCard;