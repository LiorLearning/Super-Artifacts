import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import NewKey from '../../components/newKey';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { goToStep } from '../../utils/helper';
import { images } from '../../utils/image';
import DialogBox1 from '../../components/dialogbox1';
import DialogBox2 from '../../components/dialogbox2';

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
      className={`absolute top-[54vh] w-full z-20 transition-opacity duration-300
        ${isDropped ? 'opacity-100' : isOver ? 'opacity-50' : 'opacity-0'}`}
    >
      <NewKey n={n} a={a} b={b} isActive={true} />
    </div>
  );
};

export default function   Screen4Step7({ sendAdminMessage }: BaseProps) {
  const { gameStateRef, setGameStateRef } = useGameState();
  const { numerator, denominator_1, denominator_2, level } = gameStateRef.current.state4.key;
  const narration = useNarrations();
  const [isDropped, setIsDropped] = useState(false);
  const [showDialog, setShowDialog] = useState({ part1: false, part2: false });
  const denominator = denominator_1 * denominator_2;

  const hasGameStartedRef = useRef(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;
      if(narration.Screen3Step7Message1.send) {
        sendAdminMessage(narration.Screen3Step7Message1.role, narration.Screen3Step7Message1.content, () => {
        });
      }
    }
  }, []);

  const handleDrop = () => {
    setIsDropped(true);
    setTimeout(() => {
      goToStep('fourth', setGameStateRef, 8);
    }, 3000);
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="mx-auto h-full relative overflow-hidden" style={{ backgroundImage: `url(${images.bgBig})`, backgroundSize: '100% 100%' }}>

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


        <div style={{ backgroundImage: `url(${images.downBanner})`, backgroundSize: '100% 100%', backgroundRepeat: 'no-repeat' }}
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

        <div className='relative h-full min-w-full transform -translate-x-[4vh] translate-y-[15vh] flex justify-center items-center'>
          <img src={images.chest2}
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