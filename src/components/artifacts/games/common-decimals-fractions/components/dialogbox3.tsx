import { BaseProps } from "../utils/types";
import { images } from '../utils/image';
import { useNarrations } from "../state-utils";
import { useEffect } from "react";
import { useRef } from "react";

interface Dialogbox3Props extends BaseProps {
  onNext: () => void;
  numerator: number;
  denominator: number;
}

export default function Dialogbox3({ onNext, numerator, denominator, sendAdminMessage }: Dialogbox3Props) {
  const narration = useNarrations();

  const hasGameStarted = useRef(false);

  useEffect(() => {
    if (!hasGameStarted.current) {
      hasGameStarted.current = true;
      if(narration.Screen1Step5Message1.send) {
        narration.Screen1Step5Message1.send = false;
        sendAdminMessage(narration.Screen1Step5Message1.role, narration.Screen1Step5Message1.content);
      }
    }
  }, []);
  
  return (
    <div className='fixed inset-0 bg-black/50 z-50 flex items-center justify-center right-0 ml-[25.5%] w-[75%]'>
      <div className={`bg-black border-[1vh] rounded-[5vh] flex flex-col items-center w-[55%] py-[4vh] p-[3vh] text-white justify-center`}>

        <div style={{ backgroundImage: `url(${images.greenbanner})`, backgroundSize: '100% 100%', backgroundRepeat: 'no-repeat' }}
          className='w-[17vw] h-[6.5vw] flex justify-center items-center text-black gap-[1vh] pb-[1vw]'>
          <div className='flex flex-col justify-center items-center text-[1vw] ml-[2vh]'>
            <div className='bg-[#ffdc3e] leading-none w-[1.5vw] py-[0.1vw] text-center rounded-[0.2vw] border border-black shadow-[#c98600] shadow-[-0.1vw_0.1vw_0px_0px_rgba(0,0,0)]'>{numerator}</div>
            <div className='px-[1.5vw] border-b-2 my-[0.5vh] border-[#8A1900]'></div>
            <div className='bg-[#ffdc3e] leading-none w-[1.5vw] py-[0.1vw] text-center rounded-[0.2vw] border border-black shadow-[#c98600] shadow-[-0.1vw_0.1vw_0px_0px_rgba(0,0,0)]'>{denominator}</div>
          </div>
          <h1 className='text-white text-[1.3vw]'>KEY ENGAGED</h1>
        </div>

        {numerator == 1 && denominator == 2 && <div className='flex flex-col justify-center items-center'>
          <img src={images.half} className='w-[17vw] h-auto' />
        </div>}

        {numerator == 1 && denominator == 5 && <div className='flex flex-col justify-center items-center'>
          <img src={images.onefifth} className='w-[17vw] h-auto' />
        </div>}

        {numerator == 1 && denominator == 4 && <div className='flex flex-col justify-center items-center'>
          <img src={images.onefourthRight} className='w-[17vw] h-auto' />
        </div>}

        {numerator == 3 && denominator == 4 && <div className='flex flex-col justify-center items-center'>
          <img src={images.threefourthRight} className='w-[17vw] h-auto' />
        </div>}

        <button className={`bg-[#ffd700] mt-[3vw] border-[0.2vh] border-black w-[9vw] text-center leading-none py-[1vh] rounded-[3vh] text-black text-[2.4vh] shadow-[-0.4vh_0.4vh_0vh_0vh_#b07600] hover:shadow-[-0.6vh_0.6vh_0vh_0vh_#b07600] hover:translate-x-[-0.2vh] transition-all hover:bg-[#ffe555] duration-300`}
          onClick={() => {
            onNext();
          }}>
          {'NEXT >>'}
        </button>

      </div>
    </div>

  )
}
