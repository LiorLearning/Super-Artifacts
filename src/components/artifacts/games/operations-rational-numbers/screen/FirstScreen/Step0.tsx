import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { goToStep } from '../../utils/helper';


interface Screen1Step0Props extends BaseProps {
  
}

type InteractionStep = 'approach' | 'factorize' | 'cancel' | 'simplify' | 'done';

export default function Screen1Step0({ sendAdminMessage }: Screen1Step0Props) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const hasGameStartedRef = useRef(false);
  
  const [interactionStep, setInteractionStep] = useState<InteractionStep>('approach');
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [numeratorInput, setNumeratorInput] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);


  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      
      if (narration.Screen1Step0Message1.send) {
        sendAdminMessage(narration.Screen1Step0Message1.role, narration.Screen1Step0Message1.content);
      }
    }
  }, []);

  const handleOptionSelect = (option: string) => {
    setSelectedOption(option);
    
    if (option === 'help') {
      // Student chose "I don't know, I need help"
      setAttempts(prev => prev + 1);
      sendAdminMessage("admin", `Student chose "I don't know, I need help" for step ${interactionStep}. Provide gentle Socratic guidance without giving away the answer directly.`);
      setShowFeedback(true);
      return;
    }
    
    // Handle correct vs incorrect responses based on current step
    switch (interactionStep) {
      case 'approach':
        if (option === 'factor') {
          // Correct approach
          setInteractionStep('factorize');
          if (narration.Screen1Step0Message2?.send) {
            setTimeout(() => {
              sendAdminMessage(narration.Screen1Step0Message2.role, narration.Screen1Step0Message2.content);
            }, 800);
          }
        } else {
          // Incorrect approach
          setAttempts(prev => prev + 1);
          sendAdminMessage("admin", `Student chose "${option}" but the correct approach is to factor first. Guide them with a Socratic question about what to do with rational expressions.`);
          setShowFeedback(true);
        }
        break;
        
      case 'factorize':
        if (option === 'cancel') {
          // Correct - cancel common factors
          setInteractionStep('cancel');
          if (narration.Screen1Step0Message3?.send) {
            setTimeout(() => {
              sendAdminMessage(narration.Screen1Step0Message3.role, narration.Screen1Step0Message3.content);
            }, 600);
          }
        } else {
          // Incorrect
          setAttempts(prev => prev + 1);
          sendAdminMessage("admin", `Student chose "${option}" but should cancel the common factor (x+1). Guide them to see matching factors in numerator and denominator.`);
          setShowFeedback(true);
        }
        break;
        
      case 'cancel':
        setTimeout(() => setInteractionStep('simplify'), 800);
        break;
    }
  };

  const handleNumeratorSubmit = () => {
    const cleanInput = numeratorInput.trim();
    
    if (cleanInput === '1') {
      setInteractionStep('done');
      
      // Send final success message
      if (narration.Screen1Step0Message4?.send) {
        setTimeout(() => {
          sendAdminMessage(narration.Screen1Step0Message4.role, narration.Screen1Step0Message4.content);
        }, 500);
      }
    } else if (cleanInput === '0' || cleanInput === '') {
      // Give specific feedback for common errors
      alert("Remember, when every factor cancels, a hidden '1' remains.");
    } else {
      alert("Not quite right. What's left after canceling (x + 1)?");
    }
  };



  const renderFraction = () => {
    switch (interactionStep) {
      case 'approach':
        return (
          <div className="text-6xl lg:text-7xl text-center font-semibold" style={{ color: '#374151', fontWeight: 600 }}>
            <div className="mb-4">(x + 1)</div>
            <div className="border-t-8 pt-4 px-8" style={{ borderColor: '#6366F1' }}>(2x + 2)</div>
          </div>
        );
      
      case 'factorize':
        return (
          <div className="text-6xl lg:text-7xl text-center font-semibold" style={{ color: '#374151', fontWeight: 600 }}>
            <div className="mb-4 transform transition-all duration-300 animate-scale-in" style={{ color: '#6366F1' }}>(x + 1)</div>
            <div className="border-t-8 pt-4 px-8 transform transition-all duration-300" style={{ borderColor: '#6366F1' }}>
              <span className="inline-block transition-all duration-300" style={{ opacity: 0.4 }}>2</span>
              <span className="mx-2" style={{ opacity: 0.4 }}>·</span>
              <span className="inline-block transition-all duration-300 animate-scale-in" style={{ color: '#6366F1' }}>(x + 1)</span>
            </div>
          </div>
        );
      
      case 'cancel':
      case 'simplify':
      case 'done':
        return (
          <div className="flex flex-col lg:flex-row items-center justify-center space-y-8 lg:space-y-0 lg:space-x-12">
            {/* Left side - Original expression with cancellation */}
            <div className="text-4xl lg:text-5xl text-center font-semibold" style={{ color: '#374151', fontWeight: 600 }}>
            <div className="mb-4">
                <span className="relative inline-block" style={{ color: '#6366F1', opacity: 0.4 }}>
                  (x + 1)
                  <span 
                    className="absolute top-1/2 left-0 w-full h-0.5 transform -translate-y-1/2 -rotate-12"
                    style={{ 
                      backgroundColor: '#4338CA',
                      animation: 'drawLine 0.5s ease-out'
                    }}
                  ></span>
                </span>
              </div>
              <div className="border-t-4 pt-4 px-6" style={{ borderColor: '#6366F1' }}>
                <span style={{ opacity: 0.7 }}>2</span> · <span className="relative inline-block" style={{ color: '#6366F1', opacity: 0.4 }}>
                  (x + 1)
                  <span 
                    className="absolute top-1/2 left-0 w-full h-0.5 transform -translate-y-1/2 -rotate-12"
                    style={{ 
                      backgroundColor: '#4338CA',
                      animation: 'drawLine 0.5s ease-out'
                    }}
                  ></span>
                </span>
              </div>
            </div>

            {/* Equals sign */}
            <div className="text-6xl lg:text-7xl font-bold animate-fade-in" style={{ color: '#4F46E5' }}>
              =
            </div>

            {/* Right side - Simplified expression */}
            <div className="text-6xl lg:text-7xl text-center font-semibold" style={{ color: '#374151', fontWeight: 600 }}>
              <div className="mb-4 flex justify-center items-center">
                {interactionStep === 'done' ? (
                  <span className="animate-scale-in" style={{ color: '#10B981' }}>1</span>
                ) : interactionStep === 'simplify' ? (
                  <input
                    type="text"
                    value={numeratorInput}
                    onChange={(e) => setNumeratorInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleNumeratorSubmit()}
                    className="px-4 py-2 text-6xl lg:text-7xl rounded-xl w-24 text-center border-2 shadow-sm bg-white"
                    style={{ 
                      borderColor: '#D1D5DB',
                      boxShadow: '0 4px 24px 0 rgba(99,102,241,0.05)',
                      fontWeight: 600
                    }}
                    placeholder="?"
                    autoFocus
                  />
                ) : (
                  <span className="text-gray-400">?</span>
                )}
              </div>
              <div className="border-t-8 pt-4 px-8" style={{ borderColor: '#6366F1' }}>
                2
              </div>
            </div>
          </div>
        );
    }
  };

  const renderMultipleChoiceButtons = (options: { text: string; value: string; }[]) => {
    return (
      <div className="flex flex-col justify-center items-center gap-4 max-w-xl mx-auto">
        {options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleOptionSelect(option.value)}
            className={`px-8 py-4 rounded-2xl font-semibold text-lg shadow-lg active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 border-2 w-full ${
              showFeedback && selectedOption === option.value
                ? option.value === 'help' 
                  ? 'border-yellow-400 bg-yellow-50'
                  : 'border-red-400 bg-red-50'
                : ''
            }`}
            style={{ 
              background: option.value === 'help' ? '#F59E0B' : '#4F46E5',
              color: '#fff', 
              borderColor: option.value === 'help' ? '#D97706' : '#4338CA',
              boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)', 
              fontWeight: 600 
            }}
            onMouseOver={e => (e.currentTarget.style.background = option.value === 'help' ? '#D97706' : '#4338CA')}
            onMouseOut={e => (e.currentTarget.style.background = option.value === 'help' ? '#F59E0B' : '#4F46E5')}
          >
            {option.text}
          </button>
        ))}
      </div>
    );
  };

  const renderControls = () => {
    switch (interactionStep) {
      case 'approach':
        return (
          <div className="text-center space-y-8">
            <p className="text-2xl mb-6" style={{ color: '#6B7280', fontWeight: 500 }}>
              How do you approach this problem?
            </p>
            {renderMultipleChoiceButtons([
              { text: "Factor the denominator first", value: "factor" },
              { text: "Cross multiply the fractions", value: "cross-multiply" },
              { text: "I don't know, I need help", value: "help" }
            ])}
          </div>
        );
      
      case 'factorize':
        return (
          <div className="text-center space-y-8">
            <p className="text-2xl mb-6" style={{ color: '#6B7280', fontWeight: 500 }}>
              What should we do next?
            </p>
            {renderMultipleChoiceButtons([
              { text: "Cancel the common factor (x+1)", value: "cancel" },
              { text: "Add the numerator and denominator", value: "add" },
              { text: "I don't know, I need help", value: "help" }
            ])}
          </div>
        );
      
      case 'cancel':
        setTimeout(() => setInteractionStep('simplify'), 800);
        return null;
      
      case 'simplify':
        return (
          <div className="text-center space-y-8">
            <p className="text-2xl mb-6" style={{ color: '#6B7280', fontWeight: 500 }}>
              After cancelling, what remains in the numerator?
            </p>
            <div className="flex justify-center">
              <button
                onClick={handleNumeratorSubmit}
                className="px-10 py-4 rounded-2xl font-semibold text-lg shadow-lg active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                style={{ background: '#4F46E5', color: '#fff', boxShadow: '0 4px 24px 0 rgba(99,102,241,0.10)', fontWeight: 600 }}
                onMouseOver={e => (e.currentTarget.style.background = '#4338CA')}
                onMouseOut={e => (e.currentTarget.style.background = '#4F46E5')}
              >
                Submit
              </button>
            </div>
          </div>
        );
      
      case 'done':
        return (
          <div className="text-center space-y-8">
            <p className="text-2xl mb-6" style={{ color: '#10B981', fontWeight: 500 }}>
              Great work! What would you like to do next?
            </p>
            <div className="flex flex-col justify-center gap-4 max-w-xl mx-auto">
              <button
                onClick={() => {
                  setInteractionStep('approach');
                  setSelectedOption('');
                  setNumeratorInput('');
                  setAttempts(0);
                  setShowFeedback(false);
                }}
                className="px-10 py-4 rounded-2xl font-semibold text-lg shadow-lg active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-300"
                style={{ background: '#8B5CF6', color: '#fff', boxShadow: '0 4px 24px 0 rgba(139,92,246,0.10)', fontWeight: 600 }}
                onMouseOver={e => (e.currentTarget.style.background = '#7C3AED')}
                onMouseOut={e => (e.currentTarget.style.background = '#8B5CF6')}
              >
                Try Again
              </button>
              <button
                onClick={() => goToStep('first', setGameStateRef, 1)}
                className="px-10 py-4 rounded-2xl font-semibold text-lg shadow-lg active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-300"
                style={{ background: '#10B981', color: '#fff', boxShadow: '0 4px 24px 0 rgba(16,185,129,0.10)', fontWeight: 600 }}
                onMouseOver={e => (e.currentTarget.style.background = '#059669')}
                onMouseOut={e => (e.currentTarget.style.background = '#10B981')}
              >
                Continue
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-0" style={{ background: '#F9FAFB', fontFamily: 'Work Sans, Arial, Helvetica, sans-serif' }}>
      {/* Add custom CSS for animations */}
      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-2px); }
          75% { transform: translateX(2px); }
        }
        @keyframes fade-in {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes scale-in {
          0% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }
        @keyframes fade-out {
          0% { opacity: 1; }
          100% { opacity: 0.3; }
        }
        @keyframes slide-up {
          0% { transform: translateY(0); }
          100% { transform: translateY(-4px); }
        }
        .animate-shake {
          animation: shake 0.4s ease-in-out;
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
        .animate-fade-out {
          animation: fade-out 0.5s ease-out;
        }
        .animate-slide-up {
          animation: slide-up 0.5s ease-out;
        }
        .ease-spring {
          transition-timing-function: cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }
        @keyframes drawLine {
          0% { 
            width: 0; 
            left: 50%; 
          }
          100% { 
            width: 100%; 
            left: 0; 
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-scale-in,
          .animate-fade-out,
          .animate-slide-up {
            animation: none;
          }
        }
      `}</style>
      
      {/* Header with Step1 styling */}
      <div className="w-full flex flex-col items-center mb-12">
        <h1 className="text-2xl sm:text-3xl md:text-4xl mb-8 text-center" style={{ color: '#6366F1', fontWeight: 700 }}>
          Simplify Rational Expressions
        </h1>
      </div>

      {/* Main Content Card */}
      <div className="bg-white rounded-2xl p-12 shadow-lg mb-8 min-h-[300px] flex items-center justify-center" style={{ boxShadow: `7px 7px var(--card-shadow-blur, 0px) 0 rgba(99,102,241,0.10)` }}>
        {renderFraction()}
      </div>
      
      <div className="max-w-3xl w-full px-8">
        {renderControls()}
      </div>
    </div>
  );
}