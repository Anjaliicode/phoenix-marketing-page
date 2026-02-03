import React from "react";
import "./SecurityFeatureCard.css";

function SecurityFeatureCard({ image, title, description, features }) {
  return (
    <div className="flex flex-col justify-between paddingCardSec">
      <div className="flex flex-row justify-center secSize">
        <img className="secImage" src={image} alt="Security" />
      </div>
      <div className="tokensText">{title}</div>
      <div className="advText">{description}</div>
      <div className="flex flex-col multiMar">
        {features.map((feature, index) => (
          <div key={index} className="flex flex-row gap-2 mt-2">
            <div className="iconSize">
              <img src={feature.icon} alt="Tick" />
            </div>
            <div className="multiText flex flex-col justify-center">
              {feature.text}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SecurityFeatureCard;
