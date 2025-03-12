import React, { useState, useEffect } from "react";

const DivisionExpression: React.FC = () => {
  const [dividend, setDividend] = useState(21);
  const [divisor, setDivisor] = useState(5);
  const [quotient, setQuotient] = useState(0);
  const [remainder, setRemainder] = useState(0);
  const [showValues, setShowValues] = useState(false);

  useEffect(() => {
    // Calculate quotient and remainder
    setQuotient(Math.floor(dividend / divisor));
    setRemainder(dividend % divisor);

    // Show values after a short delay
    const timer = setTimeout(() => {
      setShowValues(true);
    }, 500);

    return () => clearTimeout(timer);
  }, [dividend, divisor]);

  return (
    <div
      style={{
        width: "95%",
        backgroundColor: "#1C76C9",
        border: "2px solid #FFFFFF",
        borderRadius: "8px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-around",
        padding: "0.5rem",
        boxSizing: "border-box",
      }}
    >
      {/* First box */}
      <div
        style={{
          width: "60px",
          height: "40px",
          backgroundColor: "#FFFFFF",
          borderRadius: "4px",
          boxShadow: "0 0 0 3px #1C76C9",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1.2rem",
          opacity: showValues ? 1 : 0,
          transition: "opacity 2s",
        }}
      >
        {dividend}
      </div>

      {/* ÷ symbol */}
      <span style={{ color: "#FFFFFF", fontSize: "1.4rem", fontWeight: "bold" }}>
        ÷
      </span>

      {/* Second box */}
      <div
        style={{
          width: "60px",
          height: "40px",
          backgroundColor: "#FFFFFF",
          borderRadius: "4px",
          boxShadow: "0 0 0 3px #1C76C9",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1.2rem",
          opacity: showValues ? 1 : 0,
          transition: "opacity 2s",
        }}
      >
        {divisor}
      </div>

      {/* = symbol */}
      <span style={{ color: "#FFFFFF", fontSize: "1.4rem", fontWeight: "bold" }}>
        =
      </span>

      {/* Third box */}
      <div
        style={{
          width: "60px",
          height: "40px",
          backgroundColor: "#FFFFFF",
          borderRadius: "4px",
          boxShadow: "0 0 0 3px #1C76C9",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1.2rem",
          opacity: showValues ? 1 : 0,
          transition: "opacity 2s",
        }}
      >
        {quotient}
      </div>

      {/* R symbol */}
      <span style={{ color: "#FFFFFF", fontSize: "1.4rem", fontWeight: "bold" }}>
        R
      </span>

      {/* Fourth box (slightly different background) */}
      <div
        style={{
          width: "60px",
          height: "40px",
          backgroundColor: "#4A93D4",
          borderRadius: "4px",
          boxShadow: "0 0 0 3px #1C76C9",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1.2rem",
          opacity: showValues ? 1 : 0,
          transition: "opacity 2s",
        }}
      >
        {remainder}
      </div>
    </div>
  );
};

export default DivisionExpression;
