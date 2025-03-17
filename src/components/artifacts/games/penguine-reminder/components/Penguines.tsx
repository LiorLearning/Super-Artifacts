import React from 'react';
import Image from 'next/image';
import { images } from '../utils/image'; // Ensure this path is correct

interface PenguinsProps {
  count: number;
  onClick?: (index: number) => void;
  selectedPenguins?: number[];
  circleColor?: string; // New prop for circle color
}

const Penguins: React.FC<PenguinsProps> = ({ count, onClick, selectedPenguins = [], circleColor = 'lightblue' }) => {
  const penguinsArray = Array.from({ length: count }, (_, index) => index);

  return (
    <div className="flex flex-col items-center">
      <div
        className="flex justify-center items-center"
        style={{
          width: '100px', // Adjust size as needed
          height: '100px', // Adjust size as needed
          borderRadius: '50%',
          position: 'absolute',
          left:"2vh"
        }}
      >
        {penguinsArray.map((penguinIndex) => (
          <div
            key={penguinIndex}
            onClick={() => onClick && onClick(penguinIndex)}
            className={`cursor-pointer transition-colors duration-300 rounded-md ${
              selectedPenguins.includes(penguinIndex) ? 'bg-green-100' : ''
            }`}
            style={{
              position: 'absolute',
              transform: `translate(-50%, -50%)  translate(40px)`, // Positioning around the circle
            }}
          >
            <Image src={images.pengiune} alt="penguin" width={35} height={35} />
          </div>
        ))}
        <div style={{
          width: '10vh', // Adjust size as needed
          height: '2vh', // Adjust size as needed
          borderRadius: '50%',
          backgroundColor: circleColor,
          position: 'absolute',
        }}>

        </div>
      </div>
    </div>
  );
};

export default Penguins;