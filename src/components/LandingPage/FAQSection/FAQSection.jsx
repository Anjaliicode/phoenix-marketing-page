import React, { useState } from "react";
import "../index.css";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";

const faqData = [
  {
    question: "What is Escrow?",
  },
  {
    question: "How does Escrow work?",
  },
  {
    question: "Why should I use escrow?",
  },
  {
    question:
      "What are the prerequisite documents required to get started with escrow?",
  },
  {
    question: "Is there a limit to the amount I can put into escrow?",
  },
];

const FAQSection = () => {
  const [openIndexes, setOpenIndexes] = useState([]);

  const toggleFAQ = (index) => {
    if (openIndexes.includes(index)) {
      setOpenIndexes(openIndexes.filter((i) => i !== index));
    } else {
      setOpenIndexes([...openIndexes, index]);
    }
  };

  return (
    <>
      <div className="paddingNewLayer">
        <div className="thirteenthLayer">
          Frequently asked <span style={{ color: "#009945" }}>Questions</span>
        </div>
      </div>

      <div className="fourteenthLayer">
        <div className="secondLayer1 flex flex-col">
          {faqData.map((faq, index) => (
            <div
              key={index}
              className={`flex flex-col gap-2 paddingFaqCont ${
                openIndexes.includes(index) ? "openFaqBorder" : ""
              }`}
            >
              <div
                className="flex flex-row justify-between cursor-pointer"
                onClick={() => toggleFAQ(index)}
              >
                <div className="questionFaq">{faq.question}</div>
                <div className="flex flex-col justify-center">
                  {openIndexes.includes(index) ? (
                    <FaAngleUp />
                  ) : (
                    <FaAngleDown />
                  )}
                </div>
              </div>
              {/* {openIndexes.includes(index) && (
                <div className="faqText">{faq.answer}</div>
              )} */}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default FAQSection;
