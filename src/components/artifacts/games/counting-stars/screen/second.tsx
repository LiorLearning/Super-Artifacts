import { useGameState } from '../state-utils';
import { BaseProps } from '../utils/types';
import { Button } from '@/components/ui/button';

// Asset imports
import backgroundImage from '../counting-stars-assets/image/background.png';

export default function SecondScreen({ sendAdminMessage }: BaseProps) {
  const { setGameState } = useGameState();

  const handleNextScreen = () => {
    setGameState({ screen: 'third' });
  };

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
      <Button onClick={handleNextScreen} className="text-lg px-8 py-4">
        MOVE TO NEXT SCREEN
      </Button>
    </div>
  );
}
  
  