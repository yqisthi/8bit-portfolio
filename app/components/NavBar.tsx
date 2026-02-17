export default function Navbar() {
  return (
    <nav className="sticky top-0 z-100 w-full border-b-2 border-black bg-white px-6 py-3">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <div className="text-2xl">YUSUF</div>
        <div className="flex gap-6 font-pixel text-[14px] items-center">
          <a href="#about" className="hover:underline ">
            About
          </a>
          <a href="#projects" className="hover:underline">
            Projects
          </a>
          <a href="#skills" className="hover:underline">
            Skills
          </a>
          <a href="#contact" className="hover:underline">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
