import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { useEffect, useRef, useState } from 'react';
import { goToStep } from '../../utils/helper';

export default function Screen3Step5({ sendAdminMessage }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const n = gameStateRef.current.state3.key.numerator;
  const a = gameStateRef.current.state3.key.denominator_1;
  const b = gameStateRef.current.state3.key.denominator_2;


  const narration = useNarrations();

  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      if (narration.Screen3Step6Message1.send) {
        sendAdminMessage(narration.Screen3Step6Message1.role, narration.Screen3Step6Message1.content);
      }
    }
  }, []);


  const [onHammer, setOnHammer] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  // Update cursor position
  useEffect(() => {
    const updateCursor = (e: any) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", updateCursor);

    return () => window.removeEventListener("mousemove", updateCursor);
  }, []);

  useEffect(() => {
    if (onHammer) {
      setTimeout(() => {
        goToStep('third', setGameStateRef, 7);
      }, 2000);
    }
  }, [onHammer]);

  return (
    <div className="mx-auto h-full overflow-hidden " style={{ backgroundImage: `url(${images.bgBig})`, backgroundSize: '100% 100%' }}>

      <img
        src={images.hammer}
        alt="Hammer Cursor"
        className="pointer-events-none fixed w-[15vh] z-30 h-auto opacity-90"
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`,
          transform: "translate(-35%, -30%)", // Centers the image on the cursor
        }} />
      <div className='relative h-full min-w-full transform -translate-x-[4vh] translate-y-[15vh] flex justify-center items-center'>
        <img src={onHammer ? images.chest2 : images.chest}
          className='absolute scale-[1.2] h-[52vh] w-auto z-10 select-none'
          alt="chest"
        />

        <div className='flex flex-col content-start absolute -translate-y-[1.35vh] translate-x-[3.69vh] h-[17.2vh] w-[17.2vh] z-30 cursor-pointer' onClick={() => setOnHammer(!onHammer)}></div>



        <div className='absolute flex flex-col justify-center items-center pb-[3vh] z-10 -translate-x-[15vh] text-[3.5vh]'>
          <div className='bg-white p-[1vh] w-[5.5vh] text-center rounded-[0.6vw] border border-black leading-none'>{n}</div>
          <div className='px-[2vw] border-b-[0.2vh] my-[1vh] border-white'></div>
          <div className='bg-white p-[1vh] w-[5.5vh] text-center rounded-[0.6vw] border border-black leading-none'>{a * b}</div>
        </div>
      </div>
    </div>
  );
}