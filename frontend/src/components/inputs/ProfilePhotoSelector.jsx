import React, { useRef, useState } from 'react'
import { LuUser, LuUpload, LuTrash } from "react-icons/lu";

const  ProfilePhotoSelector = ({image, setImage}) => {
    const inputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const handleImageChange = (event) => {
    const file = event.target.files[0];

    

    if (file) {
      // Update the image state
      setImage(file);

      // Generate preview URL from the file
      const preview = URL.createObjectURL(file);
      setPreviewUrl(preview);
    }
  };

  const handleRemoveImage = () => {
    setImage(null);
    setPreviewUrl(null);
  };

  const onChooseFile = () => {
    inputRef.current.click();
  };

  return (
   <div className="flex justify-center mb-6">
      <input
        type="file"
        accept="image/*"
        ref={inputRef}
        onChange={handleImageChange}
        className="hidden"
      />

      {!image ? (
        <div className="relative flex items-center justify-center w-20 h-20 rounded-full bg-blue-100/50">
          <LuUser className="text-4xl text-[#1368EC]" aria-hidden="true" />

          <button
            type="button"
            aria-label="Choose profile photo"
            className="w-8 h-8 flex items-center justify-center bg-[#1368EC] text-white rounded-full absolute -bottom-1 -right-1 cursor-pointer"
            onClick={onChooseFile}
          >
            <LuUpload aria-hidden="true" />
          </button>
        </div>
      ) : (
        <div className="relative w-20 h-20">
          {previewUrl && (
            <img
              src={previewUrl}
              alt="Profile photo preview"
              className="object-cover w-20 h-20 rounded-full"
            />
          )}

          <button
            type="button"
            aria-label="Remove profile photo"
            className="absolute flex items-center justify-center w-8 h-8 text-white bg-red-500 rounded-full cursor-pointer -bottom-1 -right-1"
            onClick={handleRemoveImage}
          >
            <LuTrash aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  )
}

export default ProfilePhotoSelector