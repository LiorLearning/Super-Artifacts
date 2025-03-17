import { NewInput } from "@/components/ui/newinput";
import React, { useState } from "react";
import { sounds } from "../utils/sound";

interface HelpBoxProps {
  dividend: string;
  setDividend: (value: string) => void;
  divisor: string;
  setDivisor: (value: string) => void;
  quotient: string;
  setQuotient: (value: string) => void;
  remainder: string;
  setRemainder: (value: string) => void;
  helpButtonLabel?: string;
  onHelpClick?: () => void;
}

export default function HelpBox({
  dividend,
  setDividend,
  divisor,
  setDivisor,
  quotient,
  setQuotient,
  remainder,
  setRemainder,
  helpButtonLabel = "HELP ME!",
  onHelpClick,
}: HelpBoxProps) {
  const handleHelp = () => {
    if (onHelpClick) {
      onHelpClick();
    } else {
      alert("Help clicked!");
    }
  };

  // Create status state for each input: "default", "correct", or "incorrect"
  const [dividendStatus, setDividendStatus] = useState<"default" | "correct" | "incorrect">("default");
  const [divisorStatus, setDivisorStatus] = useState<"default" | "correct" | "incorrect">("default");
  const [quotientStatus, setQuotientStatus] = useState<"default" | "correct" | "incorrect">("default");
  const [remainderStatus, setRemainderStatus] = useState<"default" | "correct" | "incorrect">("default");

  // State to track if inputs should be disabled
  const [isDivisorDisabled, setIsDivisorDisabled] = useState(true);
  const [isQuotientDisabled, setIsQuotientDisabled] = useState(true);
  const [isRemainderDisabled, setIsRemainderDisabled] = useState(true);

  // Base styling (except the border color) for NewInput components
  const baseInputClass =
    "p-[.2vh] w-[4.5vw] text-center text-[1.7vw] leading-none bg-[#fff] border-4 rounded-[1.2vh] outline-none";

  // Determine the border color based on the input status.
  const getBorderClass = (status: "default" | "correct" | "incorrect") => {
    if (status === "incorrect") return "border-red-500";
    if (status === "correct") return "border-green-500";
    return "border-[#009EFF]";
  };

  // Helper function to display the value or "?" if undefined/NaN
  const displayValue = (str: string) => {
    return str === undefined || str.trim() === "" ? "" : str;
  };

  return (
    <div className="relative bg-[#0578BD] rounded-[2vh] border-[0.4vh] border-white shadow-[0_1vh_2vh_rgba(0,0,0,0.5)] min-h-[15vh] mr-[1vh] p-[1vh] flex flex-col items-center justify-between font-jaro pointer-events-auto">
      {/* Division Expression Row */}
      <div className="flex items-center gap-[2vw] pointer-events-auto">
        {/* Dividend Input (should be "21") */}
        <NewInput
          value={displayValue(dividend)}
          onValueChange={(val) => setDividend(val)}
          className={`${baseInputClass} ${getBorderClass(dividendStatus)}`}
          // placeholder="?"
          correctValue="21"
          onCorrect={() => {
            setDividendStatus("correct");
            setIsDivisorDisabled(false); // Enable the next input
            sounds.right();
          }}
          onIncorrect={(attempt, correctAnswer) => {
            setDividendStatus("incorrect");
            setIsDivisorDisabled(true); // Disable the next input
            sounds.wrong();
            console.log(`Incorrect: ${attempt} (should be ${correctAnswer})`);
          }}
        />
        <span className="text-[4vh] text-white pointer-events-auto">÷</span>

        {/* Divisor Input (should be "5") */}
        <NewInput
          value={displayValue(divisor)}
          onValueChange={(val) => setDivisor(val)}
          className={`${baseInputClass} ${getBorderClass(divisorStatus)} ${isDivisorDisabled ? "opacity-70 pointer-events-none" : ""}`}
          // placeholder="?"
          correctValue={'5'}
          onCorrect={() => {
            setDivisorStatus("correct");
            setIsQuotientDisabled(false); // Enable the next input
            sounds.right();
          }}
          onIncorrect={(attempt, correctAnswer) => {
            setDivisorStatus("incorrect");
            setIsQuotientDisabled(true); // Disable the next input
            sounds.wrong();
            console.log(`Incorrect: ${attempt} (should be ${correctAnswer})`);
          }}
        />
        <span className="text-[4vh] text-white pointer-events-auto">=</span>

        {/* Quotient Input (should be "4") */}
        <NewInput
          value={displayValue(quotient)}
          onValueChange={(val) => setQuotient(val)}
          className={`${baseInputClass} ${getBorderClass(quotientStatus)} ${isQuotientDisabled ? "opacity-70 pointer-events-none" : ""}`}
          // placeholder="?"
          correctValue="4"
          onCorrect={() => {
            setQuotientStatus("correct");
            setIsRemainderDisabled(false); // Enable the next input
            sounds.right();
          }}
          onIncorrect={(attempt, correctAnswer) => {
            setQuotientStatus("incorrect");
            setIsRemainderDisabled(true); // Disable the next input
            sounds.wrong();
            console.log(`Incorrect: ${attempt} (should be ${correctAnswer})`);
          }}
        />
        <span className="text-[4vh] text-white pointer-events-auto">R</span>

        {/* Remainder Input (should be "1") */}
        <NewInput
          value={displayValue(remainder)}
          onValueChange={(val) => setRemainder(val)}
          className={`${baseInputClass} ${getBorderClass(remainderStatus)} ${isRemainderDisabled ? "opacity-70 pointer-events-none" : ""}`}
          // placeholder="?"
          correctValue="1"
          onCorrect={() => {
            setRemainderStatus("correct");
            sounds.right();
          }}
          onIncorrect={(attempt, correctAnswer) => {
            setRemainderStatus("incorrect");
            sounds.wrong();
            console.log(`Incorrect: ${attempt} (should be ${correctAnswer})`);
          }}
        />
      </div>

      {/* HELP ME! Button */}
      <div
        onClick={handleHelp}
        className="mt-[2vh] bg-[#0578BD] text-white text-[2vh] text-center w-[15vw] h-[5vh] flex justify-center items-center rounded-[1vh] border-[0.3vh] border-white shadow-[0_0.5vh_0.5vh_rgba(0,0,0,0.5)] cursor-pointer pointer-events-auto"
      >
        {helpButtonLabel}
      </div>
    </div>
  );
}
