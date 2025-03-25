import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import { useEffect, useRef, useState } from 'react';
import { goToStep } from '../../utils/helper';
import { sounds } from '../../utils/sound';
import DialogBox1 from '../../components/dialogbox1';
import DialogBox2 from '../../components/dialogbox2';

export default function Screen4Step6({ sendAdminMessage }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const n = gameStateRef.current.state4.key.numerator;
  const a = gameStateRef.current.state4.key.denominator_1;
  const b = gameStateRef.current.state4.key.denominator_2;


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

  const [showDialog, setShowDialog] = useState({ part1: false, part2: false });
  const numerator = n;
  const denominator = a * b;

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
      sounds.break();
      setTimeout(() => {
        goToStep('fourth', setGameStateRef, 7);
      }, 3000);
    }
  }, [onHammer]);

  return (
    <div className="mx-auto h-full overflow-hidden " style={{ backgroundImage: `url(${images.bgBig})`, backgroundSize: '100% 100%' }}>

      <div style={{ backgroundImage: `url(${images.downBanner})`, backgroundSize: '100% 100%' }} className='hover:cursor-pointer hover:scale-[1.1] z-20 transition-all duration-300 absolute right-[3vh] select-none top-[3vh] text-[4vh] w-[7vh] h-[6.5vh] pb-[0.7vh] flex justify-center items-center text-[#8A1900]'
        onClick={() => setShowDialog({ ...showDialog, part1: true })}>
        ?
      </div>

      {showDialog.part1 && <div className='inset-0 absolute z-40'>
        <DialogBox1
          cross={true}
          numerator={numerator}
          denominator={denominator}
          sendAdminMessage={sendAdminMessage}
          available={showDialog.part1}
          onCross={() => { setShowDialog({ part1: false, part2: false }) }}
          onNext={() => { setShowDialog({ part1: false, part2: true }) }} />
      </div>}
                            
      {showDialog.part2 && <div className='inset-0 absolute z-40'>
        <DialogBox2
          cross={true}
          numerator={numerator}
          denominator={denominator}
          sendAdminMessage={sendAdminMessage}
          onBack={() => { setShowDialog({ part1: true, part2: false }) }}
          available={showDialog.part2}
          onCross={() => { setShowDialog({ part1: false, part2: false }) }}
          startfuntion={() => { setShowDialog({ part1: false, part2: false }) }} />
      </div>}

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