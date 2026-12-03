import React from "react";

const AvatarGroup = ({ avatars = [], maxVisible = 3 }) => {
  return (
    <div className="flex items-center">
      {avatars.slice(0, maxVisible).map((avatar, index) => (
        <img
          key={index}
          src={avatar}
          alt={`Avatar ${index + 1}`}
          className="object-cover -ml-3 border-2 border-white rounded-full w-9 h-9 first:ml-0"
        />
      ))}

      {avatars.length > maxVisible && (
        <div className="flex items-center justify-center -ml-3 text-sm font-medium border-2 border-white rounded-full w-9 h-9 bg-blue-50 first:ml-0">
          +{avatars.length - maxVisible}
        </div>
      )}
    </div>
  );
};

export default AvatarGroup;