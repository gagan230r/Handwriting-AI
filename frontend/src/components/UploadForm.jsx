import React, { useState } from "react";
import axios from "axios";

const UploadForm = ({ setResult }) => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append("file", file);
    setUploading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResult(typeof res.data === 'string' ? JSON.parse(res.data) : res.data);
    } catch (err) {
      console.error(err);
      alert("Upload failed: " + (err.message || err));
    }
    setUploading(false);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md flex flex-col items-center gap-4">
      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        className="border border-gray-300 p-2 rounded-lg"
      />
      <button
        disabled={!file || uploading}
        onClick={handleUpload}
        className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
      >
        {uploading ? "Processing..." : "Upload Form"}
      </button>
    </div>
  );
};

export default UploadForm;
