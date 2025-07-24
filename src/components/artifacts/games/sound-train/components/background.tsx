import { images } from '../utils/image';

interface BackgroundProps {
  highlightStation?: boolean;
  light?: boolean;
}

export default function Background({ highlightStation, light = true }: BackgroundProps) {
  return (
    <div className="relative top-0 left-0 h-full w-full select-none">


      
      <img src={images.cloud} alt="cloud" className="absolute top-[5vh]  left-[5%] z-10 h-[20vh]" draggable={false} />
      <img src={images.cloud} alt="cloud" className="absolute top-[2vh]  left-[20%] z-10 h-[20vh]" draggable={false} /> 
      <img src={images.cloud} alt="cloud" className="absolute top-[18vh]  left-[18%] z-10 h-[10vh]" draggable={false} />
      <img src={images.cloud} alt="cloud" className="absolute top-[5vh]  right-[5%] z-10 h-[20vh]" draggable={false} />
      <img src={images.cloud} alt="cloud" className="absolute top-[2vh]  right-[22%] z-10 h-[15vh]" draggable={false} />


      <div className="absolute top-0 left-0 h-full w-full">
        <img src={images.blue_background} alt="platform" className="h-[55%] w-full" draggable={false} />

        <div style={{ backgroundImage: `url(${images.green_background})`, backgroundPosition: '100% 100%' }}
          className="h-[20%] w-full flex flex-row justify-center items-center">

          <div style={{ backgroundImage: `url(${images.fence})`, backgroundSize: '100% 100%' }}
            className="h-[14vh] w-[25vw] translate-y-[-13vh]">
          </div>

          <div style={{ backgroundImage: `url(${images.platform})`, backgroundSize: '100% 100%' }}
            className="h-[18vh] w-[50vw] flex items-end justify-center translate-y-[-5vh]">

            <div className="w-[30%] flex items-center justify-center translate-y-[-8vh]">
              <img src={light ? images.greenlight : images.redlight} alt="light" className="h-[25vh] w-auto" draggable={false} />
            </div>

            <div className="w-[60%] flex items-center justify-center translate-y-[-10vh]">
              <img src={images.station} alt="light" className={`h-[55vh] w-[25vw] ${highlightStation ? 'animate-highlightStation z-40' : ''}`} draggable={false} />
            </div>
          </div>

          <div style={{ backgroundImage: `url(${images.fence})`, backgroundSize: '100% 100%' }}
            className="h-[14vh] w-[25vw] translate-y-[-13vh]">
          </div>

        </div>



        <div style={{ backgroundImage: `url(${images.floor_background})`, backgroundPosition: '100% 100%' }}
          className="h-[25%] w-full space-y-[-4vh]">
          <img src={images.track1} alt="track1" className="h-[15vh] w-full" draggable={false} />
          <img src={images.track2} alt="track2" className="absolute bottom-[7vh] left-0  z-[10] h-[6vh] w-full" draggable={false} />
        </div>
      </div>








      <style jsx>{`
        @keyframes highlightStation {
          0% {
            filter: drop-shadow(0 0 3px rgb(255, 245, 202)) drop-shadow(0 0 5px rgb(255, 245, 202));
          }
          50% {
            filter: drop-shadow(0 0 3px rgb(255, 245, 202)) drop-shadow(0 0 9px rgb(255, 245, 202)) drop-shadow(0 0 15px rgb(255, 245, 202));
          }
          100% {
            filter: drop-shadow(0 0 3px rgb(255, 245, 202)) drop-shadow(0 0 5px rgb(255, 245, 202));
          }
        }

        .animate-highlightStation {
          animation: highlightStation 1.5s ease-in-out 1;
        }
      `}</style>
    </div>
  );
}
