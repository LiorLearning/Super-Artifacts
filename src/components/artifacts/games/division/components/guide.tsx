import { useEffect, useRef, useState } from 'react';
import { images } from '../utils/image';

interface GuideProps {
  nextStep: () => void;
}


export default function Guide({ nextStep }: GuideProps) {

  const hasGameStartedRef = useRef(false);
  const [penguin, setPenguin] = useState({
    part1: false,
    part2: false,
    part3: false,
    part4: false,
  });
  const [step, setStep] = useState(1);
  const [group, setGroup] = useState(false);
  const [drag, setDrag] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;

      setTimeout(() => {
        setPenguin((prev) => ({
          ...prev,
          part1: true,
        }));
      }, 1000);

      setTimeout(() => {
        setPenguin((prev) => ({
          ...prev,
          part2: true,
        }));
      }, 2000);

      setTimeout(() => {
        setPenguin((prev) => ({
          ...prev,
          part3: true,
        }));
      }, 3000);

      setTimeout(() => {
        setPenguin((prev) => ({
          ...prev,
          part4: true,
        }));
        setAnimate(true);
      }, 4000);
    }
  }, []);

  useEffect(() => {
    if (step === 2) {
      setTimeout(() => {
        setGroup(true);
        setTimeout(() => {
          setAnimate(true);
        }, 1000);
      }, 1500);
    } else if (step === 3) {
      setTimeout(() => {
        setDrag(true);
        setTimeout(() => {
          setAnimate(true);
        }, 1000);
      }, 1500);
    }
  }, [step]);



  return (
    <div className="fixed inset-0 bg-[#2089CA]/60 z-40 flex flex-col items-center justify-center right-0 ml-[25.5%] w-[75%] gap-[5cqh]">
      <div className='flex flex-col items-center justify-center gap-[2cqh] bg-[#2089ca] border-[0.5cqw] border-white rounded-[1cqw]'>

        {step === 1 && <>
          <div className='text-[5cqh] text-white py-[2cqh]'>Select Penguins</div>

          <div className='w-[40cqw] h-[20cqh] mr-[5cqw] my-[2cqh] relative' style={{ backgroundImage: `url(${images.iceberg})`, backgroundSize: '100% 100%' }} >
            <div style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className={`w-[3cqw] h-[8cqh] absolute left-[10cqw] ${penguin.part1 ? 'ring-[0.2cqw] rounded-[0.4cqw] ring-green-400' : ''}`}></div>

            <div style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className={`w-[3cqw] h-[8cqh] absolute left-[15cqw] top-[3cqh] ${penguin.part2 ? 'ring-[0.2cqw] rounded-[0.4cqw] ring-green-400' : ''}`}></div>

            <div style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className={`w-[3cqw] h-[8cqh] absolute left-[20cqw] top-[2cqh] ${penguin.part3 ? 'ring-[0.2cqw] rounded-[0.4cqw] ring-green-400' : ''}`}></div>

            <div style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className={`w-[3cqw] h-[8cqh] absolute left-[26cqw] top-[1cqh] ${penguin.part4 ? 'ring-[0.2cqw] rounded-[0.4cqw] ring-green-400' : ''}`}></div>
          </div>

          <div className='w-[15cqw] h-[14cqh] ml-[10cqw] my-[2cqh] relative' style={{ backgroundImage: `url(${images.smalliceberg})`, backgroundSize: '100% 100%' }} ></div>
        </>}

        {step === 2 && <>
          <div className='flex items-center justify-center py-[2cqh] gap-[1cqw]'>
            <div className='text-[5cqh] text-white'>Group Penguins</div>
            <button className={`bg-[#e8f1fe] text-[1.5cqw] text-[#3391bb] border-[#256887] border-[0.1cqw] text-center px-[0.7cqw] py-[0.7cqh] rounded-[0.6cqw] shadow-[0cqh_0.8cqh_0_0_#3391bb] hover:cursor-pointer hover:scale-110 transition-all duration-500`}>GROUP</button>

          </div>

          <div className='w-[40cqw] h-[20cqh] mr-[5cqw] my-[2cqh] relative' style={{ backgroundImage: `url(${images.iceberg})`, backgroundSize: '100% 100%' }} >

            <div className={`absolute bg-[#2f729c] text-white px-[0.5cqw] py-[0.2cqh] rounded-full text-[1.2cqw] font-bold left-[20cqw] transition-all duration-1000 top-[-1cqh] ${group ? 'opacity-100' : 'opacity-0'}`}>4</div>

            <div style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className={`w-[3cqw] h-[8cqh] transition-all duration-1000 absolute ${group ? 'left-[17cqw] top-[4cqh]' : 'left-[10cqw]'} ${!group ? 'ring-[0.2cqw] rounded-[0.4cqw] ring-green-400' : ''}`}></div>

            <div style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className={`w-[3cqw] h-[8cqh] transition-all duration-1000 absolute ${group ? 'left-[18.5cqw] top-[4cqh]' : 'left-[15cqw] top-[3cqh]'} ${!group ? 'ring-[0.2cqw] rounded-[0.4cqw] ring-green-400' : ''}`}></div>

            <div style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className={`w-[3cqw] h-[8cqh] transition-all duration-1000 absolute  ${group ? 'left-[20cqw] top-[4cqh]' : 'left-[20cqw] top-[2cqh]'} ${!group ? 'ring-[0.2cqw] rounded-[0.4cqw] ring-green-400' : ''}`}></div>

            <div style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className={`w-[3cqw] h-[8cqh] transition-all duration-1000 absolute  ${group ? 'left-[21.5cqw] top-[4cqh]' : 'left-[26cqw] top-[1cqh]'} ${!group ? 'ring-[0.2cqw] rounded-[0.4cqw] ring-green-400' : ''}`}></div>
          </div>

          <div className='w-[15cqw] h-[14cqh] ml-[10cqw] my-[2cqh] relative' style={{ backgroundImage: `url(${images.smalliceberg})`, backgroundSize: '100% 100%' }} ></div>
        </>}


        {step === 3 && <>
          <div className='flex items-center justify-center py-[2cqh] gap-[1cqw]'>
            <div className='text-[5cqh] text-white'>Drag & Click</div>
            <button className={`bg-[#e8f1fe] text-[1.5cqw] text-[#3391bb] border-[#256887] border-[0.1cqw] text-center px-[0.7cqw] py-[0.7cqh] rounded-[0.6cqw] shadow-[0cqh_0.8cqh_0_0_#3391bb] hover:cursor-pointer hover:scale-110 transition-all duration-500`}>DONE</button>

          </div>

          <div className='w-[40cqw] h-[20cqh] mr-[5cqw] my-[2cqh] flex items-center justify-center' style={{ backgroundImage: `url(${images.iceberg})`, backgroundSize: '100% 100%' }}>

            <div className={`flex flex-col items-center justify-center gap-[1cqh] transition-all duration-1000 ${drag ? 'translate-y-[16cqh] translate-x-[7.5cqw]' : 'translate-y-[-5cqh] translate-x-[1cqw]'}`}>
              <div className={`${drag ? 'bg-white text-[#2f729c]' : 'bg-[#2f729c] text-white'}  px-[0.5cqw] py-[0.2cqh] rounded-full text-[1.2cqw] font-bold transition-all duration-500 `}>4</div>
              <div className='flex items-center justify-center space-x-[-1.5cqw]'>
                <div style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className={`w-[3cqw] h-[8cqh]`}></div>
                <div style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className={`w-[3cqw] h-[8cqh]`}></div>
                <div style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className={`w-[3cqw] h-[8cqh]`}></div>
                <div style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className={`w-[3cqw] h-[8cqh]`}></div>
              </div>
            </div>
          </div>

          <div className='w-[15cqw] h-[14cqh] ml-[10cqw] my-[2cqh]' style={{ backgroundImage: `url(${images.smalliceberg})`, backgroundSize: '100% 100%' }}></div>
        </>}


        <div className='flex items-center justify-center gap-[1cqw] mb-[4cqh]'>
          {/* <button onClick={() => { setStep(step - 1); setGroup(false); setDrag(false) }} className='my-[4cqh] bg-white border-[0.1cqw] shadow-[0cqw_0.2cqw_0_0_#000000] hover:shadow-[0.2cqw_0.2cqw_0_0_#000000] rounded-[0.5cqw] hover:scale-110 transition-all duration-500 border-black w-[10cqw] text-center text-[1.2cqw] text-black'>{'<< BACK STEP'}</button> */}
          <button onClick={() => {

            if (step === 3) {
              nextStep();
            } else {
              setStep(step + 1);
              setGroup(false);
              setDrag(false);
              setAnimate(false);
            }
          }} className={`my-[4cqh] bg-white border-[0.1cqw] shadow-[0cqw_0.2cqw_0_0_#000000] rounded-[0.5cqw] transition-all duration-500 border-black w-[10cqw] text-center text-[1.2cqw] text-black ${animate ? 'animate-highlight' : ''}`}>{step === 3 ? 'START >>' : 'NEXT STEP'}</button>
        </div>
      </div>

      <style jsx>{`
        @keyframes highlight {
          0%, 100% {
            width: 10cqw;

          }
          50% {
            width: 12cqw;
          }
        }
        .animate-highlight {
          animation: highlight 1s infinite;
        }
      `}</style>
    </div>

  )
}

//left 23cqw top 25cqh
