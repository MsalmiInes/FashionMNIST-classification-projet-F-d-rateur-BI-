import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

function PredictionChart({ confidence }) {
  const data = {
    labels: ["Confidence"],
    datasets: [
      {
        label: "Confidence %",
        data: [confidence * 100],
        backgroundColor: "#3b82f6"
      }
    ]
  };

  return <Bar data={data} />;
}

export default PredictionChart;