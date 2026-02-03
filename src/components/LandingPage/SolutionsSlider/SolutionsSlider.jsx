import React from "react";
import IndustrySolutionCard from "../IndustrySolutionCard/IndustrySolutionCard";
import IllustrationGaming from "../../../assets/IllustrationGaming.png";
import IllustrationLending from "../../../assets/IllustrationLending.png";
import IllustrationRealEstate from "../../../assets/IllustrationRealEstate.png";
import IllustrationFintech from "../../../assets/IllustrationFintech.png";
import IllustrationInvestment from "../../../assets/IllustrationInvestment.png";
import IllustrationMarketplace from "../../../assets/IllustrationMarketplace.png";
import "./SolutionsSlider.css";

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

export default function SolutionsSlider() {
  // Split the data into two arrays (3 items each)
  const firstRow = cardData.slice(0, 3);
  const secondRow = cardData.slice(3, 6);

  return (
    <div className="flex flex-row justify-center">
      <div className="flex flex-col space-y-6 maxWidthWebAnimation">
        {/* First Row */}
        <div
          className="flex flex-row justify-between gap-4"
          style={{ marginTop: "54px" }}
        >
          {firstRow.map((card) => (
            <IndustrySolutionCard
              key={card.id}
              title={card.title}
              description={card.description}
              img={card.img}
            />
          ))}
        </div>

        {/* Second Row */}
        <div className="flex flex-row justify-between gap-4">
          {secondRow.map((card) => (
            <IndustrySolutionCard
              key={card.id}
              title={card.title}
              description={card.description}
              img={card.img}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
