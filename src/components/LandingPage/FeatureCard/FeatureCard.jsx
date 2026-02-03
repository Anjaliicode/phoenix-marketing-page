import React from "react";
import "./FeatureCard.css";

function FeatureCard({ image, hoverImage, title, description }) {
  return (
    <div className="flex flex-col paddingCardCC">
      <div className="imageWork">
        <img
          style={{ height: "45px", width: "45px" }}
          src={image}
          alt="Work"
          className="defaultImage"
        />
        <img
          style={{ height: "45px", width: "45px" }}
          src={hoverImage}
          alt="Hover Work"
          className="hoverImage"
        />
      </div>
      <div className="autoMateText">{title}</div>
      <div className="autoMateDesc">{description}</div>
    </div>
  );
}

export default FeatureCard;
