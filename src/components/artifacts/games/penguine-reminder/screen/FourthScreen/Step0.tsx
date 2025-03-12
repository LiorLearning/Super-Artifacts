import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useGameState } from "../../state-utils";
import { sounds } from "../../utils/sound";
import { images } from "../../utils/image";
import DivisionExpression from "../../components/Helpbox";
import { goToStep } from "../../utils/helper";

interface Screen4Step0Props extends BaseProps {
  sliderValue: number;
  setSliderValue: (sliderValue: number) => void;
}

export default function Screen4Step0({ sendAdminMessage, sliderValue, setSliderValue }: Screen4Step0Props) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const [transition, setTransition] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isLost, setIsLost] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [helpFading, setHelpFading] = useState(false);
  const [shakeGroup, setShakeGroup] = useState(false);
  const [shakeLeft, setShakeLeft] = useState(false);
  const [groupValue, setGroupValue] = useState('');
  const [leftValue, setLeftValue] = useState('');
  const [groupInputColor, setGroupInputColor] = useState('');
  const [leftInputColor, setLeftInputColor] = useState('');
  const [showGroupIcon, setShowGroupIcon] = useState<'correct' | 'wrong' | null>(null);
  const [showLeftIcon, setShowLeftIcon] = useState<'correct' | 'wrong' | null>(null);
  const hasGameStartedRef = useRef(false);
  const wrongAttemptRef = useRef(1);
  
  const number1 = gameStateRef.current.state4.number1;
  const number2 = gameStateRef.current.state4.number2;
  const number3= number1/number2
  const unit = number1 % 10;

  useEffect(() => {
    if (showHelp) {
      const timer = setTimeout(() => {
        setHelpFading(true);
        setTimeout(() => {
          setShowHelp(false);
          setHelpFading(false);
        }, 500);
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [showHelp]);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      sendAdminMessage('agent', `Can you make this easier for Tilo by breaking ${number1} into two parts using slider?`);
      setTimeout(() => {
        setTransition(true);
        sounds.woosh();
      }, 2000);
    }
  }, []);

  function onCorrect() {
    sendAdminMessage(
      'agent',
      `Awesome, ${number1} x ${number2} is same as ${number1 - unit} times ${number2} plus ${number1 % 10} times ${number2}`
    );
    setIsCorrect(true);
  }

  function validateGroup(value: string) {
    const correctGroupValue = Math.floor(number1 / number3);
    console.log(correctGroupValue)
   if(value){
    if (parseInt(value) !== correctGroupValue) {
      setGroupInputColor('red');
      setShowGroupIcon('wrong');
      sounds.wrong()

      setTimeout(() => {
        setGroupInputColor('');
        setShowGroupIcon(null);
      }, 1000);
      setTimeout(() => {
        setShakeGroup(true);
        setTimeout(() => setShakeGroup(false), 500);
      }, 2000);
    } else {
      setShowGroupIcon('correct');
      sounds.right()
      setTimeout(() => {
        // setShowGroupIcon(null);
      }, 1000);
    }
   }
  }

  function validateLeft(value: string) {
    const correctLeftValue = number1 % number2;
    if(value){
      if (parseInt(value) !== correctLeftValue) {
        setLeftInputColor('red');
        setShowLeftIcon('wrong');
        sounds.wrong()
        setTimeout(() => {
          setLeftInputColor('');
          setShowLeftIcon(null);
        }, 1000);
        setTimeout(() => {
          setShakeLeft(true);
          setTimeout(() => setShakeLeft(false), 500);
        }, 2000);
      } else {
        setShowLeftIcon('correct');
        sounds.right()
        setTimeout(() => {
          // setShowLeftIcon(null);
        if (showGroupIcon=="correct")
           {
            sounds.complete()
            goToStep('fourth', setGameStateRef, 1);

           }

        }, 1000);
      }
    }
  }

  const [numPenguinsAvailable, setNumPenguinsAvailable] = useState(number1);
  const numDropBoxes = Math.floor(number1 / number2);
  const [droppedPenguins, setDroppedPenguins] = useState<(number[])[]>(Array(numDropBoxes).fill([]));
  const [selectedPenguins, setSelectedPenguins] = useState<number[]>([]);

  const availablePenguins: number[] = [];
  for (let i = 0; i < numPenguinsAvailable; i++) {
    if (!droppedPenguins.flat().includes(i)) {
      availablePenguins.push(i);
    }
  }

  const handlePenguinClick = (penguinIndex: number) => {
    setSelectedPenguins(prev => {
      if (prev.includes(penguinIndex)) {
        return prev.filter(index => index !== penguinIndex);
      } else if (prev.length < number2) {
        return [...prev, penguinIndex];
      }
      return prev;
    });
  };

  const handleBoxClick = (boxIndex: number) => {
    if (selectedPenguins.length > 0 && droppedPenguins[boxIndex].length + selectedPenguins.length <= number2) {
      setDroppedPenguins(prev => {
        const newDropped = [...prev];
        newDropped[boxIndex] = [...newDropped[boxIndex], ...selectedPenguins];
        return newDropped;
      });
      setSelectedPenguins([]);
      if (droppedPenguins.flat().length + selectedPenguins.length === numDropBoxes * number2) {
        onCorrect();
      }
    }
  };

  return (
    <div className="relative bg-[#B9F7FF] min-h-screen overflow-hidden flex flex-col items-center " style={{paddingBottom:droppedPenguins.flat().length === numDropBoxes * number2?"10vh":0}}>
      <div
        className="w-full h-[55vh]"
        style={{ backgroundImage: `url(${images.sky})`, backgroundSize: "100% 100%" }}
      ></div>
      <div
        className="absolute top-[45vh] left-0 w-full h-[15vh] bg-center"
        style={{ backgroundImage: `url(${images.icesurface})`, backgroundSize: "100% 100%" }}
      ></div>
      <div
        className="w-full h-[55vh]"
        style={{ backgroundImage: `url(${images.surface})`, backgroundSize: "100% 100%" }}
      ></div>

      <div className="absolute top-0 left-5 w-[160px] text-center bg-white text-xl font-bold mt-4 pd-2 rounded">
        <p className="text-[2vw] pd-2">
          Penguins: {numPenguinsAvailable}
        </p>
      </div>

      <button
        className="absolute top-5 right-5 bg-#0578BD text-white pl-2 rounded text-[1.6vh] border pl-5 pr-5" style={{backgroundColor:"#0578BD"}}
        onClick={() => setShowHelp(true)}
      >
        <p className="text-[1.6vw]">Help Me!</p>
      </button>

      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute" style={{ top: 510, left: 300, pointerEvents: 'auto' }}>
          <div className="grid grid-cols-3 gap-4">
            {droppedPenguins.map((penguins, boxIndex) => (
              <div
                key={boxIndex}
                onClick={() => handleBoxClick(boxIndex)}
                className="border-2 border-dashed border-gray-500 flex items-center justify-center relative cursor-pointer transition-all duration-500"
                style={{
                  width: "25vh",
                  height: "20vh",
                  backgroundImage: `url(${images.surfascebox})`,
                  backgroundSize: "cover",
                }}
              >
                {penguins.map((penguinIndex) => (
                  <div key={penguinIndex} className="transition-all duration-500 mb-10" style={{              
                        transform: `translate(${Math.random() * 20}px, ${penguinIndex % 2 === 0 ? 0 : 20}px)`, 
                }}>
                    <Image src={images.pengiune} alt="penguin" width={30} height={40} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div
          className="absolute"
          style={{ bottom:"55vh", left:10, pointerEvents: 'auto', maxWidth: '90vw', width:'100vh' }}
        >
          <div className="flex flex-wrap justify-center">
            {availablePenguins.map((penguinIndex, index) => (
              <div
                key={penguinIndex}
                onClick={() => handlePenguinClick(penguinIndex)}
                className={`cursor-pointer p-1 transition-colors duration-300 rounded-md ${
                  selectedPenguins.includes(penguinIndex) ? 'bg-green-100' : ''
                }`}
                style={{
                  transform: `translate(${Math.random() * 20}px, ${index % 2 === 0 ? 0 : 20}px)`, 
                  marginBottom: '5px',
                }}
              >
                <Image src={images.pengiune} alt="penguin" width={35} height={35} />
              </div>
            ))}
          </div>
        </div>

        {
        droppedPenguins.flat().length === numDropBoxes * number2 && 
        (
          <div className="absolute bottom-0 left-0 w-full bg-white p-4 rounded shadow-lg text-center pointer-events-auto">
            <div className="flex flex-row items-center justify-center gap-2 mt-2">
              <p className="text-[2.6vw]">
                We divided {numPenguinsAvailable} into {numDropBoxes} groups, to get
              </p>
              <div className="relative">
                <input
                  type="number"
                  value={groupValue}
                  onChange={(e) => {
                    setGroupValue(e.target.value);
                    validateGroup(e.target.value);
                  }}
                  className={`w-16 h-16 text-3xl text-center bg-white border-2 border-black rounded-lg shadow-[-2px_2px_0px_rgba(0,0,0,1)] ${shakeGroup ? 'animate-shake' : ''}`}
                  style={{ borderColor: groupInputColor }}
                  placeholder="?"
                />
                {showGroupIcon === 'correct' && (
                  <span className="absolute right-[-20px] top-1/2 transform -translate-y-1/2 text-green-500 text-3xl">✔️</span>
                )}
                {showGroupIcon === 'wrong' && (
                  <span className="absolute right-[-20px] top-1/2 transform -translate-y-1/2 text-red-500 text-3xl">❌</span>
                )}
              </div>
              <span className="text-[2.6vw]">in each group with</span>
              <div className="relative">
                <input
                  type="number"
                  value={leftValue}
                  onChange={(e) => {
                    setLeftValue(e.target.value);
                    validateLeft(e.target.value);
                  }}
                  className={`w-16 h-16 text-3xl text-center bg-white border-2 border-black rounded-lg shadow-[-2px_2px_0px_rgba(0,0,0,1)] ${shakeLeft ? 'animate-shake' : ''}`}
                  style={{ borderColor: leftInputColor }}
                  placeholder="?"
                />
                {showLeftIcon === 'correct' && (
                  <span className="absolute right-[-20px] top-1/2 transform -translate-y-1/2 text-green-500 text-3xl">✔️</span>
                )}
                {showLeftIcon === 'wrong' && (
                  <span className="absolute right-[-20px] top-1/2 transform -translate-y-1/2 text-red-500 text-3xl">❌</span>
                )}
              </div>
              <span className="text-[2.6vw]">left.</span>
            </div>
          </div>
        )}

        {showHelp && (
          <div 
            className={` z-50 ml-auto w-[45vh] mt-[5vh] transition-all duration-500 ${helpFading ? 'opacity-0' : 'opacity-100'}`}  style={{marginLeft:'auto'}}
          >
            <DivisionExpression/>
          </div>
        )}
      </div>
    </div>
  );
}