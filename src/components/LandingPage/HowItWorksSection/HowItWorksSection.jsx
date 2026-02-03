import React from "react";
import "../index.css";
import ProcessStepCard from "../ProcessStepCard/ProcessStepCard";
import IllustrationStepValidate from "../../../assets/IllustrationStepValidate.png";
import IllustrationStepSign from "../../../assets/IllustrationStepSign.png";
import IllustrationStepAccount from "../../../assets/IllustrationStepAccount.png";
import IllustrationStepLive from "../../../assets/IllustrationStepLive.png";
import revolutionBg from "../../../assets/revolutionBg.svg";
import revolSmallBg from "../../../assets/revolSmallBg.svg";
// import Form from "../DemoPopup";

const HowItWorksSection = () => {
  const [isPopupOpen, setIsPopupOpen] = React.useState(false);
  const [channel, setChannel] = React.useState("");

  return (
    <>
      <div className="paddingNewLayer">
        <div className="fifthLayer">
          How Phoenix Escrow <span style={{ color: "#009945" }}>Works</span>
        </div>
      </div>

      <div className="paddingNewLayer">
        <div className="sixthLayer flex flex-row justify-center">
          <ProcessStepCard
            number="01"
            backgroundColor="#FEF3DF"
            validateText="Valdate your use case to see how our escrow solutions fit your business."
            image={IllustrationStepValidate}
          />
          <ProcessStepCard
            number="02"
            backgroundColor="#E6EBE4"
            validateText="Sign the Escrow Agreement to formalize your commitment with transparency."
            image={IllustrationStepSign}
          />
          <ProcessStepCard
            number="03"
            backgroundColor="#FFE0E9"
            validateText="Open an Escrow Account with our partner banks"
            image={IllustrationStepAccount}
          />
          <ProcessStepCard
            number="04"
            backgroundColor="#E6E6F0 "
            validateText="Go Live and begin processing secure complaint transaction immediately."
            image={IllustrationStepLive}
          />
        </div>
      </div>

      <div className="seventhLayer flex flex-col justify-center">
        <div
          className="flex flex-col justify-center backCover"
          style={{
            backgroundImage: `url(${revolutionBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            height: "595px",
            borderRadius: "10px",
          }}
        >
          <div className="flex flex-row justify-start centCont">
            <div
              className="flex flex-col contRevol hideInMob"
              style={{
                backgroundImage: `url(${revolSmallBg})`,
                backgroundSize: "auto",
                backgroundRepeat: "no-repeat",
                height: "281px",
              }}
            >
              <div className="revolText text-start">
                Revolutionizing Transaction Security for Your Business
              </div>
              <div className="expText">
                Experience secure and seamless escrow solutions designed to
                simplify payments, eliminate fraud, and foster growth for your
                business
              </div>
              <div className="btnCont flex flex-row justify-center ">
                <div
                  className="reqDemBtn flex flex-col justify-center"
                  style={{ display: "none" }}
                >
                  Request a Demo
                </div>
                <div className="startTodayBtn flex flex-col justify-center cursor-pointer">
                  Get started today
                </div>
              </div>
            </div>

            <div className="flex flex-col hideInWeb mobRevolCont">
              <div className="revolText text-start">
                Revolutionizing Transaction Security for Your Business
              </div>
              <div className="expText">
                Experience secure and seamless escrow solutions designed to
                simplify payments, eliminate fraud, and foster growth for your
                business
              </div>
              <div className="btnCont flex flex-row justify-center ">
                <div
                  className="reqDemBtn flex flex-col justify-center"
                  style={{ display: "none" }}
                >
                  Request a Demo
                </div>
                <div
                  className="startTodayBtn flex flex-col justify-center cursor-pointer"
                  onClick={() => {
                    setIsPopupOpen(true);
                    setChannel("get_started");
                  }}
                >
                  Get started today
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isPopupOpen && (
        <Form channel={channel} onClose={() => setIsPopupOpen(false)} />
      )}
    </>
  );
};

export default HowItWorksSection;
