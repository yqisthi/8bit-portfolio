import Image from "next/image";
import arrowIcon from "@/public/arrow.png";

export default function ContinueArrow() {
  return (
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-[#92cc41]  nes-pointer animate-bounce">
      <h2 className="text-lg font-bold whitespace-nowrap">Enter Journey!</h2>
      <Image width={48} src={arrowIcon} alt={""} />
    </div>
  );
}
