import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useGameState } from "../../state-utils";
import { sounds } from "../../utils/sound";
import { images } from "../../utils/image";
import DivisionExpression from "../../components/Helpbox";
import { goToStep } from "../../utils/helper";
import SvgIcon from "../../utils/svg/Polygon";
import Penguins from "../../components/Penguines";
import { NewInput } from "@/components/ui/newinput";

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
  const [selectedBox, setSelectedbox] = useState<number | null>(null);
  const [leftValue, setLeftValue] = useState('');
  const [groupInputColor, setGroupInputColor] = useState('');
  const [groupedPenguine, setGroupedPenguine] = useState<number[]>([]);
  const [leftInputColor, setLeftInputColor] = useState('');
  const [showGroupIcon, setShowGroupIcon] = useState<'correct' | 'wrong' | null>(null);
  const [showLeftIcon, setShowLeftIcon] = useState<'correct' | 'wrong' | null>(null);
  const hasGameStartedRef = useRef(false);
  const wrongAttemptRef = useRef(1);
  const [dividend, setDividend] = useState<string>("");
  const [divisor, setDivisor] = useState<string>("");
  const [quotient, setQuotient] = useState<string>("");
  const [remainder, setRemainder] = useState<string>("");
  const containerRef = useRef<HTMLDivElement>(null);

  // New animation trigger states
  const [highlightTotal, setHighlightTotal] = useState(false);
  const [switchSurface, setSwitchSurface] = useState(false);
  const [highlightBox4, setHighlightBox4] = useState(false);
  const [highlightAvailable, setHighlightAvailable] = useState(false);
  // NEW: Grouping animation state
  const [groupingAnimation, setGroupingAnimation] = useState(false);

  const colors: string[] = [
    "#F58A42", "#F58A42", "#F5F242", "#B20707", "#42F566", "#C842F5"
  ];
  const pcolo = '#009EFF';
  const [selectedgrp, setselectedgrp] = useState<number | null>(null);
  const number1 = gameStateRef.current.state4.number1;
  const number2 = gameStateRef.current.state4.number2;
  const number3 = number1 / number2;
  const unit = number1 % 10;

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

  useEffect(() => {
    console.log("Grouped Penguins updated: ", groupedPenguine);
  }, [groupedPenguine]);

  // onHelpClick handler that checks the division inputs and triggers animations accordingly
  const handleOnHelpClick = () => {
    if (!dividend || dividend != number1) {
      setHighlightTotal(true);
      setTimeout(() => setHighlightTotal(false), 2000);
    } else if (divisor != 5) {
      setSwitchSurface(true);
      setTimeout(() => setSwitchSurface(false), 4000);
    } else if (quotient != 4) {
      setHighlightBox4(true);
      setTimeout(() => setHighlightBox4(false), 2000);
    } else if (remainder != 1) {
      setHighlightAvailable(true);
      setTimeout(() => setHighlightAvailable(false), 2000);
    } else {
      console.log("All values are filled.");
    }
  };

  function onCorrect() {
    sendAdminMessage(
      'agent',
      `Awesome, ${number1} x ${number2} is same as ${number1 - unit} times ${number2} plus ${number1 % 10} times ${number2}`
    );
    setIsCorrect(true);
  }

  function validateGroup(value: string) {
    const correctGroupValue = Math.floor(number1 / number3);
    console.log(correctGroupValue);
    if (value) {
      if (parseInt(value) !== correctGroupValue) {
        setGroupInputColor('red');
        setShowGroupIcon('wrong');
        sounds.wrong();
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
        sounds.right();
        setTimeout(() => {
          // setShowGroupIcon(null);
        }, 1000);
      }
    }
  }

  function validateLeft(value: string) {
    const correctLeftValue = number1 % number2;
    if (value) {
      if (parseInt(value) !== correctLeftValue) {
        setLeftInputColor('red');
        setShowLeftIcon('wrong');
        sounds.wrong();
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
        sounds.right();
        setTimeout(() => {
          if (showGroupIcon === "correct") {
            sounds.complete();
            setShowHelp(true);
            handleOnHelpClick();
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
  const totalgroupspengu = groupedPenguine.reduce((acc: number, num: number) => acc + num, 0);
  for (let i = 0; i < numPenguinsAvailable - totalgroupspengu - droppedPenguins.flat()?.length; i++) {
    console.log(droppedPenguins.flat());
    availablePenguins.push(i);
  }

  const handlePenguinClick = (penguinIndex: number) => {
    setSelectedbox(null);
    setselectedgrp(null);
    setSelectedPenguins(prev => {
      if (prev.includes(penguinIndex)) {
        return prev.filter(index => index !== penguinIndex);
      } else if (prev.length < 6) {
        return [...prev, penguinIndex];
      }
      return prev;
    });
  };

  useEffect(() => {
    console.log(
      droppedPenguins,
      'leg',
      droppedPenguins.find((ite) => ite?.length !== 4 || ite.length !== 0)?.length
    );
   
    if (availablePenguins < 3 && droppedPenguins.find((ite) => ite?.length !== 4 && ite.length !== 0)?.length) {
      // Add icebox shake animation for 2 seconds
      const iceboxContainer = document.querySelector('.icebox-container');
      if (iceboxContainer) {
        iceboxContainer.classList.add('shake-animation');
        setTimeout(() => {
          iceboxContainer.classList.remove('shake-animation');
        }, 2000);
      }
      sounds.wrong();
      setDroppedPenguins(Array(numDropBoxes).fill([]));
      setselectedgrp(null);
      setGroupedPenguine([]);
    }
  }, [droppedPenguins]);
  

  const handleBoxClick = (boxIndex: number) => {
    if (selectedgrp !== null) {
      const groupSize = groupedPenguine[selectedgrp];
      const pg = Array.from({ length: groupSize }, (_, i) => i);
      console.log(selectedPenguins, pg);
      if (droppedPenguins[boxIndex].length + groupSize <= 6) {
        setDroppedPenguins(prev => {
          const newDropped = [...prev];
          newDropped[boxIndex] = [...newDropped[boxIndex], ...pg];
          return newDropped;
        });
        setGroupedPenguine(prev => prev.filter((_, idx) => idx !== selectedgrp));
        setselectedgrp(null);
        setSelectedPenguins([]);
        const newTotal = droppedPenguins.flat().length + groupSize;
        if (newTotal === numDropBoxes * number2) {
          onCorrect();
        }
      }
    } else {
      if (droppedPenguins[boxIndex]?.length > 0) {
        setSelectedbox(boxIndex);
        setSelectedPenguins([]);
      }
    }
  };

  const inputClassName =
    "p-[.2vh] w-[4.5vw] text-center text-[1.7vw] leading-none bg-[#fff] border-4 border-[#009EFF] rounded-[1.2vh] outline-none";

  useEffect(() => {
    if (containerRef.current) {
      setTimeout(() => {
        containerRef?.current?.scrollIntoView({ behavior: "smooth", block: "end" });
      }, 500);
    }
  }, [droppedPenguins]);
  
  useEffect(() => {
    if (remainder) {
      setTimeout(() => {
        if (remainder == 1) {
          sounds.complete();
          goToStep('fourth', setGameStateRef, 1);
        }
      }, 3000);
    }
  }, [remainder]);

  return (
    <div
      ref={containerRef}
      className="relative bg-[#B9F7FF] min-h-screen overflow-hidden flex flex-col items-center"
      style={{ paddingBottom: droppedPenguins.flat().length === numDropBoxes * number2 ? "8vh" : 0 }}
    >
      <div className="w-full h-[45vh]" style={{ backgroundImage: `url(${images.sky})`, backgroundSize: "100% 100%" }}></div>
      <div
        className="absolute top-[27vh] left-0 w-full h-[30vh] w-[57vw] bg-center"
        style={{ backgroundImage: `url(${images.icesurface})`, backgroundSize: "100% 100%" }}
      ></div>
      <div
        className="w-full h-[55vh]"
        style={{
          backgroundImage: `url(${images.surface})`,
          backgroundSize: "100% 100%",
          transition: "transform 0.4s",
        }}
      ></div>

      <div
        className={`absolute top-0 left-5 flex text-[2.1vw] p-3 text-center bg-white text-xl font-bold mt-4 pd-2 rounded-tl-[1rem] rounded-br-[1rem] ${highlightTotal ? "animate-pulse 3s bg-yellow-200 border-4 border-yellow-500" : ""}`}
      >
        <div className="text-[#1472AC] pr-1">Penguins</div>{"  "}
        {numPenguinsAvailable}
      </div>

      <button
        className="absolute top-5 right-5 bg-[#0578BD] text-white pl-2 rounded text-[1.6vh] border pl-5 pr-5"
        style={{ backgroundColor: "#0578BD" }}
      >
        <p className="text-[1.6vw]">Help Me!</p>
      </button>

      <div className=" absolute top-0 left-0 w-full h-full pointer-events-none">
        {/* Iceboxes Container */}
        <div
          className={` absolute icebox-container ${remainder === "1" ? "slide-out" : ""}`}
          style={{ top: "55vh", left: "20vw", pointerEvents: "auto" }}
        >
          <div className="grid grid-cols-3 gap-4">
            {droppedPenguins.map((penguins, boxIndex) => (
              <div
                key={boxIndex}
                onClick={() => handleBoxClick(boxIndex)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {}}
                className={`flex items-center  justify-center relative cursor-pointer transition-all duration-500 ${switchSurface ? "animate-pulse" : ""}`}
                style={{
                  width: "27vh",
                  height: "20vh",
                  backgroundImage: switchSurface
                    ? `url(${images.surfascebox2})`
                    : `url(${selectedBox === boxIndex ? images.surfascebox2 : images.surfascebox})`,
                  backgroundSize: "cover",
                }}
              >
                {penguins.map((penguinIndex) => (
                  <div
                    key={penguinIndex}
                    className={`transition-all duration-500 mb-10 ${highlightBox4 && penguins?.length === 4 ? "animate-pulse border-4 border-[#009EFF]" : ""}`}
                    style={{
                      transform: `translate(${Math.random() * 10}px, ${penguinIndex % 2 === 0 ? 0 : 10}px)`,
                    }}
                  >
                    <Image src={images.pengiune} alt="penguin" width={28} height={35} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Grouped Penguins and Available Penguins */}
        <div
          className={`absolute ${highlightAvailable ? "shakebuzz" : ""}`}
          style={{ bottom: `${54 - (selectedPenguins?.length ? 2 : 0)}vh`, pointerEvents: "auto", width: "43vw" }}
        >
          <div className="flex flex-wrap" style={{ alignItems: "baseline", transform: `rotate(6deg)`, transformOrigin: "center" }}>
            {groupedPenguine?.map((item, idx) => {
              return (
                <div onClick={() => setselectedgrp(idx)} style={{ margin: "2vh", marginTop: `-${idx}vh` }} key={idx}>
                  <div style={{ marginLeft: item * 10, zIndex: 10 }}>
                    <SvgIcon glow={selectedgrp === idx} fill={colors[item - 1]} />
                  </div>
                  <div className="flex">
                    {Array(item)
                      .fill(null)
                      .map((_, it) => (
                        <Image
                          key={`${idx}-${it}`}
                          style={{
                            transform: "rotate(-5deg)",
                            marginRight: it > 1 ? -(it * 6) : 0,
                            marginLeft: it < 2 ? -(it * 15) : it === 2 ? -15 : 0,
                            zIndex: 10,
                          }}
                          src={images.pengiune}
                          alt="penguin"
                          width={35}
                          height={35}
                        />
                      ))}
                  </div>
                  <div
                    style={{
                      position: "relative",
                      height: "3vh",
                      width: `${item * 2 + 4}vh`,
                      borderRadius: "50%",
                      marginTop: "-1.3vh",
                      backgroundColor: colors[item - 1],
                      transform: "perspective(200px) rotateX(60deg)",
                      boxShadow: selectedgrp === idx ? `0 0 24px 10px ${colors[item - 1]}` : `0 0 2px 2px ${colors[item - 1]}`,
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        background: `linear-gradient(120deg, transparent, rgba(255,255,255,0.5), transparent)`,
                        transform: "translateX(-100%)",
                        animation: selectedgrp === idx ? "shine 2s infinite" : "",
                      }}
                    ></div>
                  </div>
                </div>
              );
            })}
            {availablePenguins.map((penguinIndex) => (
              <div
                key={penguinIndex}
                onClick={() => handlePenguinClick(penguinIndex)}
                className={`cursor-pointer p-1 transition-colors duration-300 rounded-md
                  ${highlightAvailable ? "animate-pulse border-4 border-[#009EFF]" : ""} ${
                  groupingAnimation && selectedPenguins.includes(penguinIndex) ? "group-animation" : ""
                }`}
                style={{
                  transform: `translate(${Math.random() * 10}px, ${penguinIndex % 2 === 0 ? 0 : 10}px)`,
                  animation: highlightAvailable ? "shakebuzz" : "",
                }}
              >
                {selectedPenguins.includes(penguinIndex) && (
                  <div>
                    <SvgIcon fill={colors[selectedPenguins.length - 1]} />
                  </div>
                )}
                <Image
                  style={{
                    transform: "rotate(-5deg)",
                    animation: "bounce 1s ease",
                    marginBottom: -penguinIndex,
                    animationIterationCount: 2,
                  }}
                  src={images.pengiune}
                  alt="penguin"
                  width={35}
                  height={35}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Group Button with Grouping Animation */}
        {selectedPenguins?.length > 1 && (
          <div
            onClick={() => {
              setGroupingAnimation(true);
              setTimeout(() => {
                console.log("Grouping...");
                setGroupedPenguine(prev => [...prev, selectedPenguins.length]);
                for (let i = 0; i < selectedPenguins.length; i++) {
                  availablePenguins.pop();
                }
                console.log(groupedPenguine);
                setSelectedPenguins([]);
                setGroupingAnimation(false);
              }, 1000); // Duration matches the CSS animation below.
            }}
            className="bg-white text-black left-[55vh] absolute top-[65vh] border-2 z-[100] cursor-pointer border border-[#3391BB] rounded-lg"
            style={{
              pointerEvents: "auto",
              fontSize: "2.1vw",
              padding: 20,
              paddingTop: 7,
              paddingBottom: 7,
              animation: "pop 1s ease-in-out infinite",
              boxShadow: "0px 10px 15px rgba(0,0,0,0.3)",
            }}
          >
            Group
          </div>
        )}

        {(selectedBox !== null || selectedgrp !== null) && (
          <div
            onClick={() => {
              console.log(selectedBox, droppedPenguins);
              setDroppedPenguins(prev => {
                const newDropped = [...prev];
                newDropped[selectedBox ?? 0] = [];
                return newDropped;
              });
              setGroupedPenguine(prev => {
                const newArr = [...prev];
                newArr.splice(selectedgrp, 1);
                return newArr;
              });
              setSelectedbox(null);
              setselectedgrp(null);
            }}
            className="bg-white text-black left-[55vh] absolute top-[65vh] border-2 z-[100] cursor-pointer border border-[#3391BB] rounded-lg"
            style={{
              pointerEvents: "auto",
              fontSize: "2.1vw",
              padding: 20,
              paddingTop: 7,
              paddingBottom: 7,
              animation: "pop 1s ease-in-out infinite",
              boxShadow: "0px 10px 15px rgba(0,0,0,0.3)",
            }}
          >
            Ungroup
          </div>
        )}

        {droppedPenguins.filter(it => it?.length !== 0)?.length > 4 && (
          <div className="absolute bottom-0 left-0 w-full bg-white p-2 border-2 border-[#009EFF] rounded-lg shadow-lg text-center pointer-events-auto">
            <div className="flex flex-row items-center text-[2vw] gap-2 mt-2" style={{ justifyContent: "space-evenly" }}>
              We divided{" "}
              <NewInput
                value={number1}
                onValueChange={(value) => setGroupValue(value)}
                className={inputClassName}
                correctValue={Math.floor(number1 / number3).toString()}
                placeholder="?"
              />
              into{" "}
              <NewInput
                value={Math.floor(number1/number2)}
                onValueChange={(value) => setGroupValue(value)}
                className={inputClassName}
                correctValue={Math.floor(number1 / number3).toString()}
                placeholder="?"
              />
              groups, to get{" "}
              <NewInput
                value={groupValue}
                onValueChange={(value) => setGroupValue(value)}
                className={inputClassName}
                correctValue={Math.floor(number2).toString()}
                placeholder="?"
                onCorrect={() => sounds.right()}
                onIncorrect={(attempt, correctAnswer) => {
             
                  sounds.wrong();
                  console.log(`Incorrect: ${attempt} (should be ${correctAnswer})`);
                }}
              />
              in each group with{" "}
              <NewInput
                value={leftValue}
                onValueChange={(value) => setLeftValue(value)}
                className={inputClassName}
                correctValue={Math.floor(number1 % number2).toString()}
                placeholder="?"
                onCorrect={() => {
                  sounds.right();
                  setShowHelp(true);
                }}
                onIncorrect={(attempt, correctAnswer) => {
                  // Disable the next input
                  sounds.wrong();
                  console.log(`Incorrect: ${attempt} (should be ${correctAnswer})`);
                }}
              />
              Left
              {showLeftIcon === "correct" && (
                <span className="absolute right-[-20px] top-1/2 transform -translate-y-1/2 text-green-500 text-3xl">✔️</span>
              )}
              {showLeftIcon === "wrong" && (
                <span className="absolute right-[-20px] top-1/2 transform -translate-y-1/2 text-red-500 text-3xl">❌</span>
              )}
            </div>
          </div>
        )}
        {showHelp&&(
          <div
            className={`z-50 ml-auto w-[75vh] mt-[2vh] transition-all duration-500 ${helpFading ? "opacity-0" : "opacity-100"}`}
            style={{ marginLeft: "auto" }}
          >
            <DivisionExpression
              dividend={dividend}
              setDividend={setDividend}
              divisor={divisor}
              setDivisor={setDivisor}
              quotient={quotient}
              setQuotient={setQuotient}
              remainder={remainder}
              setRemainder={setRemainder}
              helpButtonLabel="HELP ME!"
              onHelpClick={handleOnHelpClick}
            />
          </div>
        )}
      </div>
      <style jsx>{`
        @keyframes slideOutRight {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(100vw);
          }
        }
        .slide-out {
          animation: slideOutRight 3s ease-in-out forwards;
        }
        @keyframes shine {
          0% {
            transform: translateX(-100%);
          }
          50% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        @keyframes pop {
          0% {
            transform: perspective(500px) translateY(0) rotateX(0deg);
            box-shadow: 0px 5px 10px rgba(0, 0, 0, 0.2);
          }
          50% {
            transform: perspective(500px) translateY(-5px) rotateX(10deg);
            box-shadow: 0px 15px 20px rgba(0, 0, 0, 0.4);
          }
          100% {
            transform: perspective(500px) translateY(0) rotateX(0deg);
            box-shadow: 0px 5px 10px rgba(0, 0, 0, 0.2);
          }
        }
        /* Updated Cluster (ShakeBuzz) Animation for highlightAvailable:
           When highlightAvailable is true, the container shakes for 3 seconds */
        @keyframes shakebuzz {
          0% { transform: translateX(0); }
          10% { transform: translateX(-5px); }
          20% { transform: translateX(5px); }
          30% { transform: translateX(-5px); }
          40% { transform: translateX(5px); }
          50% { transform: translateX(-5px); }
          60% { transform: translateX(5px); }
          70% { transform: translateX(-5px); }
          80% { transform: translateX(5px); }
          90% { transform: translateX(-5px); }
          100% { transform: translateX(0); }
        }
        .shakebuzz {
          animation: shakebuzz 3s ease-in-out;
        }
        /* Updated Cluster Formation Animation for Grouping */
        @keyframes clusterFormation {
          0% {
            transform: translateX(0) scale(1);
            opacity: 1;
          }
          50% {
            transform: translateX(-15px) scale(0.98);
            opacity: 1;
          }
          100% {
            transform: translateX(-30px) scale(0.95);
            opacity: 1;
          }
        }
        .group-animation {
          animation: clusterFormation 1s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
          @keyframes shake-animation {
  0% { transform: translateX(0); }
  10% { transform: translateX(-5px); }
  20% { transform: translateX(5px); }
  30% { transform: translateX(-5px); }
  40% { transform: translateX(5px); }
  50% { transform: translateX(-5px); }
  60% { transform: translateX(5px); }
  70% { transform: translateX(-5px); }
  80% { transform: translateX(5px); }
  90% { transform: translateX(-5px); }
  100% { transform: translateX(0); }
}
.shake-animation {
  animation: shake-animation 2s ease-in-out;
}

      `}</style>
    </div>
  );
}
