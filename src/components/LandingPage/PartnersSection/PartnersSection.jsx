import React from "react";
import "../index.css";
import LogoPartnerIDFC from "../../../assets/LogoPartnerIDFC.svg";
import LogoPartnerMitcoin from "../../../assets/LogoPartnerMitcoin.svg";

const PartnersSection = () => {
  return (
    <>
      <div className="paddingNewLayer">
        <div className="tenthLayer">
          <div className="trustedText">
            <span style={{ color: "#009945" }}>Trusted Collaborations</span> for
            Unmatched Escrow Services
          </div>
        </div>
      </div>

      <div className="paddingNewLayer">
        <div className="eleventhLayer flex flex-row justify-center">
          <div className="flex flex-col gap-2">
            <div className="flex flex-row justify-center">
              <img className="idfcImage" src={LogoPartnerIDFC} alt="IDFC" />
            </div>
            <div className="bankingText">Banking Partner</div>
          </div>
          <div className="flex flex-col gap-2">
            <div className=" flex flex-row justify-center">
              <img
                className="mitcoinImage"
                src={LogoPartnerMitcoin}
                alt="Mitcoin"
              />
            </div>
            <div className="bankingText">Trustee Partner</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PartnersSection;
