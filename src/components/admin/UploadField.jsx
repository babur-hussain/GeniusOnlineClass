import React, { useState } from 'react';
import { FaCloudUploadAlt, FaFileAlt } from 'react-icons/fa';

export const UploadField = ({ label, accept = "image/*, .pdf", helperText }) => {
  const [fileName, setFileName] = useState("");

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  return (
    <div className="w-full">
      {label && <label className="block text-sm font-bold text-text-primary mb-2">{label}</label>}
      <div className="border-2 border-dashed border-border hover:border-primary/50 transition-colors rounded-xl p-6 text-center relative bg-secondary/5 cursor-pointer group">
        <input 
          type="file" 
          accept={accept}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          onChange={handleFileChange}
        />
        <div className="flex flex-col items-center justify-center">
          {fileName ? (
            <>
              <FaFileAlt className="text-3xl text-primary mb-2" />
              <p className="text-text-primary font-bold text-sm truncate max-w-full px-4">{fileName}</p>
              <p className="text-xs text-primary mt-1 group-hover:underline">Click to replace</p>
            </>
          ) : (
            <>
              <FaCloudUploadAlt className="text-3xl text-text-secondary mb-2 group-hover:text-primary transition-colors" />
              <p className="text-text-primary font-bold text-sm mb-1">Click or drag file to upload</p>
              {helperText && <p className="text-xs text-text-secondary">{helperText}</p>}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
