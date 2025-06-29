import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { sounds } from '../../utils/sound';
import { goToStep } from '../../utils/helper';




export default function Screen3Step4({ sendAdminMessage }: BaseProps) {


  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();






  const { totalPenguins, totalSmallIceBlocks } = gameStateRef.current.state3;


  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      sendAdminMessage('agent', narration.Screen3Step4Message1.content)
    }
  }, []);

  const [buttonPressed, setButtonPressed] = useState({
    A: false,
    B: false,
    C: false,
  });







  return (
    <div className="mx-auto h-full overflow-hidden select-none relative" style={{backgroundImage: `url(${images.NEWwater})`, backgroundSize: '100% 100%'}}>



      <div className="absolute z-10 inset-0 bg-[#2089CA]/90 flex flex-col items-center justify-center right-0  gap-[3vh] text-white">
        <div className='flex justify-center items-center gap-[1.5vw] scale-110 my-[4vh]'>
          <div className='text-[2vw] text-black bg-white w-[4vw] h-[8vh] flex justify-center items-center'>{totalPenguins}</div>
          <div className='text-[3vw] text-white'>÷</div>
          <div className='text-[2vw] text-black bg-white w-[4vw] h-[8vh] flex justify-center items-center'>{totalSmallIceBlocks}</div>
          <div className='text-[2.5vw] text-white'>=</div>
          <div className='text-[2vw] text-black bg-white w-[4vw] h-[8vh] flex justify-center items-center'>{totalPenguins / totalSmallIceBlocks}</div>
        </div>

        <div className='text-[2vw] text-white'>How will we read this equation?</div>

        <button disabled={buttonPressed.A} onClick={() => {
          sounds.mouseclick();
          setButtonPressed({ ...buttonPressed, A: true })
          setTimeout(() => {
            goToStep('third', setGameStateRef, 5)
          }, 2000)

        }} className='flex justify-center items-center gap-[0.5vw] hover:scale-105 hover:shadow-2xl'>
          <div className={`text-[1.75vw] text-black  w-[3.5vw] h-[6vh] rounded-[0.5vw] flex justify-center items-center ${buttonPressed.A ? 'bg-green-200' : 'bg-white'}`}>A</div>
          <div className={`text-[1.5vw] text-black w-[40vw] h-[6vh] rounded-[0.5vw] flex justify-center items-center ${buttonPressed.A ? 'bg-green-200' : 'bg-white'}`}>{totalPenguins} penguins divided into {totalSmallIceBlocks} groups gives {totalPenguins / totalSmallIceBlocks} in each group</div>
        </button>
        <button disabled={buttonPressed.B || buttonPressed.A} onClick={() => {
          sounds.mouseclick();
          setButtonPressed({ ...buttonPressed, B: true });
        }} className='flex justify-center items-center gap-[0.5vw] hover:scale-105 hover:shadow-2xl'>
          <div className={`text-[1.75vw] text-black  w-[3.5vw] h-[6vh] rounded-[0.5vw] flex justify-center items-center ${buttonPressed.B ? 'bg-red-200' : 'bg-white'}`}>B</div>
          <div className={`text-[1.5vw] text-black w-[40vw] h-[6vh] rounded-[0.5vw] flex justify-center items-center ${buttonPressed.B ? 'bg-red-200' : 'bg-white'}`}>{totalSmallIceBlocks} penguins divided into {totalPenguins} groups gives {totalPenguins / totalSmallIceBlocks} in each group</div>
        </button>
        <button disabled={buttonPressed.C || buttonPressed.A} onClick={() => {
          sounds.mouseclick();
          setButtonPressed({ ...buttonPressed, C: true });
        }} className='flex justify-center items-center gap-[0.5vw] hover:scale-105 hover:shadow-2xl'>
          <div className={`text-[1.75vw] text-black  w-[3.5vw] h-[6vh] rounded-[0.5vw] flex justify-center items-center ${buttonPressed.C ? 'bg-red-200' : 'bg-white'}`}>C</div>
          <div className={`text-[1.5vw] text-black w-[40vw] h-[6vh] rounded-[0.5vw] flex justify-center items-center ${buttonPressed.C ? 'bg-red-200' : 'bg-white'}`}>{totalPenguins / totalSmallIceBlocks} penguins divided into {totalSmallIceBlocks} groups gives {totalPenguins} in each group</div>
        </button>

      </div>








      <div className='relative top-0'>
        <div className='absolute top-0 bg-[#71d3ff] h-[32vh] w-full'>
          <img src={images.NEWm1} alt="mountain1" className='absolute bottom-0 h-[30vh]' />
          <img src={images.NEWm2} alt="mountain2" className='absolute right-0 bottom-0 h-[12vh]' /> 
          <img src={images.NEWsun} alt="sun" className='absolute right-[5vw] top-[2vh] h-[22vh]' />
        </div>
      </div>


      <div className='relative top-[18vh] left-0'>
        <img src={images.NEWiceberg} alt="iceberg" className='animate-float absolute w-[78%] h-[22vh]' />
      </div>


      <div className={`mt-[30vh] h-[69%] relative`}>
        <div className={`h-full w-full flex flex-col items-center justify-center gap-[5vh] pb-[5vh]  transition-all duration-1000`}>
          <div className={`flex items-center justify-center gap-[3vw]`}>
            {Array.from({ length: totalSmallIceBlocks === 2 ? 2 : Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div key={`top-${index}`} style={{ backgroundImage: `url(${images.NEWsmalliceberg})`, backgroundSize: '100% 100%' }} className='animate-float w-[15vw] h-[14vh] flex items-center justify-center'>
                <div className='flex flex-col items-center justify-center gap-[1vh] translate-y-[-5vh]'>

                  <div className={`flex items-center justify-center space-x-[-1.5vw]`}>
                    {Array.from({ length: totalPenguins / totalSmallIceBlocks }).map((_, index) => (
                      <div key={`penguin-${index}`} style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className='animate-float  w-[3vw] h-[8vh]'>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {totalSmallIceBlocks > 2 && <div className={`flex items-center justify-center gap-[3vw]`}>
            {Array.from({ length: totalSmallIceBlocks - Math.floor(totalSmallIceBlocks / 2) }).map((_, index) => (
              <div key={`bottom-${index}`} style={{ backgroundImage: `url(${images.NEWsmalliceberg})`, backgroundSize: '100% 100%' }} className='animate-float w-[15vw] h-[14vh] flex items-center justify-center'>
                <div className='flex flex-col items-center justify-center gap-[1vh] translate-y-[-5vh]'>

                  <div className={`flex items-center justify-center space-x-[-1.5vw]`}>
                    {Array.from({ length: totalPenguins / totalSmallIceBlocks }).map((_, index) => (
                      <div key={`penguin-${index}`} style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className='animate-float w-[3vw] h-[8vh]'>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>}
        </div>

        {/* Render remaining penguins as sad if there's a remainder */}
        {totalPenguins % totalSmallIceBlocks !== 0 && (
          <div className='absolute bottom-[5vh] left-1/2 transform -translate-x-1/2 flex items-center justify-center gap-[1vw]'>
            <div className='text-white text-[1.2vw] mr-[1vw]'>Remaining:</div>
            {Array.from({ length: totalPenguins % totalSmallIceBlocks }).map((_, index) => (
              <div 
                key={`sad-penguin-${index}`} 
                style={{ backgroundImage: `url(${images.NEWsad})`, backgroundSize: '100% 100%' }} 
                className='animate-float w-[3vw] h-[8vh]'>
              </div>
            ))}
          </div>
        )}
      </div>





      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-2px);
          }
          100% {
            transform: translateY(0px);
          }
        }
        
        .animate-float {
          animation: float 2.5s ease-in-out infinite;
        }

        @keyframes highlight {
          0% {
            filter: drop-shadow(0 0 0 rgba(255, 255, 0, 0));
          }
          50% {
            filter: drop-shadow(0 0 10px rgba(255, 255, 0, 0.8));
          }
          100% {
            filter: drop-shadow(0 0 0 rgba(255, 255, 0, 0));
          }
        }
        
        .animate-highlight {
          animation: highlight 1.5s ease-in-out infinite;
        }
      `}</style>


    </div>
  );
}