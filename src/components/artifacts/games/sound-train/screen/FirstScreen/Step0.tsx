import { useEffect, useRef, useState } from 'react';
import { useGameState, useNarrations } from '../../state-utils';
import { BaseProps } from '../../utils/types';
import { goToStep } from '../../utils/helper';
import { images } from '../../utils/image';
import { sounds } from '../../utils/sound';
import NextButton from '../../components/NextButton';
import Background from '../../components/background';

interface Screen1Step0Props extends BaseProps {

}

export default function Screen1Step0({ sendAdminMessage }: Screen1Step0Props) {


  const { gameStateRef, setGameStateRef } = useGameState();
  const narration = useNarrations();
  const hasGameStartedRef = useRef(false);
  const word = gameStateRef.current.state1.words[0];
  const [showNext, setShowNext] = useState(false);
  const [start, setStart] = useState(true);
  const [end, setEnd] = useState(false);
  const [highlightIcon, setHighlightIcon] = useState(false);
  const [startTrain, setStartTrain] = useState(false);
  const [iconDone, setIconDone] = useState(false);
  const [iconAnimation, setIconAnimation] = useState(false);
  const [highlightStation, setHighlightStation] = useState(false);

  useEffect(() => {
    if (!hasGameStartedRef.current) {
      hasGameStartedRef.current = true;




    }
  }, []);

  function handleStart() {
    sounds.bgm();
    sounds.click();

    sounds.Step0();

    setStart(false);
    setStartTrain(true);


    //time to come train to center
    setTimeout(() => {

      setHighlightIcon(true);
      setTimeout(() => {
        setHighlightIcon(false);

        setIconAnimation(true);
        setIconDone(true);

        setTimeout(() => {
          setIconAnimation(false);
          setHighlightStation(true);
          sounds.icondrop();
          setTimeout(() => {
            setHighlightStation(false);
            setEnd(true);
            setTimeout(() => {
              setShowNext(true);
            }, 3000);
          }, 1000);
        }, 3000)
      }, 2000);

    }, 3000)

  }


  const getTrainStyles = () => {
    let transform = 'translateX(-100%)'; // Initial position (left)

    if (end) {
      transform = 'translateX(170%)'; // Move to right end
    } else if (startTrain) {
      transform = 'translateX(61%)'; // Move to center
    }

    return {
      transition: 'transform 3000ms ease-in-out',
      transform: transform,
    };
  };

  return (
    <div className="mx-auto overflow-hidden  relative h-full select-none">


      {start && <div className="fixed inset-0 bg-black/80 z-50 flex flex-col items-center justify-center gap-[2vh]">

        <img src={images.soundtrain_logo} alt="soundtrain_logo" className="top-[15vh] left-1/2 z-10 h-[20vh]" />

        <img src={images.start} alt="start" className="h-[20vh] w-auto rounded-[3.3vh] transition duration-300 hover:scale-[1.05] shadow-[0vh_1vh_0_0_#08746c] hover:cursor-pointer hover:shadow-[1.1vh_1.1vh_0_0_#08746c]"
          onClick={handleStart}
        />
      </div>}

      {iconAnimation && (
        <div className="fixed inset-0 w-full h-full bg-black bg-opacity-50 z-20 pointer-events-none">
          <img
            src={images.apple}
            alt="apple"
            style={{ animation: 'moveicon 3s ease-in-out 1' }}
            className="absolute bottom-[23.5vh] left-[42vw] h-[15.75vh] w-[9vw] z-40"
          />
        </div>
      )}


      {showNext && <div className="fixed inset-0 bg-black/90 z-50 flex flex-col items-center justify-center right-0 w-full space-y-[-4vh]">

        <img  src={images.master} alt="master" className="h-[25vh] w-auto "/>
        <img src={images.startlevel1} alt="next" className="h-[20vh] w-auto rounded-[3.3vh] transition duration-300 shadow-[0vh_1vh_0_0_#275d7f] hover:cursor-pointer hover:scale-[1.05] hover:shadow-[1.1vh_1.1vh_0_0_#275d7f]"
          onClick={() => {
            sounds.click();
            goToStep('first', setGameStateRef, 1)
          }}
        />
      </div>}




      <Background highlightStation={highlightStation} />

      <div
        className="absolute bottom-0 flex flex-row justify-center items-center -space-x-[2vw] "
        style={getTrainStyles()}>

        <div className="relative h-[35vh] w-[20vw]" style={{ transform: 'translateZ(0)' }}>
          <img src={images.coach} alt="coach" className="h-full w-full" />

          <img
            src={images.apple}
            alt="apple"
            style={{ animation: highlightIcon ? 'highlight 1.5s ease-in-out infinite' : 'none' }}
            className={`absolute top-[20%] left-[28%] h-[45%] w-[45%] z-40 ${iconDone ? 'opacity-0' : 'hover:cursor-pointer'} `}
          />

        </div>

        <img src={images.joint} alt="joint" className="h-[3vh] w-[6vw] -mb-[20vh] z-[1] rotate-[-2deg]" />

        <img src={images.train} alt="train" className="h-[45vh] w-auto mb-[10vh]" />
      </div>


      <style jsx>{`


        @keyframes highlight {
          0% {
            filter: drop-shadow(0 0 5px white) drop-shadow(0 0 7px white);
          }
          50% {
            filter: drop-shadow(0 0 10px white) drop-shadow(0 0 15px white) drop-shadow(0 0 20px white);
          }
          100% {
            filter: drop-shadow(0 0 5px white) drop-shadow(0 0 7px white);
          }
        }

        


        @keyframes moveicon {
          0% {
            transform: translate(0, 0) scale(1);
            rotate: 0deg;
            opacity: 1;
          }

          30% {
            transform: translate(0, -25vh) scale(0.9);
            rotate: 0deg;
            opacity: 1;
          }
          40% {
            transform: translate(0, -25vh) scale(1.1);
            rotate: -5deg;
            opacity: 1;
          }
          50% {
            transform: translate(0, -25vh) scale(1);
            rotate: 0deg;
            opacity: 1;
          }
          60% {
            transform: translate(0, -25vh) scale(1.1);
            rotate: 5deg;
            opacity: 1;
          }
          
          100% {
            transform: translate(-3vw, -22vh) scale(0);
            rotate: 50deg;
            opacity: 0.5;
          }
        }

      `}</style>



    </div>
  );
}