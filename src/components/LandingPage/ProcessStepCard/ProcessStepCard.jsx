import React from "react";
import "./ProcessStepCard.css";

function ProcessStepCard({ number, backgroundColor, validateText, image }) {
  const isLargeScreen = window.innerWidth > 800;
  return (
    <div className="flex flex-col paddingContWork" style={{ backgroundColor }}>
      <div className="numTop">{number}</div>
      <div className="validateText">{validateText}</div>
      <div
        className="imageSec flex flex-row justify-center"
        style={{ overflow: "hidden" }}
      >
        <img src={image} alt="Work" />
      </div>
    </div>
  );
}

export default ProcessStepCard;
