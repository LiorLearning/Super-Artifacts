import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import Guide from '../../components/guide';
import { goToStep } from '../../utils/helper';


interface Screen1Step0Props extends BaseProps {
  shuffledPenguinPositions: Array<{top: string, left: string}>;
}

export default function Screen1Step0({ sendAdminMessage, shuffledPenguinPositions }: Screen1Step0Props) {


  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const [animate, setAnimate] = useState(false);
  const { totalPenguins, totalSmallIceBlocks } = gameStateRef.current.state1;

  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      
      setTimeout(() => {
        setAnimate(true);
      }, 1000);
      if (narration.Screen1Step0Message1.send) {
        // sendAdminMessage(narration.Screen1Step0Message1.role, narration.Screen1Step0Message1.content);
      }
    }
  }, []);


  return (
    <div className="mx-auto h-full overflow-hidden bg-gradient-to-r from-[#1C648F] to-[#228BCA] select-none">


      <Guide nextStep={() => goToStep('first', setGameStateRef, 1)} />

      <div className='relative top-0'>
        <img src={images.mountain} alt="iceberg" className='w-full h-[30cqh] absolute' />
      </div>


      <div className='relative top-[18cqh]'>
        <img src={images.iceberg} alt="iceberg" className='animate-float absolute w-[78%] h-[22cqh]' />
      </div>

      <div className='relative top-[15cqh]'>
        {shuffledPenguinPositions.length > 0 && Array.from({ length: totalPenguins }).map((_, index) => {
        return (
          <div
            key={index}
            className={`absolute animate-float w-[3cqw] h-[8cqh] transition-all duration-1000`}
            style={{ 
              position: 'absolute',
              width: '3cqw',
              height: '8cqh',
              top: shuffledPenguinPositions[index].top,
              left: animate ? shuffledPenguinPositions[index].left : '-4cqw',
              backgroundImage: `url(${images.penguin})`,
              backgroundSize: '100% 100%'}}>

          </div>
        );

        })}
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
      `}</style>
      

    </div>
  );
}