import React from "react";
import "../index.css";
import SolutionsSlider from "../SolutionsSlider/SolutionsSlider";
import IndustrySolutionCard from "../IndustrySolutionCard/IndustrySolutionCard";
import IllustrationGaming from "../../../assets/IllustrationGaming.png";
import IllustrationLending from "../../../assets/IllustrationLending.png";
import IllustrationRealEstate from "../../../assets/IllustrationRealEstate.png";
import IllustrationFintech from "../../../assets/IllustrationFintech.png";
import IllustrationInvestment from "../../../assets/IllustrationInvestment.png";
import IllustrationMarketplace from "../../../assets/IllustrationMarketplace.png";

const cardData = [
  {
    id: 1,
    title: "Gaming Escrow",
    description:
      "Support for co-lending, P2P lending, supply chain financing, revenue-based financing, and invoice discounting.",
    img: IllustrationGaming,
  },
  {
    id: 2,
    title: "Digital Lending Escrow",
    description:
      "Support for co-lending, P2P lending, supply chain financing, revenue-based financing, and invoice discounting.",
    img: IllustrationLending,
  },
  {
    id: 3,
    title: "Real Estate Escrow",
    description:
      "Manage rent payments, RERA escrow, fractional real estate investments, and security deposits.",
    img: IllustrationRealEstate,
  },
  {
    id: 4,
    title: "Escrow for Fintechs",
    description:
      "Tailored solutions for payment aggregators, expense management, payroll processing, and vendor payment software.",
    img: IllustrationFintech,
  },
  {
    id: 5,
    title: "Investment Escrow",
    description:
      "Facilitate mergers and acquisitions, alternate investments, angel investments, and unlisted shares transactions.",
    img: IllustrationInvestment,
  },
  {
    id: 6,
    title: "Marketplace Escrow",
    description:
      "Simplified and secure transactions for eCommerce, gig platforms, quick commerce, and crowd sourcing",
    img: IllustrationMarketplace,
  },
];

const SolutionsSection = () => {
  return (
    <>
      <div className="paddingNewLayer hideInMob">
        <div className="solutionsSection flex flex-col">
          <div className="solText">
            Comprehensive <span style={{ color: "#009945" }}>Solutions</span>{" "}
            for Every Business Need
          </div>
          <SolutionsSlider />
        </div>
      </div>

      <div className="paddingNewLayer hideInWeb">
        <div className="solutionsSection flex flex-col">
          <div className="solText mb-8">
            Comprehensive <span style={{ color: "#009945" }}>Solutions</span>{" "}
            for Every Business Need
          </div>
          <div className="flex flex-col gap-4 items-center">
            {cardData.map((card) => (
              <IndustrySolutionCard
                key={card.id}
                title={card.title}
                description={card.description}
                img={card.img}
                isActive={true}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default SolutionsSection;
