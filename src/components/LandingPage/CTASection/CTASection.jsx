import React, { useState } from "react";
import "../index.css";
import backReadyBg from "../../../assets/backReadyBg.svg";
// import Form from "../DemoPopup";

const CTASection = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [channel, setChannel] = useState("");

  return (
    <>
      <div
        className="twelfthLayer border flex flex-col"
        style={{
          backgroundImage: `url(${backReadyBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "438px",
        }}
      >
        <div className="readyText">Ready to Simplify Your Escrow Process?</div>
        <div className="joinText">
          Join the growing number of businesses using Phoenix Escrow to automate
          and scale their operations
        </div>
        <div className="flex flex-row justify-center">
          <div
            className="reqDemoReady flex flex-col justify-center cursor-pointer"
          
          >
            Request a Demo
          </div>
        </div>
      </div>
      {isPopupOpen && (
        <Form channel={channel} onClose={() => setIsPopupOpen(false)} />
      )}
    </>
  );
};

export default CTASection;
