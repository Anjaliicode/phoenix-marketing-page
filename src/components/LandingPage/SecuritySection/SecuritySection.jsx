import React, { useRef, useEffect } from "react";
import "../index.css";
import SecurityFeatureCard from "../SecurityFeatureCard/SecurityFeatureCard";
import IconTokenSecurity from "../../../assets/IconTokenSecurity.svg";
import IconVerification from "../../../assets/IconVerification.svg";
import IconEncryption from "../../../assets/IconEncryption.svg";
import IconCheckmarkGreen from "../../../assets/IconCheckmarkGreen.svg";

const Section = ({ children }) => {
  const sectionRef = useRef(null); // Assuming strict mode or lint might complain if unused, but removing since we just need the div structure from original code potentially?
  // Actually, original code used Section wrapper for intersection observer.
  // I should probably duplicate Section logic here or import it if I made a utility.
  // I'll duplicate for self-containment as requested "har section ka alg alg folder" implies independence.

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
}; // Wait, I didn't use Section in SecuritySection original code?
// Let me check line 534: <div className="paddingNewLayer hideInMob"> (No Section wrapper)
// But line 513 (Partners) and 523 (FAQ header) use straightforward divs.
// It seems Section wrapper was used for FeaturesSection text mostly.
// I will stick to the original structure.

const SecuritySection = () => {
  return (
    <>
      <div className="paddingNewLayer">
        <div className="eighthLayer">
          Unmatched{" "}
          <span style={{ color: "#009945" }}>Security and Compliance</span>
        </div>
      </div>

      <div className="paddingNewLayer hideInMob">
        <div className="ninthLayer flex flex-row justify-center">
          <SecurityFeatureCard
            image={IconTokenSecurity}
            title="Tokens and Asymmetric Security"
            description="Advanced security measures for API access and transaction authenticity."
            features={[
              { icon: IconCheckmarkGreen, text: "Multi-factor authentication" },
              { icon: IconCheckmarkGreen, text: "API key rotation" },
            ]}
          />
          <SecurityFeatureCard
            image={IconVerification}
            title="Trust But Verify"
            description="Built-in mechanisms to ensure every transaction is authentic and verified."
            features={[
              { icon: IconCheckmarkGreen, text: "Real-time verification" },
              { icon: IconCheckmarkGreen, text: "Automated checks" },
            ]}
          />
          <SecurityFeatureCard
            image={IconEncryption}
            title="End-to-End Encryption"
            description="Ensuring all data and transactions are protected with top-level encryption standards."
            features={[
              { icon: IconCheckmarkGreen, text: "256-bit encryption" },
              { icon: IconCheckmarkGreen, text: "Secure data storage" },
            ]}
          />
        </div>
      </div>

      <div className="hideInWeb paddingNewLayer">
        <div className="flex flex-col gap-4 items-center">
          <SecurityFeatureCard
            image={IconTokenSecurity}
            title="Tokens and Asymmetric Security"
            description="Advanced security measures for API access and transaction authenticity."
            features={[
              { icon: IconCheckmarkGreen, text: "Multi-factor authentication" },
              { icon: IconCheckmarkGreen, text: "API key rotation" },
            ]}
          />
          <SecurityFeatureCard
            image={IconVerification}
            title="Trust But Verify"
            description="Built-in mechanisms to ensure every transaction is authentic and verified."
            features={[
              { icon: IconCheckmarkGreen, text: "Real-time verification" },
              { icon: IconCheckmarkGreen, text: "Automated checks" },
            ]}
          />
          <SecurityFeatureCard
            image={IconEncryption}
            title="End-to-End Encryption"
            description="Ensuring all data and transactions are protected with top-level encryption standards."
            features={[
              { icon: IconCheckmarkGreen, text: "256-bit encryption" },
              { icon: IconCheckmarkGreen, text: "Secure data storage" },
            ]}
          />
        </div>
      </div>
    </>
  );
};

export default SecuritySection;
