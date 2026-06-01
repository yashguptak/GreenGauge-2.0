import jsPDF
from "jspdf";

import {
  useContext
} from "react";

import {
  PredictionContext
} from "../context/PredictionContext";

const DownloadReport = () => {

  const {
    predictionResult
  } = useContext(
    PredictionContext
  );

  // =====================================

  const generatePDF =
    () => {

      if (!predictionResult) {

        alert(
          "Run prediction first"
        );

        return;
      }

      const doc =
        new jsPDF();

      // =====================================

      doc.setFontSize(24);

      doc.text(
        "GreenGauge Sustainability Report",
        20,
        30
      );

      // =====================================

      doc.setFontSize(16);

      doc.text(

        `Carbon Footprint: ${predictionResult.predicted_carbon_kg_per_month} kg/month`,

        20,

        60
      );

      doc.text(

        `Emission Category: ${predictionResult.emission_category}`,

        20,

        80
      );

      // =====================================

      doc.text(
        "Recommendations:",
        20,
        110
      );

      predictionResult
        .recommendations
        ?.forEach(

          (item, index) => {

            doc.text(

              `${index + 1}. ${item}`,

              25,

              130 + index * 15
            );
          }
        );

      // =====================================

      doc.save(
        "GreenGauge_Report.pdf"
      );
    };

  return (

    <div className="py-10 flex justify-center">

      <button
        onClick={generatePDF}
        className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-8 py-4 rounded-2xl transition-all shadow-lg"
      >

        Download Sustainability Report

      </button>

    </div>
  );
};

export default DownloadReport;