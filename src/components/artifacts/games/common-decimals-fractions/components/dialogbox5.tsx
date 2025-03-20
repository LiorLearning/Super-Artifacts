import { BaseProps } from "../utils/types";
import { images } from '../utils/image';

interface Dialogbox5Props extends BaseProps {
  onNext: () => void;
  onPrevious: () => void;
  numerator: number;
  denominator: number;
}

export default function Dialogbox5({ onNext, onPrevious, numerator, denominator, sendAdminMessage }: Dialogbox5Props) {
  
  return (
    <div className='fixed inset-0 bg-black/50 z-50 flex items-center justify-center right-0 ml-[25.5%] w-[75%]'>
      <div className={`bg-black border-[1vh] rounded-[5vh] flex flex-col items-center w-[55%] py-[4vh] p-[3vh] text-white justify-center`}>

      <div style={{ backgroundImage: `url(${images.downBanner})`, backgroundSize: '100% 100%', backgroundRepeat: 'no-repeat' }}
          className='w-[17vw] h-[6.5vw] flex justify-center items-center text-black gap-[1vh] pb-[0.5vw]'>

          <h1 className='text-[#8A1900] text-[1.3vw] pl-[1vw]'>SPLIT THE LOCK</h1>
        </div>

        <div className='flex flex-col justify-center items-center my-[7vh]'>
          <img src={images.locksplit} className='w-[30vw] h-auto' />
        </div>

        <div className={`flex justify-center items-center gap-[2vh]`}>
          <button className={`bg-[#ffd700] border-[0.2vh] border-black w-[18vh] text-center leading-none py-[1vh] rounded-[3vh] text-black text-[2.4vh] shadow-[-0.4vh_0.4vh_0vh_0vh_#b07600] hover:shadow-[-0.6vh_0.6vh_0vh_0vh_#b07600] hover:translate-x-[-0.2vh] transition-all hover:bg-[#ffe555] duration-300`}
            onClick={() => {
              onPrevious();
            }}>
            {'<< BACK'}
          </button>
          <button className={`bg-[#ffd700] border-[0.2vh] border-black w-[18vh] text-center leading-none py-[0.5vh] rounded-[3vh] text-black text-[2.4vh] shadow-[-0.4vh_0.4vh_0vh_0vh_#b07600] hover:shadow-[-0.6vh_0.6vh_0vh_0vh_#b07600] hover:translate-x-[-0.2vh] transition-all hover:bg-[#ffe555] duration-300 flex justify-center items-center gap-[1vh]`}
            onClick={() => {
              onNext();
            }}>
            {'SPLIT'}
            <img src={images.hammer} className='w-[1.85vw] h-auto' />
          </button>
        </div>

        <div className={'flex justify-center items-center gap-[2vh] mt-[4vh]'}>
          <div className={`w-[8vh] h-[0.7vh] bg-green-500`}></div>
          <div className={`w-[8vh] h-[0.7vh] bg-green-500`}></div>
        </div>

      </div>
    </div>

  )
}
