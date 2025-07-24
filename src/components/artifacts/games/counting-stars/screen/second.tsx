import { useGameState } from '../state-utils';
import { BaseProps } from '../utils/types';

// Asset imports
import backgroundImage from '../counting-stars-assets/image/background.png';

export default function SecondScreen({ sendAdminMessage }: BaseProps) {
  const { setGameState } = useGameState();

  return (
    <div 
      className="mx-auto space-y-4 p-4 flex justify-center items-center min-h-screen"
      style={{
        backgroundImage: `url(${backgroundImage.src})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="text-white text-2xl font-bold">
        Final Screen - Game Complete!
      </div>
    </div>
  );
}
  
  