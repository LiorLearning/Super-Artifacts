import { images } from '../utils/image';

interface BackgroundProps {
  highlightStation?: boolean;
}

export default function Background({ highlightStation }: BackgroundProps) {
  return (
    <div className="absolute top-0 left-0 h-full w-full">
      
      <div 
        className="w-full h-[40%]"
        style={{ backgroundImage: `url(${images.blue_background})`, backgroundPosition: '100% 100%' }}
      />
      <div 
        className="w-full h-[40%]"
        style={{ backgroundImage: `url(${images.green_background})`, backgroundPosition: '100% 100%' }}
      />
      <img src={images.railtrack} alt="railtrack" className="w-full h-[20%]" />

      <img src={images.cloud1} alt="cloud1" className="absolute top-0 left-[10vw] h-[15vh] w-auto" />
      <img src={images.cloud2} alt="cloud2" className="absolute top-[8vh] right-0 h-[15vh] w-auto" />
      <img src={images.cloud2} alt="cloud2" className="absolute -top-[2vh] right-[6vw] h-[15vh] w-auto" />

      <img src={images.cloud3} alt="cloud3" className="absolute top-[2vh] right-[28vw] h-[15vh] w-auto" />

      <img src={images.mountain} alt="mountain" className="absolute top-[10vh] left-[15vw] h-[30vh] w-auto" />


      {/* <img src={green_mountain1.src} alt="green_mountain_1" className="absolute top-[20vh] left-[1vw] h-[25vh] w-auto" /> */}
      
      <img src={images.station} alt="station" className={`absolute top-[5vh] right-[1vw] h-[45vh] w-auto ${highlightStation ? 'animate-highlightStation' : ''}`} />

      <style jsx>{`
        @keyframes highlightStation {
          0% {
            filter: drop-shadow(0 0 3px rgb(255, 179, 38)) drop-shadow(0 0 5px rgb(255, 179, 38));
          }
          50% {
            filter: drop-shadow(0 0 3px rgb(255, 179, 38)) drop-shadow(0 0 6px rgb(255, 179, 38)) drop-shadow(0 0 9px rgb(255, 179, 38));
          }
          100% {
            filter: drop-shadow(0 0 3px rgb(255, 179, 38)) drop-shadow(0 0 5px rgb(255, 179, 38));
          }
        }

        .animate-highlightStation {
          animation: highlightStation 1.5s ease-in-out 1;
        }
      `}</style>
    </div>
  );
}
