import { useState } from 'react';
import { useGameState } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import NewKey from '../../components/newKey';
import { NewInput } from '@/components/ui/newinput';
import chest from '../../assets/chest-without-border.png';
import background from '../../assets/bg-small-without-chest.png'
import downbanner from '../../assets/down-banner.png'

export default function Screen1Step3({ sendAdminMessage }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const n = gameStateRef.current.state1.key.numerator;
  const a = gameStateRef.current.state1.key.denominator_1;
  const b = gameStateRef.current.state1.key.denominator_2;

  const [num, setNum] = useState('');
  const [den, setDen] = useState('');
  const [hoveredKey, setHoveredKey] = useState<number | null>(null);
  const [clickedKeys, setClickedKeys] = useState<Set<number>>(new Set());
  const [isCorrectKeyClicked, setIsCorrectKeyClicked] = useState(false);

  const inputClassName = 'p-[1vh] w-[3vw] text-center text-[1.7vw] leading-none bg-[#ffdc3e] text-center border border-black rounded-[1.2vh] outline-none shadow-[#c98600] shadow-[-0.15vw_0.15vw_0px_0px_rgba(0,0,0)]';

  function handleCorrectKey() {
    if (isCorrectKeyClicked || clickedKeys.has(2)) return;
    setClickedKeys(prev => new Set([...prev, 2]));
    setIsCorrectKeyClicked(true);
    // Add your success logic here
  }

  function handleIncorrectKey(keyIndex: number) {
    if (isCorrectKeyClicked || clickedKeys.has(keyIndex)) return;
    setClickedKeys(prev => new Set([...prev, keyIndex]));
    // Add your failure logic here
  }

  const getKeyClassName = (keyIndex: number) => {
    const baseClasses = 'px-[2vh] transition-all duration-200 relative';
    const isClicked = clickedKeys.has(keyIndex);
    const isCorrect = keyIndex === 2;
    
    if (isCorrectKeyClicked) {
      return `${baseClasses} ${isCorrect ? 'opacity-100' : 'opacity-30 pointer-events-none'}`;
    }
    
    if (isClicked) {
      return `${baseClasses} ${isCorrect ? 'opacity-100' : 'opacity-20 pointer-events-none'}`;
    }
    
    return `${baseClasses} ${hoveredKey === null || hoveredKey === keyIndex ? 'opacity-100 hover:scale-[1.1]' : 'opacity-30'}`;
  };

  return (
    <div className="h-full overflow-hidden flex flex-col justify-start items-center" style={{ backgroundImage: `url(${background.src})`, backgroundSize: '100% 100%' }}>

      <div style={{ backgroundImage: `url(${downbanner.src})`, backgroundSize: '100% 100%', backgroundRepeat: 'no-repeat' }}
        className='w-[17vw] h-[13vh] flex justify-center items-center gap-[1vh] pb-[2vh] mt-[2vw]'>
        <h1 className='text-[#8A1900] text-[2.2vh]'>CLICK ON</h1>
        <div className='flex flex-col justify-center items-center text-[2vh]'>
          <div className='bg-[#ffdc3e]  leading-none w-[1.5vw] py-[0.1vw] text-center rounded-[0.2vw] border border-black shadow-[#c98600] shadow-[-0.2vw_0.2vw_0px_0px_rgba(0,0,0)]'>{n}</div>
          <div className='px-[1.5vw] border-b-2 my-[0.5vh] border-[#8A1900]'></div>
          <div className='bg-[#ffdc3e] leading-none w-[1.5vw] py-[0.1vw] text-center rounded-[0.2vw] border border-black shadow-[#c98600] shadow-[-0.2vw_0.2vw_0px_0px_rgba(0,0,0)]'>{a * b}</div>
        </div>
        <h1 className='text-[#8A1900] text-[2.2vh]'>KEY</h1>
      </div>

      <div className='flex justify-center items-center w-full mt-[4vh] z-30 hover:cursor-pointer'>
        <div 
          className={getKeyClassName(0)}
          onMouseEnter={() => setHoveredKey(0)}
          onMouseLeave={() => setHoveredKey(null)}
          onClick={() => handleIncorrectKey(0)}>
          {clickedKeys.has(0) && <div className="absolute z-10 top-0 left-[12vw] w-[2px] h-[100%] bg-red-500 rotate-45 origin-top-left" />}
          <div className='scale-[0.8]'>
            <NewKey n={3} a={2} b={2} isActive={true} />
          </div>
        </div>
        <div 
          className={getKeyClassName(1)}
          onMouseEnter={() => setHoveredKey(1)}
          onMouseLeave={() => setHoveredKey(null)}
          onClick={() => handleIncorrectKey(1)}>
          {clickedKeys.has(1) && <div className="absolute z-10 top-0 left-[12vw] w-[2px] h-[100%] bg-red-500 rotate-45 origin-top-left" />}
          <div className='scale-[0.8]'>
            <NewKey n={1} a={2} b={2} isActive={true}/>
          </div>
        </div>
        <div 
          className={getKeyClassName(2)}
          onMouseEnter={() => setHoveredKey(2)}
          onMouseLeave={() => setHoveredKey(null)}
          onClick={() => handleCorrectKey()}>
          {/* correct one */}
          <div className='scale-[0.8]'>
            <NewKey n={n} a={a} b={b} isActive={true} />
          </div>
        </div>
        <div 
          className={getKeyClassName(3)}
          onMouseEnter={() => setHoveredKey(3)}
          onMouseLeave={() => setHoveredKey(null)}
          onClick={() => handleIncorrectKey(3)}>
            {clickedKeys.has(3) && <div className="absolute z-10 top-0 left-[12vw] w-[2px] h-[100%] bg-red-500 rotate-45 origin-top-left" />}
          <div className='scale-[0.8]'>
            <NewKey n={1} a={1} b={5} isActive={true} />
          </div>
        </div>
      </div>

      <div className='absolute h-full w-full flex justify-center items-center overflow-hidden'>
        <img src={chest.src}
          className='scale-[1] h-[48vh] w-auto z-10 translate-y-[32vh] -translate-x-[3vh]'
          alt="chest"
        />
      </div>
    </div>
  );
}