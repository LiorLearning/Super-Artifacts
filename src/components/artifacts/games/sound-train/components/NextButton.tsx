interface NextButtonProps {
  onClick: () => void;
}

export default function NextButton({
  onClick,
}: NextButtonProps) {
  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex flex-col items-center justify-center right-0 w-full gap-[5vh]">
      <button
        onClick={onClick}
        className="bg-[#e4d187] text-[#6f2a14] font-bold text-[3vh] py-[2vh] w-[15vw] rounded-tl-[1vw] border-[0.2vw] border-white shadow-[0vh_0.8vh_0_0_#9d6728] rounded-br-[1vw] hover:cursor-pointer hover:scale-110 transition-all duration-500 hover:shadow-[0.5vh_0.5vh_0_0_#664723]"
      >
        NEXT STEP
      </button>
    </div>
  );
}
