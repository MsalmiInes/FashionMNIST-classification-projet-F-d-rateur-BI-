import React, { useState } from "react";
import axios from "axios";
import UploadForm from "./components/UploadForm";
import ResultDisplay from "./components/ResultDisplay";

const API_URL = "http://localhost:8000";

function App() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile)); // 🔥 preview
    setResult(null);
  };

  const handlePredict = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      const response = await axios.post(
        `${API_URL}/predict`,
        formData
      );
      setResult(response.data);
    } catch (error) {
      alert("Prediction error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <div className="card">

        <div className="top-bar">
          <h1>FashionMNIST AI</h1>
          <button
            className="toggle-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "🌞" : "🌙"}
          </button>
        </div>

        <p className="subtitle">
          Intelligent Clothing Classification
        </p>

        <UploadForm
          onFileChange={handleFileChange}
          onPredict={handlePredict}
          loading={loading}
        />

        {/* 🔥 IMAGE PREVIEW */}
        {preview && (
          <div className="preview-container">
            <img src={preview} alt="preview" className="preview-image" />
          </div>
        )}

        <ResultDisplay result={result} />

      </div>
    </div>
  );
}

export default App;