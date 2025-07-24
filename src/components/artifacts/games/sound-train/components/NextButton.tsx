import { images } from "../utils/image";

interface NextButtonProps {
  onClick: () => void;
}

export default function NextButton({
  onClick,
}: NextButtonProps) {
  return (
      <div className="fixed inset-0 bg-white/90 z-50 flex flex-col items-center justify-center right-0 w-full">
        <img src={images.master} alt="master" className="h-[25vh] w-auto" />
        <img
          src={images.next}
          alt="next"
          className="h-[20vh] w-auto rounded-[3.3vh] transition duration-300 shadow-[0vh_1vh_0_0_#08746c] hover:cursor-pointer hover:scale-[1.05] hover:shadow-[1.1vh_1.1vh_0_0_#08746c] translate-y-[-4.5vh]"
          onClick={onClick}
        />
      </div>
  );
}
