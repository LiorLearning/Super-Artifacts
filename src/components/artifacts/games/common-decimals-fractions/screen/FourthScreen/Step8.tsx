import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { images } from '../../utils/image';
import Dialogbox3 from '../../components/dialogbox3';
import { goToStep } from '../../utils/helper';

export default function Screen4Step8({ sendAdminMessage }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const n = gameStateRef.current.state4.key.numerator;
  const a = gameStateRef.current.state4.key.denominator_1;
  const b = gameStateRef.current.state4.key.denominator_2;

  const narration = useNarrations();

  return (
    <div className="mx-auto h-full overflow-hidden " style={{ backgroundImage: `url(${images.bgBig})`, backgroundSize: '100% 100%' }}>

      {true && <div className='inset-0 absolute z-10'>
        <Dialogbox3 onNext={() => { goToStep('fourth', setGameStateRef, 9) }} numerator={n} denominator={a * b} sendAdminMessage={sendAdminMessage} />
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