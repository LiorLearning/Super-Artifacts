import { useGameState } from '../state-utils';
import { BaseProps } from '../utils/types';
import { Button } from '@/components/ui/button';

// Asset imports
import backgroundImage from '../counting-stars-assets/image/background.png';

export default function ThirdScreen({ sendAdminMessage }: BaseProps) {
  const { setGameState } = useGameState();

  const handleFirstScreen = () => {
    setGameState({ screen: 'first' });
  };

  return (
    <div 
      className="mx-auto space-y-4 p-4 flex flex-col justify-center items-center min-h-screen"
      style={{
        backgroundImage: `url(${backgroundImage.src})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="text-2xl font-bold mb-8">
        MOVE TO FIRST SCREEN
      </div>
      <Button onClick={handleFirstScreen} className="text-lg px-8 py-4">
        Go to First Screen
      </Button>
    </div>
  );
}