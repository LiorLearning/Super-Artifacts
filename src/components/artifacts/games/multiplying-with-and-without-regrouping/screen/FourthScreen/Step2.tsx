import { BaseProps } from "../../utils/types";
import { useGameState, useNarrations } from "../../state-utils";
import { images } from "../../utils/image";
import { TopNumber } from "../../components/topnumber";
import circle from "../../components/circle.gif";
import { useEffect, useRef, useState } from "react";
import { NewInput } from "@/components/ui/newinput";
import { formatMessage, goToStep } from "../../utils/helper";

const bounceKeyframes = `
  @keyframes bounce {
    0% { transform: translate(0, 0); }
    10% { transform: translate(1vh, -0.8vh) rotate(5deg); }
    20% { transform: translate(-1vh, 0.8vh) rotate(-5deg); }
    30% { transform: translate(1vh, 0.8vh) rotate(5deg); }
    40% { transform: translate(-1vh, -0.8vh) rotate(-5deg); }
    50% { transform: translate(0.8vh, 1vh) rotate(3deg); }
    60% { transform: translate(-0.8vh, -1vh) rotate(-3deg); }
    70% { transform: translate(0.5vh, -1vh) rotate(2deg); }
    80% { transform: translate(-0.5vh, 1vh) rotate(-2deg); }
    90% { transform: translate(0.3vh, -0.3vh) rotate(1deg); }
    100% { transform: translate(0, 0) rotate(0deg); }
  }
`;

const leftKeyframes = `
  @keyframes left {
    0% { transform: translateX(-2vh); opacity: 0; }
    50% { transform: translateX(-1vh); opacity: 0.5; }
    100% { transform: translateX(0); opacity: 1; }
  }
`;

const upKeyframes = `
  @keyframes up {
    0% { transform: translate(15vh, 22vh) rotate(0deg); }
    10% { transform: translate(14vh, 18vh) rotate(5deg); }
    20% { transform: translate(13vh, 14vh) rotate(10deg); }
    30% { transform: translate(12vh, 10vh) rotate(15deg); }
    40% { transform: translate(11vh, 6vh) rotate(20deg); }
    50% { transform: translate(10vh, 2vh) rotate(15deg); }
    60% { transform: translate(9vh, -0.5vh) rotate(10deg); }
    70% { transform: translate(8.5vh, -2.5vh) rotate(8deg); }
    80% { transform: translate(8vh, -4vh) rotate(5deg); }
    90% { transform: translate(7.6vh, -5.5vh) rotate(2deg); }
    100% { transform: translate(7.35vh, -6.5vh) rotate(0deg); }
  }
`;


// translate-y-[-6.5vh] translate-x-[7.35vh]
// translate-y-[22vh] translate-x-[15vh]

export default function Screen4Step2({ sendAdminMessage }: BaseProps) {

  const { gameStateRef, setGameStateRef } = useGameState();
  const narrations = useNarrations();

  const hasStarted = useRef(false);
  const [showRegroup, setShowRegroup] = useState(false);
  const [onRegroup, setOnRegroup] = useState(false);


  useEffect(() => {
    if (!hasStarted.current) {
      hasStarted.current = true;
      setTimeout(() => {
        if (narrations.Screen4Step2Message1) {
          sendAdminMessage(narrations.Screen4Step2Message1.role, formatMessage(narrations.Screen4Step2Message1.content, { a: number1 % 10 * number2 }));
        }
        setShowRegroup(true);
      }, 4000);
    }
  }, []);

  const { number1, number2 } = gameStateRef.current.state4;

  function handleRegroup() {
    setOnRegroup(prev => !prev);
    setTimeout(() => {
      goToStep('fourth', setGameStateRef, 3);
    }, 2000);
  }

  return (
    <div className="h-full flex justify-center items-center"
      style={{ backgroundImage: `url(${images.practiceBg})`, backgroundSize: '100% 100%' }}>

      {/* Add both keyframes animations */}
      <style>{bounceKeyframes + leftKeyframes + upKeyframes}</style>


      <div className="relative flex flex-col items-center justify-center gap-[2vh]">

        {onRegroup && <span
          className='absolute translate-y-[-6.5vh] translate-x-[7.35vh] text-[4vh] leading-none left-0 top-0 bg-[#ff8800] py-[0.5vh] text-white z-[20] w-[5vh] text-center'
          style={{
            animation: 'up 0.7s ease-out 1',
          }}
        >{(Number(number1.toString()[1]) * number2).toString()[0]}</span>}

        <div className='flex justify-center items-center gap-[1vh]'>
          <div className={`leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white opacity-30`}>{number1.toString()[0]}</div>
          <div className={`leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white`}>{number1.toString()[1]}</div>

          {/* {<img src={circle.src} alt="circle" className={`absolute top-0 left-0 translate-x-[7vh] -translate-y-[8vh] w-[15vh] h-[35vh]`} />} */}
        </div>

        <div className='flex justify-center items-center gap-[1vh]'>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center'>x</div>
          <div className='leading-none text-[6vh] py-[0.7vh] w-[7vh] text-center bg-white'>{number2}</div>
        </div>

        <div className='w-[20vh] border-[0.2vh] border-black'></div>

        <div className='flex justify-center items-center gap-[1vh]'>
          <NewInput
            value={''}
            onValueChange={() => { }}
            placeholder='?'
            className={`w-[7vh] bg-[#ff8800] py-[0.7vh] outline-none text-white placeholder:text-white z-[10] text-center text-[6vh] leading-none opacity-30`}
            disabled={true}
          />
          {!onRegroup ? <div className="h-[7.4vh] w-[7vh] bg-[#ff0000] py-[0.7vh] outline-none text-white placeholder:text-white z-[10] text-center flex justify-center items-center text-[6vh] leading-none overflow-hidden relative">
            <span
              className='text-[4vh]'
              style={{
                position: 'absolute',
                animation: 'bounce 3.5s ease-in-out infinite',
                transformOrigin: 'center',
                display: 'inline-block',
                padding: '0 0.5vh',
              }}
            >{Number(number1.toString()[1]) * number2}</span>
          </div> :
            <span
              className='text-[6vh] leading-none bg-[#5c9f00] py-[0.7vh] text-white z-[10] w-[7vh] text-center'
              style={{
                animation: 'left 0.3s ease-out 1',
              }}
            >{(Number(number1.toString()[1]) * number2) % 10}</span>}
        </div>

        {<span className={`${showRegroup ? 'opacity-100' : 'opacity-0 translate-y-[5vh]'} transition-all duration-2000`}><button className={`px-[4vh] py-[1vh] mt-[4vh] rounded-[2vh] leading-none text-[4.5vh] bg-[#5c9f00] text-white shadow-[-0.5vh_0.5vh_0_0_#55742c] hover:shadow-[-1vh_1vh_0_0_#55742c] hover:scale-[1.05] transition-all duration-200`} onClick={handleRegroup}>
          {'Regroup >>'}
        </button></span>}
      </div>
    </div>
  )
}
