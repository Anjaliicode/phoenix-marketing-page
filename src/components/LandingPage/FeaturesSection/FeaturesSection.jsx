import React, { useRef, useEffect } from "react";
import "../index.css";

import FeatureCard from "../FeatureCard/FeatureCard";
import IconAutomation from "../../../assets/IconAutomation.svg";
import IconSecurityShield from "../../../assets/IconSecurityShield.svg";
import IconWorkflow from "../../../assets/IconWorkflow.svg";
import IconCompliance from "../../../assets/IconCompliance.svg";
import IconAutomationHover from "../../../assets/IconAutomationHover.svg";
import IconSecurityShieldHover from "../../../assets/IconSecurityShieldHover.svg";
import IconWorkflowHover from "../../../assets/IconWorkflowHover.svg";
import IconComplianceHover from "../../../assets/IconComplianceHover.svg";

const Section = ({ children }) => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      },
      { threshold: 0.3 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <div ref={sectionRef} className="paddingNewLayer">
      {children}
    </div>
  );
};

const FeaturesSection = () => {
  return (
    <>
      <Section>
        <div className="paddingNewLayer">
          <div className="thirdLayer">
            Designed to Simplify and Automate Complex Escrow, Empowering You
            With <span style={{ color: "#009945" }}>Full Control </span>
          </div>
        </div>
      </Section>

      <Section>
        <div className="paddingNewLayer hideInMob">
          <div className="fourthLayer flex flex-row justify-center gap-2">
            <FeatureCard
              image={IconAutomation}
              hoverImage={IconAutomationHover}
              title="Automate Your Operations"
              description="With Phoenix Escrow, simplify your payment processes and accounting with fully automated escrow solutions tailored to your needs."
            />
            <FeatureCard
              image={IconSecurityShield}
              hoverImage={IconSecurityShieldHover}
              title="Secure Your Transactions"
              description="Ensure security and transparency in every transaction with Phoenix Escrow’s robust payment gateway."
            />
            <FeatureCard
              image={IconWorkflow}
              hoverImage={IconWorkflowHover}
              title="Optimize Your Workflow"
              description="Streamline your processes with cutting-edge automation, reducing manual efforts and errors."
            />
            <FeatureCard
              image={IconCompliance}
              hoverImage={IconComplianceHover}
              title="Security and Compliance"
              description="Launch and grow your business at a fraction of the cost. Scale to millions of transactions without the complexity of traditional banking systems."
            />
          </div>
        </div>
      </Section>

      <div className="paddingNewLayer hideInWeb">
        <div className="flex flex-col gap-4 items-center">
          <FeatureCard
            image={IconAutomation}
            hoverImage={IconAutomationHover}
            title="Automate Your Operations"
            description="With Phoenix Escrow, simplify your payment processes and accounting with fully automated escrow solutions tailored to your needs."
          />
          <FeatureCard
            image={IconSecurityShield}
            hoverImage={IconSecurityShieldHover}
            title="Secure Your Transactions"
            description="Ensure security and transparency in every transaction with Phoenix Escrow’s robust payment gateway."
          />
          <FeatureCard
            image={IconWorkflow}
            hoverImage={IconWorkflowHover}
            title="Optimize Your Workflow"
            description="Streamline your processes with cutting-edge automation, reducing manual efforts and errors."
          />
          <FeatureCard
            image={IconCompliance}
            hoverImage={IconComplianceHover}
            title="Security and Compliance"
            description="Launch and grow your business at a fraction of the cost. Scale to millions of transactions without the complexity of traditional banking systems."
          />
        </div>
      </div>
    </>
  );
};

export default FeaturesSection;
