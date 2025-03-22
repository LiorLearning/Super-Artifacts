import { useGameState } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import Dialogbox3 from '../../components/dialogbox3';
import { goToStep } from '../../utils/helper';
import DialogBox2 from '../../components/dialogbox2';
import DialogBox1 from '../../components/dialogbox1';
import { useState } from 'react';

export default function Screen2Step5({ sendAdminMessage }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const n = gameStateRef.current.state2.key.numerator;
  const a = gameStateRef.current.state2.key.denominator_1;
  const b = gameStateRef.current.state2.key.denominator_2;
  const numerator = gameStateRef.current.state2.key.numerator;
  const denominator = a * b;

  const [showDialog, setShowDialog] = useState({
    part1: false,
    part2: false,
  });

  return (
    <div className="mx-auto h-full overflow-hidden " style={{ backgroundImage: `url(${images.bgBig})`, backgroundSize: '100% 100%' }}>


      <div style={{ backgroundImage: `url(${images.downBanner})`, backgroundSize: '100% 100%' }} className='hover:cursor-pointer hover:scale-[1.1] transition-all duration-300 absolute right-[3vh] select-none top-[3vh] text-[4vh] w-[7vh] h-[6.5vh] pb-[0.7vh] flex justify-center items-center text-[#8A1900]'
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

      {true && <div className='inset-0 absolute z-10'>
        <Dialogbox3 onNext={() => { goToStep('second', setGameStateRef, 6) }} numerator={n} denominator={a * b} sendAdminMessage={sendAdminMessage} />
      </div>}

      <div className='relative min-h-screen min-w-full transform -translate-x-[4vh] translate-y-[15vh] flex justify-center items-center'>
        <img src={images.chestKey}
          className='absolute scale-[1.2] h-[52vh] w-auto z-10'
          alt="chest"
        />

        <div className='flex flex-wrap content-start absolute -translate-y-[1.5vh] translate-x-[3.7vh] w-[17vh] h-[17vh] z-20'>
          {Array.from({ length: (10 / b) * n }, (_, i) => (
            true && (
              <img
                key={`numerator-${i}`}
                style={{ height: `${100 / a}%` }}
                className='w-[1.7vh]'
                src={images.yellowKeyBar}
                alt="numerator"
              />
            )
          ))}
        </div>
        <div className='absolute flex flex-col justify-center items-center pb-[3vh] z-10 -translate-x-[15vh] text-[3.5vh]'>
          <div className='bg-white p-[1vh] w-[5.5vh] text-center rounded-[0.6vw] border border-black leading-none'>{n}</div>
          <div className='px-[2vw] border-b-[0.2vh] my-[1vh] border-white'></div>
          <div className='bg-white p-[1vh] w-[5.5vh] text-center rounded-[0.6vw] border border-black leading-none'>{a * b}</div>
        </div>
      </div>
    </div>
  );
}