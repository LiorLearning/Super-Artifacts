import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import NewKey from '../../components/newKey';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import Chest from '../../assets/chest-without-border.png';
import background from '../../assets/bg-big-without-chest.png'
import downbanner from '../../assets/down-banner.png'
import { goToStep } from '../../utils/helper';

const ItemTypes = {
  KEY: 'key'
};

const DraggableKey = ({ n, a, b }: { n: number; a: number; b: number }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: ItemTypes.KEY,
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging()
    })
  }));

  return (
    <div
      ref={drag as unknown as React.LegacyRef<HTMLDivElement>}
      id='first'
      className='absolute translate-x-[40vw] translate-y-[38vh] z-20 cursor-move'
      style={{ opacity: isDragging ? 0 : 1 }}
    >
      <NewKey n={n} a={a} b={b} isActive={true} />
    </div>
  );
};

const DropTarget = ({ n, a, b, onDrop, isDropped }: { n: number; a: number; b: number; onDrop: () => void; isDropped: boolean }) => {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: ItemTypes.KEY,
    drop: () => {
      onDrop();
      return undefined;
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver()
    })
  }));

  return (
    <div
      ref={drop as unknown as React.LegacyRef<HTMLDivElement>}
      id='second'
      className={`absolute top-[55.4vh] w-full z-20 transition-opacity duration-300
        ${isDropped ? 'opacity-100' : isOver ? 'opacity-50' : 'opacity-0'}`}
    >
      <NewKey n={n} a={a} b={b} isActive={true} />
    </div>
  );
};

export default function Screen2Step4({ sendAdminMessage }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const { numerator, denominator_1, denominator_2, level } = gameStateRef.current.state2.key;
  const narration = useNarrations();
  const [isDropped, setIsDropped] = useState(false);

  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      if(narration.Screen1Step4Message1.send) {
        sendAdminMessage(narration.Screen1Step4Message1.role, narration.Screen1Step4Message1.content, () => {
        });
      }
    }
  }, []);

  const handleDrop = () => {
    setIsDropped(true);
    setTimeout(() => {
      goToStep('second', setGameStateRef, 5);
    }, 3000);
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="mx-auto min-h-screen relative overflow-hidden" style={{ backgroundImage: `url(${background.src})`, backgroundSize: '100% 100%' }}>
        <div style={{ backgroundImage: `url(${downbanner.src})`, backgroundSize: '100% 100%', backgroundRepeat: 'no-repeat' }}
          className='w-[17vw] h-[13vh] scale-[1.2] flex justify-center items-center gap-[1vh] pb-[2vh] absolute left-1/2 transform -translate-x-1/2 translate-y-[10vh]'>
          <div className='flex flex-col justify-center items-center text-[2vh] ml-[2vh]'>
            <div className='bg-[#ffdc3e] leading-none w-[1.5vw] py-[0.1vw] text-center rounded-[0.2vw] border border-black shadow-[#c98600] shadow-[-0.2vw_0.2vw_0px_0px_rgba(0,0,0)]'>{numerator}</div>
            <div className='px-[1.5vw] border-b-2 my-[0.5vh] border-[#8A1900]'></div>
            <div className='bg-[#ffdc3e] leading-none w-[1.5vw] py-[0.1vw] text-center rounded-[0.2vw] border border-black shadow-[#c98600] shadow-[-0.2vw_0.2vw_0px_0px_rgba(0,0,0)]'>{denominator_1 * denominator_2}</div>
          </div>
          <h1 className='text-[#8A1900] text-[2.2vh]'>Key is ready...</h1>
        </div>

        {!isDropped && <DraggableKey n={numerator} a={denominator_1} b={denominator_2} />}
        <DropTarget n={numerator} a={denominator_1} b={denominator_2} onDrop={handleDrop} isDropped={isDropped} />

        <div className='relative min-h-screen min-w-full transform -translate-x-[4vh] translate-y-[15vh] flex justify-center items-center'>
          <img src={Chest.src}
            className='absolute scale-[1.2] h-[52vh] w-auto z-10'
            alt="chest"
          />

          <div className='absolute flex flex-col justify-center items-center pb-[3vh] z-10 -translate-x-[15vh] text-[3.5vh]'>
            <div className='bg-white p-[1vh] w-[5.5vh] text-center rounded-[0.6vw] border border-black leading-none'>{numerator}</div>
            <div className='px-[2vw] border-b-[0.2vh] my-[1vh] border-white'></div>
            <div className='bg-white p-[1vh] w-[5.5vh] text-center rounded-[0.6vw] border border-black leading-none'>{denominator_1 * denominator_2}</div>
          </div>
        </div>
      </div>
    </DndProvider>
  );
}