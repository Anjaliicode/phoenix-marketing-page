import React from "react";
import "./IndustrySolutionCard.css";

function IndustrySolutionCard({ title, description, isActive, img }) {
  return (
    <div
      className={`flex flex-col heightSol ${isActive ? "active-card" : "contOut"}`}
    >
      <div
        className="flex flex-row justify-center cardMainOut"
        style={{ height: "72%", overflow: "hidden" }}
      >
        <img
          className="w-full h-full object-contain coverImage"
          src={img}
          alt={title}
        />
      </div>
      <div className="flex flex-col bottomPart">
        <div className="gamingText text-start">{title}</div>
        <div className="supportText text-start">{description}</div>
      </div>
    </div>
  );
}

export default IndustrySolutionCard;
