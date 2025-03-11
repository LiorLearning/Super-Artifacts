import KeyImage from '../assets/Key.png';
import NumeratorPart from '../assets/ColumnKey.png';
import Dviders from '../assets/KeyDivider.png';

interface KeyProps {
  n: number;  //numerator
  a: number;  //row
  b: number;  //column 
  isActive: boolean;
  className?: string; // additional className prop
}

export default function NewKey({ n=2, a, b, isActive, className = '' }: KeyProps) {

  const imageClass = !isActive ? 'grayscale' : '';

  return (
    <div className={`flex flex-col justify-center items-center ${!isActive ? 'scale-[0.75] opacity-50' : 'scale-[1.1]'}`}>
      <div className={`relative`}>
        <img className={`${imageClass} ${className}  w-[18vh] h-auto `} src={KeyImage.src} alt="key" />
        <div className='flex flex-wrap content-start absolute w-[15.8vh] h-[49%] top-[1.2vh] left-[1.1vh] z-10'>
          {Array.from({ length: a * b }, (_, i) => (
            i < n && (
              <img
                key={`numerator-${i}`}
                style={{ width: `${100 / b}%`, height: `${100 / a}%` }}
                className={imageClass}
                src={NumeratorPart.src}
                alt="numerator"
              />
            )
          ))}
        </div>
        <div className='flex justify-between items-center absolute w-[15.8vh] h-[49%] top-[1.2vh] left-[1.1vh]'>
          {Array.from({ length: b + 1 }, (_, i) => (
            <img
              key={`divider-${i}`}
              className={`h-[99%] ${imageClass}`}
              src={Dviders.src}
              alt="divider"
            />
          ))}
        </div>
        {a != 1 && <div className='flex justify-between items-center absolute w-[15.8vh] h-[49%] top-[1.2vh] left-[1.1vh] rotate-90'>
          {Array.from({ length: a + 1 }, (_, i) => (
            <img
              key={`divider-${i}`}
              className={`h-[99%] ${imageClass}`}
              src={Dviders.src}
              alt="divider"
            />
          ))}
        </div>}
      </div>

      <style jsx>{`
        .shadow-yellow-pulse {
          filter: drop-shadow(0 0 10px yellow);
          animation: pulse 1s infinite;
        }

        @keyframes pulse {
          0% {
        filter: drop-shadow(0 0 5px yellow);
          }
          50% {
        filter: drop-shadow(0 0 10px yellow);
          }
          100% {
        filter: drop-shadow(0 0 5px yellow);
          }
        }
      `}</style>
    </div>
  );
}