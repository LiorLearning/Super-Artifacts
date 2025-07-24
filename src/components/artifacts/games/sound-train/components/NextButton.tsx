import { images } from "../utils/image";

interface NextButtonProps {
  onClick: () => void;
}

export default function NextButton({
  onClick,
}: NextButtonProps) {
  return (
      <div className="fixed inset-0 bg-white/90 z-50 flex flex-col items-center justify-center right-0 w-full">
        <img src={images.master} alt="master" className="h-[25vh] w-auto" draggable={false} />
        <button
          type="button"
          aria-label="next"
          onClick={onClick}
          className="focus:outline-none focus-visible:ring-pink-400 focus-visible:ring-[1vh] border-none bg-transparent p-0 m-0 translate-y-[-4.5vh] transition-all duration-300 rounded-[3.3vh] shadow-[0vh_1vh_0_0_#08746c] hover:shadow-[1.1vh_1.1vh_0_0_#08746c]">
          <img
            src={images.next}
            alt="next"
            className="h-[20vh] w-auto"
            draggable={false}
            aria-hidden="true"
          />
        </button>
      </div>
  );
}
