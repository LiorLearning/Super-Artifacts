import { useEffect, useState } from 'react';
import { useGameState } from '../state-utils';
import { BaseProps } from '../utils/types';
import { resetGame } from '../utils/helper';

export default function Step4({ sendAdminMessage }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [incorrectAttempts, setIncorrectAttempts] = useState(0);

  // Sound playing function
  const playSound = (soundFile: string) => {
    try {
      const audio = new Audio(`/sounds/${soundFile}`);
      audio.volume = 0.5; // Set volume to 50%
      audio.play().catch(console.error);
    } catch (error) {
      console.error('Error playing sound:', error);
    }
  };

  useEffect(() => {
    // Only send message once when component mounts
    sendAdminMessage('agent', "What is the product of 3x × (2x - 1)?");
  }, []); // Empty dependency array

  const handleAnswerSelect = (answer: string) => {
    playSound('click2.mp3');
    setSelectedAnswer(answer);
    setGameStateRef(prevState => ({
      ...prevState,
      state1: {
        ...prevState.state1,
        selectedAnswer: answer
      }
    }));
  };

  const handleSubmit = () => {
    if (!selectedAnswer) return;

    setShowResult(true);

    if (selectedAnswer === 'B') {
      playSound('correct.mp3');
      sendAdminMessage('agent', "Correct! The product is 6x² - 3x.");
    } else {
      playSound('wrong.mp3');
      const newIncorrectAttempts = incorrectAttempts + 1;
      setIncorrectAttempts(newIncorrectAttempts);
      if (newIncorrectAttempts >= 2) {
        sendAdminMessage('agent', "The product is 6x² - 3x.");
      } else {
        sendAdminMessage('agent', "Incorrect. Look at your completed grid to find the right answer.");
      }
    }
  };

  const handlePlayAgain = () => {
    playSound('click2.mp3');
    resetGame(setGameStateRef);
    sendAdminMessage('agent', "Let's try another multiplication problem!");
  };

  const answers = [
    { id: 'A', text: 'x² - 3x', correct: false },
    { id: 'B', text: '6x² - 3x', correct: true },
    { id: 'C', text: '-x + 3x', correct: false }
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 bg-gradient-to-b from-blue-50 to-purple-50">
      <h1 className="text-4xl font-bold text-purple-800 mb-8">Step 4: Final Question</h1>
      
      {/* Question */}
      <div className="bg-white rounded-lg shadow-lg p-8 mb-8 max-w-2xl text-center">
        <h2 className="text-3xl font-semibold mb-6 text-gray-800">
          What is the product of 3x × (2x - 1)?
        </h2>
        
        {/* Multiple Choice Options */}
        <div className="space-y-4">
          {answers.map(answer => (
            <button
              key={answer.id}
              onClick={() => handleAnswerSelect(answer.id)}
              className={`
                w-full p-4 rounded-lg border-2 text-left transition-all duration-200
                ${selectedAnswer === answer.id 
                  ? 'border-purple-500 bg-purple-50' 
                  : 'border-gray-300 bg-gray-50 hover:bg-gray-100'
                }
                ${showResult && answer.correct 
                  ? 'border-green-500 bg-green-100' 
                  : ''
                }
                ${showResult && selectedAnswer === answer.id && !answer.correct 
                  ? 'border-red-500 bg-red-100' 
                  : ''
                }
              `}
              disabled={showResult}
            >
              <div className="flex items-center">
                <span className="text-2xl font-bold text-purple-600 mr-4">
                  {answer.id})
                </span>
                <span className="text-2xl font-semibold">
                  {answer.text}
                </span>
                {showResult && answer.correct && (
                  <span className="ml-auto text-green-600 text-xl">✓</span>
                )}
                {showResult && selectedAnswer === answer.id && !answer.correct && (
                  <span className="ml-auto text-red-600 text-xl">✗</span>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Feedback */}
      {showResult && (
        <div className={`
          rounded-lg p-6 mb-8 max-w-md text-center
          ${selectedAnswer === 'B' 
            ? 'bg-green-100 border-2 border-green-300' 
            : 'bg-red-100 border-2 border-red-300'
          }
        `}>
          <div className={`text-2xl font-bold mb-2 ${
            selectedAnswer === 'B' ? 'text-green-800' : 'text-red-800'
          }`}>
            {selectedAnswer === 'B' ? 'Correct!' : 'Incorrect'}
          </div>
          <div className={`text-lg ${
            selectedAnswer === 'B' ? 'text-green-700' : 'text-red-700'
          }`}>
            The correct answer is 6x² - 3x
          </div>
        </div>
      )}

      {/* Area Model Reminder */}
      <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-6 mb-8 max-w-lg">
        <h3 className="text-lg font-semibold text-blue-800 mb-3">Area Model Result:</h3>
        <div className="text-blue-700">
          <div>6 × (+x²) = 6x²</div>
          <div>3 × (-x) = -3x</div>
          <div className="border-t-2 border-blue-300 mt-2 pt-2 font-bold">
            Final answer: 6x² - 3x
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-4">
        {!showResult ? (
          <button 
            onClick={() => {
              playSound('click2.mp3');
              handleSubmit();
            }}
            className="px-8 py-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-lg font-semibold"
            disabled={!selectedAnswer}
          >
            Submit Answer
          </button>
        ) : (
          <button 
            onClick={handlePlayAgain}
            className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-lg font-semibold"
          >
            Play Again
          </button>
        )}
      </div>

      {/* Congratulations */}
      {showResult && selectedAnswer === 'B' && (
        <div className="text-center mt-8">
          <h2 className="text-3xl font-bold text-purple-800 mb-2">🎉 Congratulations! 🎉</h2>
          <p className="text-lg text-gray-700">You've mastered multiplying monomials by binomials!</p>
        </div>
      )}
    </div>
  );
} 