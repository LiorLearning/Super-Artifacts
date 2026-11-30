import { useEffect, useState } from 'react';
import { useRef } from 'react';
import FirstScreen from './screen/FirstScreen/first';
import SecondScreen from './screen/SecondScreen/second';
import ThirdScreen from './screen/ThirdScreen/third';
import FourthScreen from './screen/FourthScreen/fourth';
import FifthScreen from './screen/FifthScreen/fifth';
import { useGameState } from './state-utils';
import { DevHelper } from './utils/helper';
import { LoadingAssets } from './utils/loadingassets';
import { preloadAssets } from './utils/preloader';
import SixthScreen from './screen/SixthScreen/sixth';



interface GameProps {
  sendAdminMessage: (role: string, content: string, onComplete?: () => void) => Promise<string>;
}

export default function Game({sendAdminMessage}: GameProps) {
  const { gameStateRef } = useGameState();
  const { screen } = gameStateRef.current;
  const { step: step1 } = gameStateRef.current.state1;
  const { step: step2 } = gameStateRef.current.state2;
  const { step: step3 } = gameStateRef.current.state3;
  const { step: step4 } = gameStateRef.current.state4;
  const { step: step5 } = gameStateRef.current.state5;
  const { step: step6 } = gameStateRef.current.state6;
  
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Start preloading assets
    function onComplete() {
      setIsLoading(false);
    }

    preloadAssets({ onComplete });
  }, []);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [step1, step2, step3, step4, step5, step6, screen]);

  return (
    <div className="mx-auto flex h-full min-h-0 flex-col game font-jaro">
      <div ref={bottomRef} style={{ height: 0 }} />

      <div className="shrink-0"><DevHelper /></div>

      {/* Game screens */}
      <div className="min-h-[480px] flex-1" style={{ containerType: 'size' }}>
        {isLoading && <LoadingAssets/>}
        {screen === 'first' && !isLoading && <FirstScreen sendAdminMessage={sendAdminMessage}/>}
        {screen === 'second' && !isLoading && <SecondScreen sendAdminMessage={sendAdminMessage}/>}
        {screen === 'third' && !isLoading && <ThirdScreen sendAdminMessage={sendAdminMessage}/>}
        {screen === 'fourth' && !isLoading && <FourthScreen sendAdminMessage={sendAdminMessage}/>}
        {screen === 'fifth' && !isLoading && <FifthScreen sendAdminMessage={sendAdminMessage}/>}
        {screen === 'sixth' && !isLoading && <SixthScreen sendAdminMessage={sendAdminMessage}/>}
      </div>

      {/* Select font */}
      <style jsx global>{`
          @import url('https://fonts.googleapis.com/css2?family=Jaro:opsz@6..72&display=swap');
          .font-jaro {
            font-family: "Jaro", sans-serif;
            font-optical-sizing: auto;
            font-weight: 400;
            font-style: normal;
          }
        `}</style>

    </div>
  )
}
