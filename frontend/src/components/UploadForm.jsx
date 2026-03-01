import React from "react";

function UploadForm({ onFileChange, onPredict, loading }) {
  return (
    <>
      <label className="upload-box">
        <input type="file" onChange={onFileChange} hidden />
        Click to Upload Image
      </label>

      <button
        className="predict-btn"
        onClick={onPredict}
        disabled={loading}
      >
        {loading ? "Analyzing..." : "Predict"}
      </button>

      {loading && <div className="loader"></div>}
    </>
  );
}

export default UploadForm;