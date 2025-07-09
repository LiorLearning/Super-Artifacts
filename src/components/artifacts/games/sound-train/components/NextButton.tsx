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
        className="bg-[#e4d187] mt-[50vh] text-[#6f2a14] font-extrabold text-[3vh] py-[2vh] w-[17vw] rounded-[3vh] border-[0.2vw] border-[#936f27] shadow-[0vh_0.8vh_0_0_#9d6728] rounded-br-[1vw] hover:cursor-pointer hover:scale-110 transition-all duration-500 hover:shadow-[0.5vh_0.5vh_0_0_#664723] tracking-widest">
        NEXT STEP
      </button>
    </div>
  );
}
