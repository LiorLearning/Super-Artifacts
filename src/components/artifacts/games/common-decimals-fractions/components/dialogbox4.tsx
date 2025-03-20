import { BaseProps } from "../utils/types";
import { images } from '../utils/image';


interface Dialogbox4Props extends BaseProps {
  onNext: () => void;
  numerator: number;
  denominator: number;
}

export default function Dialogbox4({ onNext, numerator, denominator, sendAdminMessage }: Dialogbox4Props) {


  return (
    <div className='fixed inset-0 bg-black/50 z-50 flex items-center justify-center right-0 ml-[25.5%] w-[75%]'>
      <div className={`bg-black border-[1vh] rounded-[5vh] flex flex-col items-center w-[55%] py-[4vh] p-[3vh] text-white justify-center`}>

        <div style={{ backgroundImage: `url(${images.redbanner})`, backgroundSize: '100% 100%', backgroundRepeat: 'no-repeat' }}
          className='w-[17vw] h-[6.5vw] flex justify-center items-center text-black gap-[1vh] pb-[0.5vw]'>

          <h1 className='text-white text-[1.3vw] pl-[1vw]'>KEY DID NOT FIT</h1>
        </div>

        {numerator == 1 && denominator == 4 && <div className='flex flex-col justify-center items-center'>
          <img src={images.onefourthWrong} className='w-[17vw] h-auto' />
        </div>}

        {numerator == 3 && denominator == 4 && <div className='flex flex-col justify-center items-center'>
          <img src={images.threefourthWrong} className='w-[17vw] h-auto' />
        </div>}


        <button className={`bg-[#ffd700] mt-[3vw] border-[0.2vh] border-black w-[9vw] text-center leading-none py-[1vh] rounded-[3vh] text-black text-[2.4vh] shadow-[-0.4vh_0.4vh_0vh_0vh_#b07600] hover:shadow-[-0.6vh_0.6vh_0vh_0vh_#b07600] hover:translate-x-[-0.2vh] transition-all hover:bg-[#ffe555] duration-300`}
          onClick={() => {
            onNext();
          }}>
          {'NEXT >>'}
        </button>

        <div className={'flex justify-center items-center gap-[2vh] mt-[4vh]'}>
          <div className={`w-[8vh] h-[0.7vh] bg-green-500`}></div>
          <div className={`w-[8vh] h-[0.7vh] bg-white`}></div>
        </div>
      </div>
    </div>

  )
}
