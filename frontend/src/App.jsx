import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const onSelectFile = (e) => {
    if (!e.target.files || e.target.files.length === 0) {
      setSelectedFile(null);
      return;
    }
    const file = e.target.files[0];
    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
    setResult(null);
    setError(null);
  };

  const onPredict = async () => {
    if (!selectedFile) {
      alert("Please select an image first!");
      return;
    }

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      // send POST request to backend
      const response = await axios.post(
        "http://127.0.0.1:5000/predict",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      setResult(response.data);
    } catch (err) {
      console.error(err);
      setError("Failed to connect to the server. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="card">
        <h1>🌱 Plant Disease Detector</h1>
        <p className="subtitle">AI-Powered Diagnosis</p>

        <div className="upload-section">
          <input
            type="file"
            accept="image/*"
            onChange={onSelectFile}
            id="fileInput"
            className="file-input"
          />
          <label htmlFor="fileInput" className="file-label">
            {selectedFile ? "Change Image" : "Upload Leaf Image"}
          </label>
        </div>

        {preview && (
          <div className="preview-container">
            <img src={preview} alt="Preview" className="image-preview" />
          </div>
        )}

        <button
          onClick={onPredict}
          disabled={!selectedFile || loading}
          className="predict-btn"
        >
          {loading ? "Analyzing..." : "🔍 Analyze Disease"}
        </button>

        {error && <p className="error-text">{error}</p>}

        {result && (
          <div className="result-container">
            <h3>Prediction Result:</h3>
            <p className="result-class">{result.class.replace(/_/g, " ")}</p>
            <p className="result-confidence">Confidence: {result.confidence}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
