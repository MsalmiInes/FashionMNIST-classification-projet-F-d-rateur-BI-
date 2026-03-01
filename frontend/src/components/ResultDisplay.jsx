import React from "react";
import PredictionChart from "./PredictionChart";

const icons = {
  "T-shirt/top": "👕",
  Trouser: "👖",
  Pullover: "🧥",
  Dress: "👗",
  Coat: "🧥",
  Sandal: "👡",
  Shirt: "👔",
  Sneaker: "👟",
  Bag: "👜",
  "Ankle boot": "🥾"
};

function ResultDisplay({ result }) {
  if (!result) return null;

  return (
    <div className="result-card">
      <div className="result-header">
        <span className="emoji">
          {icons[result.predicted_class_name]}
        </span>
        <h2>{result.predicted_class_name}</h2>
      </div>

      <p className="confidence-text">
        Confidence: {(result.confidence * 100).toFixed(2)}%
      </p>

      <PredictionChart confidence={result.confidence} />
    </div>
  );
}

export default ResultDisplay;