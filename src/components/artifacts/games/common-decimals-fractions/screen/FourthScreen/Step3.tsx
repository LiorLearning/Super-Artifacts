import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import NewKey from '../../components/newKey';
import { goToStep } from '../../utils/helper';
import { images } from '../../utils/image';
import { sounds } from '../../utils/sound';
import DialogBox2 from '../../components/dialogbox2';
import DialogBox1 from '../../components/dialogbox1';

export default function Screen4Step3({ sendAdminMessage }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const n = gameStateRef.current.state4.key.numerator;
  const a = gameStateRef.current.state4.key.denominator_1;
  const b = gameStateRef.current.state4.key.denominator_2;
  const denominator = a * b;
  const [showDialog, setShowDialog] = useState({ part1: false, part2: false });
  const numerator = n;

  const [hoveredKey, setHoveredKey] = useState<number | null>(null);
  const [clickedKeys, setClickedKeys] = useState<Set<number>>(new Set());
  const [isCorrectKeyClicked, setIsCorrectKeyClicked] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      if (narration.Screen1Step3Message1.send) {
        sendAdminMessage(narration.Screen1Step3Message1.role, narration.Screen1Step3Message1.content, () => {
        });
      }
    }
  }, []);

  function handleCorrectKey() {
    if (isCorrectKeyClicked || clickedKeys.has(2)) return;
    setClickedKeys(prev => new Set([...prev, 2]));
    setIsCorrectKeyClicked(true);
    sounds.correct();

    if (narration.Screen1Step3Message3.send) {
      sendAdminMessage(narration.Screen1Step3Message3.role, narration.Screen1Step3Message3.content, () => {
        setShowPopup(true);
        if (narration.Screen4Step3Message1.send) {
          sendAdminMessage(narration.Screen4Step3Message1.role, narration.Screen4Step3Message1.content, () => {
          });
        }
      });
    }
  }

  function handleIncorrectKey(keyIndex: number) {
    if (isCorrectKeyClicked || clickedKeys.has(keyIndex)) return;
    setClickedKeys(prev => new Set([...prev, keyIndex]));
    sounds.incorrect();
    if (narration.Screen1Step3Message2.send) {
      sendAdminMessage(narration.Screen1Step3Message2.role, narration.Screen1Step3Message2.content);
    }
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
    <div className="h-full overflow-hidden flex flex-col justify-start items-center" style={{ backgroundImage: `url(${images.bgSmall})`, backgroundSize: '100% 100%' }}>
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

      {showPopup && <div className='inset-0 absolute z-40'>
        <div className='fixed inset-0 bg-black/50 z-50 flex items-center justify-center right-0 ml-[25.5%] w-[75%]'>
          <div className={`bg-[#4d2c00] border-[1vh] relative rounded-[5vh] flex flex-col items-center gap-[6vh] w-[70%] p-[8vh] text-white justify-center`}>

              <button className={`bg-[#ffd700] scale-[1.3] border-[0.2vh] border-black w-[30vh] text-center leading-none py-[0.5vh] rounded-[3vh] text-black text-[2.4vh] shadow-[-0.4vh_0.4vh_0vh_0vh_#b07600] hover:shadow-[-0.6vh_0.6vh_0vh_0vh_#b07600] hover:translate-x-[-0.2vh] transition-all hover:bg-[#ffe555] duration-300 flex justify-center items-center gap-[1vh]`}
                onClick={() => {
                  goToStep('fourth', setGameStateRef, 6);
                  setShowPopup(false);
                }}>
                {'SPLIT THE LOCK'}
                <img src={images.hammer} className='w-[1.85vw] h-auto' />
              </button>

              <button className={`bg-[#ffd700] scale-[1.3] border-[0.2vh] border-black w-[30vh] text-center leading-none py-[1vh] rounded-[3vh] text-black text-[2.4vh] shadow-[-0.4vh_0.4vh_0vh_0vh_#b07600] hover:shadow-[-0.6vh_0.6vh_0vh_0vh_#b07600] hover:translate-x-[-0.2vh] transition-all hover:bg-[#ffe555] duration-300`}
                onClick={() => {
                  goToStep('fourth', setGameStateRef, 4);
                  setShowPopup(false);
                }}>
                {'PLACE THE KEY >>'}
              </button>
          </div>
        </div>
      </div>}


      <div style={{ backgroundImage: `url(${images.downBanner})`, backgroundSize: '100% 100%', backgroundRepeat: 'no-repeat' }}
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
          {clickedKeys.has(0) && <div className="absolute z-10 top-0 left-[18.5vh] w-[2px] h-[80%] bg-red-500 rotate-[37deg] origin-top-left" />}
          <div className='scale-[0.8]'>
            <NewKey n={1} a={2} b={2} isActive={true} />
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
          className={getKeyClassName(1)}
          onMouseEnter={() => setHoveredKey(1)}
          onMouseLeave={() => setHoveredKey(null)}
          onClick={() => handleIncorrectKey(1)}>
          {clickedKeys.has(1) && <div className="absolute z-10 top-0 left-[18.5vh] w-[2px] h-[80%] bg-red-500 rotate-[37deg] origin-top-left" />}
          <div className='scale-[0.8]'>
            <NewKey n={1} a={1} b={2} isActive={true} />
          </div>
        </div>
        <div
          className={getKeyClassName(3)}
          onMouseEnter={() => setHoveredKey(3)}
          onMouseLeave={() => setHoveredKey(null)}
          onClick={() => handleIncorrectKey(3)}>
          {clickedKeys.has(3) && <div className="absolute z-10 top-0 left-[18.5vh] w-[2px] h-[80%] bg-red-500 rotate-[37deg] origin-top-left" />}
          <div className='scale-[0.8]'>
            <NewKey n={2} a={1} b={5} isActive={true} />
          </div>
        </div>
      </div>

      <div className='absolute h-full w-full flex justify-center items-center overflow-hidden'>
        <img src={images.chest}
          className='scale-[1] h-[48vh] w-auto z-10 translate-y-[32vh] -translate-x-[3vh]'
          alt="chest"
        />
        <div className='absolute flex flex-col justify-center items-center pb-[3vh] z-10 translate-y-[32vh] -translate-x-[14vh] text-[3.5vh] scale-[0.7]'>
          <div className='bg-white p-[1vh] w-[5.5vh] text-center rounded-[0.6vw] border border-black leading-none'>{n}</div>
          <div className='px-[2vw] border-b-[0.2vh] my-[1vh] border-white'></div>
          <div className='bg-white p-[1vh] w-[5.5vh] text-center rounded-[0.6vw] border border-black leading-none'>{a * b}</div>
        </div>
      </div>
    </div>
  );
}