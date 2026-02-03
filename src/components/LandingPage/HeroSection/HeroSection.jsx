import React, { useState } from "react";
import "../index.css";
import mainImageWeb from "../../../assets/mainImageWeb.png";
import leftLine from "../../../assets/leftLine.svg";
import rightLine from "../../../assets/rightLine.svg";
import idfcNearLine from "../../../assets/ifdcNearLine.svg";
import idfcLineMob from "../../../assets/idfcLineMob.png";
import encryptionIcon from "../../../assets/encryption.svg";

// import Form from "../DemoPopup"; 
const items = [
  "End to End Encryption",
  "Bank-Grade Security",
  "Lightning Fast Processing",
  "Tokens & Asymmetric Security",
  "End to End Encryption",
  "Bank-Grade Security",
  "Lightning Fast Processing",
  "Tokens & Asymmetric Security",
  "End to End Encryption",
  "Bank-Grade Security",
  "Lightning Fast Processing",
  "Tokens & Asymmetric Security",
  "End to End Encryption",
  "Bank-Grade Security",
  "Lightning Fast Processing",
  "Tokens & Asymmetric Security",
  "End to End Encryption",
  "Bank-Grade Security",
  "Lightning Fast Processing",
  "Tokens & Asymmetric Security",
  "End to End Encryption",
  "Bank-Grade Security",
  "Lightning Fast Processing",
  "Tokens & Asymmetric Security",
  "End to End Encryption",
  "Bank-Grade Security",
  "Lightning Fast Processing",
  "Tokens & Asymmetric Security",
];

const HeroSection = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [channel, setChannel] = useState("");

  return (
    <>
      <div
        className="paddingNewLayerSpecial"
        style={{ backgroundColor: "#F7F7F7" }}
      >
        <div className="firstLayer flex flex-row justify-between">
          <div className="flex flex-col justify-center simpifyText">
            <div>
              Simplify Transactions with{" "}
              <span style={{ color: "#009945" }}>Phoenix Escrow</span>
            </div>
            <div className="streamLineText">
              Streamline payments, automate operations, and scale effortlessly
              with our all-in-one escrow management platform.{" "}
            </div>

            <div className="hideInMob">
              <div className="flex flex-row justify-start">
                <div
                  className="escrowExpertText flex flex-col justify-center border cursor-pointer"
                 
                >
                  Talk to an Escrow Expert
                </div>
              </div>
              <div className="flex flex-row gap-2 lineDiv">
                <div className="flex flex-col justify-center">
                  <img src={leftLine} alt="line" />
                </div>
                <div className="partnerText flex flex-col justify-center">
                  Partnered with
                </div>
                <div>
                  <img
                    style={{ width: "80px" }}
                    src={idfcNearLine}
                    alt="IDFC"
                  />
                </div>
                <div className="flex flex-row gap-2">
                  <img src={rightLine} alt="line" />
                </div>
              </div>
            </div>

            <div>
              {isPopupOpen && (
                <Form channel={channel} onClose={() => setIsPopupOpen(false)} />
              )}
            </div>
          </div>
          <div className="imageMain flex flex-row justify-center">
            <img style={{ height: "auto" }} src={mainImageWeb} alt="Main" />
          </div>
        </div>
      </div>

      <div className="">
        <div className="marquee">
          <div className="marquee-content">
            {items.map((item, index) => (
              <div key={index} className="heightEnc flex flex-row gap-2">
                <div className="flex flex-col justify-center">
                  <img src={encryptionIcon} alt="icon" />
                </div>
                <div className="encText flex flex-col justify-center">
                  {item}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="paddingNewLayer hideInWeb">
        <div className="flex flex-row justify-start" style={{ width: "100%" }}>
          <div
            className="escrowExpertTextMob flex flex-col justify-center border"
            style={{ width: "100%" }}
            onClick={() => {
              setIsPopupOpen(true);
              setChannel("talk_to_expert");
            }}
          >
            Talk to an Escrow Expert
          </div>
        </div>
      </div>

      <div className="hideInWeb">
        <div
          className="flex flex-row gap-2 justify-center lineDiv"
          style={{ width: "100%" }}
        >
          <div className="flex flex-col justify-center">
            <img src={leftLine} alt="line" />
          </div>
          <div className="partnerText">Partnered with</div>
          <img
            style={{ width: "80px" }}
            src={idfcLineMob}
            className="w-full h-auto max-w-none"
            srcSet={`${idfcLineMob} 1x, ${idfcLineMob} 2x`}
            alt="IDFC Line"
          />
          <div className="flex flex-row gap-2">
            <img src={rightLine} alt="line" />
          </div>
        </div>
      </div>
    </>
  );
};

export default HeroSection;
