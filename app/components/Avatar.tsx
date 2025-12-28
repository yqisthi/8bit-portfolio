import Image from 'next/image';
import characterIcon from '@/public/character.png';

export default function Avatar() {
  return (
    <div className="flex flex-col mt-3">
      <h1 className="nes-btn mb-2! md:hidden!">Yusuf</h1>
      <a href="#" className="nes-badge w-40! h-37.75!">
        <span className="is-dark bg-white! ">
          <Image src={characterIcon} alt={''} />
        </span>
      </a>
      <h1 className="nes-btn mt-4! hidden! md:block!">Yusuf</h1>
    </div>
  );
}
