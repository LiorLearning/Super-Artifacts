import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import Chest from '../../assets/chest-with-key.png';
import background from '../../assets/bg-big-without-chest.png'
import yellowbar from '../../assets/yellow-key-bar.png'
import Dialogbox3 from '../../components/dialogbox3';
import { goToStep } from '../../utils/helper';

export default function Screen2Step5({ sendAdminMessage }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const n = gameStateRef.current.state2.key.numerator;
  const a = gameStateRef.current.state2.key.denominator_1;
  const b = gameStateRef.current.state2.key.denominator_2;

  const narration = useNarrations();

  return (
    <div className="mx-auto h-full overflow-hidden " style={{ backgroundImage: `url(${background.src})`, backgroundSize: '100% 100%' }}>

      {true && <div className='inset-0 absolute z-10'>
        <Dialogbox3 onNext={() => { goToStep('second', setGameStateRef, 6) }} numerator={n} denominator={a * b} sendAdminMessage={sendAdminMessage} />
      </div>}

      {/* <div className='bg-[#f5f8e5] px-[4vw] py-[2vh] text-[1.7vw] leading-none rounded-[2vw] absolute left-1/2 transform -translate-x-1/2 translate-y-[10vh] shadow-lg opacity-90 flex justify-center items-center gap-[2vh]'>
        <div className='flex flex-col justify-center items-center'>
          <div className='bg-[#ffdc3e] w-[5vh] text-center p-[0.3vh] rounded-[1vh] border border-black shadow-[#c98600] shadow-[-2px_2px_0px_0px_rgba(0,0,0)]'>{n}</div>
          <div className='px-[3vh] border-b-[0.2vh] my-[0.8vh] border-[#8A1900]'></div>
          <div className='bg-[#ffdc3e] w-[5vh] text-center p-[0.3vh] rounded-[1vh] border border-black shadow-[#c98600] shadow-[-2px_2px_0px_0px_rgba(0,0,0)]'>{a * b}</div>
        </div>
        <h1 className='text-[#8A1900] scale-y-125'>Key is ready...</h1>
      </div> */}

        <div className='relative min-h-screen min-w-full transform -translate-x-[4vh] translate-y-[15vh] flex justify-center items-center'>
          <img src={Chest.src}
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
                src={yellowbar.src}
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