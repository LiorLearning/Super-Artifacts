import { BaseProps } from "../../utils/types";
import { useEffect, useRef, useState } from "react";
import { goToStep } from "../../utils/helper";
import { useGameState } from "../../state-utils";
import background1 from "../../assets/bg-big-without-chest.png"
import chest from '../../assets/chest-without-border.png'
import cover from '../../assets/codeCover.png'
import keycover from '../../assets/key-column-cover.png'
import NewKey from "../../components/newKey";
import bottomrock from '../../assets/bottomrock.png'





export default function Screen1Step0({ sendAdminMessage }: BaseProps) {

  const { gameStateRef, setGameStateRef } = useGameState();
  const hasGameStartedRef = useRef(false);
  const decimalClassName = 'w-[4vh] h-[4vh] py-[0.4vh]  text-[3vh] leading-none text-center bg-white outline-none border-[0.2vh] border-[#9c9b9b] rounded-md'

  const [keyInputShadow, setKeyInputShadow] = useState(false);
  const [showColumn, setShowColumn] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const [showKeyShadow, setShowKeyShadow] = useState(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      sendAdminMessage('agent', `In front of you, is a treasure with a decimal code. Can you observe the clues and open the chest?`);
      setTimeout(() => {
        setKeyInputShadow(true);
      }, 2000);
    }
  }, []);

  useEffect(() => {
    if (showColumn) {
      sendAdminMessage('agent', `Woah. Will this help us open the chest, or unlock the code? Can you spot the next clue.`);
    } 
  }, [showColumn])

  useEffect(() => {
    if(showKey) {
      sendAdminMessage('agent', `Let's use this key to get to the code.`);
      setTimeout(() => {
        goToStep('first', setGameStateRef, 1);
      }, 4000);
    }
  }, [showKey])


  useEffect(() => {

  }, [showKeyShadow])

  return (
    <div className="mx-auto max-h-screen overflow-hidden relative" style={{ backgroundImage: `url(${background1.src})`, backgroundSize: '100% 100%' }}>
      <div className='relative min-h-screen min-w-full pr-[5vw] translate-y-[10vh] flex justify-center items-center'>
        <img src={chest.src}
          className='absolute scale-[1.2] z-10 w-[83vh] h-auto'
          alt="chest"
        />

        <img src={keycover.src}
          className={`absolute w-[19vh] z-20 -translate-y-[1.42vh] h-auto transition-all duration-500 cursor-pointer ${keyInputShadow ? 'shadow-yellow-pulse' : ''} ${showColumn ? 'translate-x-[20vh] opacity-0' : 'translate-x-[3.5vh] opacity-100'}`}
          alt="cover"
          onClick={() => {
            setShowKeyShadow(true);
            setShowColumn(true);
            setKeyInputShadow(true);
          }}
        />

        <div className={`absolute transition-all duration-500  cursor-pointer  ${showKey ? 'scale-[0.6] z-50 translate-x-[20vw] translate-y-[20vh] rotate-0' : 'scale-[0.4] z-20 translate-x-[27.8vw] translate-y-[18.7vh] rotate-[5rad]'}`}
          onClick={() => {
            setShowKey(true);
            setShowKeyShadow(false);
          }}>

          <NewKey n={gameStateRef.current.state1.key.numerator} a={gameStateRef.current.state1.key.denominator_1} b={gameStateRef.current.state1.key.denominator_2} isActive={true} className={`${showKeyShadow ? 'shadow-yellow-pulse' : ''}`} />
        </div>

        <img src={cover.src} alt="" className="absolute z-10 w-[22vh] translate-x-[3.3vh] -translate-y-[24.2vh]" />


        <div className={`absolute flex justify-center items-center gap-[0.5vw] z-10 translate-x-[3.5vh] -translate-y-[24.2vh] opacity-55`}>
          <div className={decimalClassName}></div>
          <div className='border-[0.5vh] mt-[2vh] h-0 rounded-full border-white'></div>
          <div className={decimalClassName}></div>
        </div>
      </div>


      <img src={bottomrock.src} className={`absolute left-0 bottom-0 w-[11vw] h-[15vh] ${showKey ? '-z-10' : ''}`} alt="bottomrock" />

      <style jsx>{`
        .shadow-yellow-pulse {
          filter: drop-shadow(0 0 20px yellow) drop-shadow(0 0 20px yellow);
          animation: pulse 1s infinite;
        }

        @keyframes pulse {
          0% {
        filter: drop-shadow(0 0 10px yellow);
          }
          50% {
        filter: drop-shadow(0 0 20px yellow) drop-shadow(0 0 20px yellow);
          }
          100% {
        filter: drop-shadow(0 0 10px yellow) ;
          }
        }
      `}</style>
    </div>
  )
}