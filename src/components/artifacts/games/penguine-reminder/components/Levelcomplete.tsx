import React from "react";

interface LevelCompleteProps {
  level: number;
  handleNextLevel: () => void;
  handlePlayAgain: () => void;
}

const LevelComplete: React.FC<LevelCompleteProps> = ({
  level,
  handleNextLevel,
  handlePlayAgain,
}) => {
  return (
    <div className="flex flex-col w-[140vh] items-center justify-center h-screen bg-blue-500 bg-opacity-80">
      <h2 className="text-white text-[3vw] font-bold mb-6">
        {`LEVEL ${level} COMPLETE`}</h2>
      <button
        onClick={handlePlayAgain}
        className="bg-white text-blue-600 text-[2vw] font-bold px-6 py-3 rounded-lg shadow-md mb-4 w-60 hover:bg-gray-200"
      >
        PLAY AGAIN
      </button>
      <button
        onClick={handleNextLevel}
        className="bg-white text-blue-600 text-[2vw] font-bold px-6 py-3 rounded-lg shadow-md w-60 hover:bg-gray-200"
      >
        NEXT LEVEL
      </button>
    </div>
  );
};

export default LevelComplete;
