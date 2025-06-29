import { useEffect, useRef, useState } from 'react';
import { images } from '../utils/image';
import { sounds } from '../utils/sound';  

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
    <div className="fixed inset-0 bg-[#2089CA]/60 z-40 flex flex-col items-center justify-center right-0 ml-[25.5%] w-[75%] gap-[5vh]">
      <div className='flex flex-col items-center justify-center gap-[2vh] bg-[#2089ca] border-[0.5vw] border-white rounded-[1vw]'>

        {step === 1 && <>
          <div className='text-[5vh] text-white py-[2vh]'>Select Penguins</div>

          <div className='w-[40vw] h-[20vh] mr-[5vw] my-[2vh] relative' style={{ backgroundImage: `url(${images.iceberg})`, backgroundSize: '100% 100%' }} >
            <div style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className={`w-[3vw] h-[8vh] absolute left-[10vw] ${penguin.part1 ? 'ring-[0.2vw] rounded-[0.4vw] ring-green-400' : ''}`}></div>

            <div style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className={`w-[3vw] h-[8vh] absolute left-[15vw] top-[3vh] ${penguin.part2 ? 'ring-[0.2vw] rounded-[0.4vw] ring-green-400' : ''}`}></div>

            <div style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className={`w-[3vw] h-[8vh] absolute left-[20vw] top-[2vh] ${penguin.part3 ? 'ring-[0.2vw] rounded-[0.4vw] ring-green-400' : ''}`}></div>

            <div style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className={`w-[3vw] h-[8vh] absolute left-[26vw] top-[1vh] ${penguin.part4 ? 'ring-[0.2vw] rounded-[0.4vw] ring-green-400' : ''}`}></div>
          </div>

          <div className='w-[15vw] h-[14vh] ml-[10vw] my-[2vh] relative' style={{ backgroundImage: `url(${images.smalliceberg})`, backgroundSize: '100% 100%' }} ></div>
        </>}

        {step === 2 && <>
          <div className='flex items-center justify-center py-[2vh] gap-[1vw]'>
            <div className='text-[5vh] text-white'>Group Penguins</div>
            <button className={`bg-[#e8f1fe] text-[1.5vw] text-[#3391bb] border-[#256887] border-[0.1vw] text-center px-[0.7vw] py-[0.7vh] rounded-[0.6vw] shadow-[0vh_0.8vh_0_0_#3391bb] hover:cursor-pointer hover:scale-110 transition-all duration-500`}>GROUP</button>

          </div>

          <div className='w-[40vw] h-[20vh] mr-[5vw] my-[2vh] relative' style={{ backgroundImage: `url(${images.iceberg})`, backgroundSize: '100% 100%' }} >

            <div className={`absolute bg-[#2f729c] text-white px-[0.5vw] py-[0.2vh] rounded-full text-[1.2vw] font-bold left-[20vw] transition-all duration-1000 top-[-1vh] ${group ? 'opacity-100' : 'opacity-0'}`}>4</div>

            <div style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className={`w-[3vw] h-[8vh] transition-all duration-1000 absolute ${group ? 'left-[17vw] top-[4vh]' : 'left-[10vw]'} ${!group ? 'ring-[0.2vw] rounded-[0.4vw] ring-green-400' : ''}`}></div>

            <div style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className={`w-[3vw] h-[8vh] transition-all duration-1000 absolute ${group ? 'left-[18.5vw] top-[4vh]' : 'left-[15vw] top-[3vh]'} ${!group ? 'ring-[0.2vw] rounded-[0.4vw] ring-green-400' : ''}`}></div>

            <div style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className={`w-[3vw] h-[8vh] transition-all duration-1000 absolute  ${group ? 'left-[20vw] top-[4vh]' : 'left-[20vw] top-[2vh]'} ${!group ? 'ring-[0.2vw] rounded-[0.4vw] ring-green-400' : ''}`}></div>

            <div style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className={`w-[3vw] h-[8vh] transition-all duration-1000 absolute  ${group ? 'left-[21.5vw] top-[4vh]' : 'left-[26vw] top-[1vh]'} ${!group ? 'ring-[0.2vw] rounded-[0.4vw] ring-green-400' : ''}`}></div>
          </div>

          <div className='w-[15vw] h-[14vh] ml-[10vw] my-[2vh] relative' style={{ backgroundImage: `url(${images.smalliceberg})`, backgroundSize: '100% 100%' }} ></div>
        </>}


        {step === 3 && <>
          <div className='flex items-center justify-center py-[2vh] gap-[1vw]'>
            <div className='text-[5vh] text-white'>Drag & Click</div>
            <button className={`bg-[#e8f1fe] text-[1.5vw] text-[#3391bb] border-[#256887] border-[0.1vw] text-center px-[0.7vw] py-[0.7vh] rounded-[0.6vw] shadow-[0vh_0.8vh_0_0_#3391bb] hover:cursor-pointer hover:scale-110 transition-all duration-500`}>DONE</button>

          </div>

          <div className='w-[40vw] h-[20vh] mr-[5vw] my-[2vh] flex items-center justify-center' style={{ backgroundImage: `url(${images.iceberg})`, backgroundSize: '100% 100%' }}>

            <div className={`flex flex-col items-center justify-center gap-[1vh] transition-all duration-1000 ${drag ? 'translate-y-[16vh] translate-x-[7.5vw]' : 'translate-y-[-5vh] translate-x-[1vw]'}`}>
              <div className={`${drag ? 'bg-white text-[#2f729c]' : 'bg-[#2f729c] text-white'}  px-[0.5vw] py-[0.2vh] rounded-full text-[1.2vw] font-bold transition-all duration-500 `}>4</div>
              <div className='flex items-center justify-center space-x-[-1.5vw]'>
                <div style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className={`w-[3vw] h-[8vh]`}></div>
                <div style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className={`w-[3vw] h-[8vh]`}></div>
                <div style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className={`w-[3vw] h-[8vh]`}></div>
                <div style={{ backgroundImage: `url(${images.penguin})`, backgroundSize: '100% 100%' }} className={`w-[3vw] h-[8vh]`}></div>
              </div>
            </div>
          </div>

          <div className='w-[15vw] h-[14vh] ml-[10vw] my-[2vh]' style={{ backgroundImage: `url(${images.smalliceberg})`, backgroundSize: '100% 100%' }}></div>
        </>}


        <div className='flex items-center justify-center gap-[1vw] mb-[4vh]'>
          {/* <button onClick={() => { setStep(step - 1); setGroup(false); setDrag(false) }} className='my-[4vh] bg-white border-[0.1vw] shadow-[0vw_0.2vw_0_0_#000000] hover:shadow-[0.2vw_0.2vw_0_0_#000000] rounded-[0.5vw] hover:scale-110 transition-all duration-500 border-black w-[10vw] text-center text-[1.2vw] text-black'>{'<< BACK STEP'}</button> */}
          <button onClick={() => {
            sounds.mouseclick();
            if (step === 1) {
              sounds.bgm()
              setStep(step + 1);
              setGroup(false);
              setDrag(false);
              setAnimate(false);
            }
            else if (step === 3) {
              nextStep();
            } else {
              setStep(step + 1);
              setGroup(false);
              setDrag(false);
              setAnimate(false);
            }
          }} className={`my-[4vh] bg-white border-[0.1vw] shadow-[0vw_0.2vw_0_0_#000000] rounded-[0.5vw] transition-all duration-500 border-black w-[10vw] text-center text-[1.2vw] text-black ${animate ? 'animate-highlight' : ''}`}>{step === 3 ? 'START >>' : 'NEXT STEP'}</button>
        </div>
      </div>

      <style jsx>{`
        @keyframes highlight {
          0%, 100% {
            width: 10vw;

          }
          50% {
            width: 12vw;
          }
        }
        .animate-highlight {
          animation: highlight 1s infinite;
        }
      `}</style>
    </div>

  )
}

//left 23vw top 25vh
