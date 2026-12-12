const menus = [
  {
    href: "#profile",
    label: "Profile",
    classname: "is-primary",
  },
  {
    href: "#quest",
    label: "Quest",
    classname: "is-success",
  },
  {
    href: "#contact",
    label: "Contact",
    classname: "is-warning",
  },
];

export default function MainMenu() {
  return (
    <header className="hero-content w-full max-w-7xl px-5 sm:px-8">
      <h1 id="hero-title" className="pixel-game-title hero-title">
        <span>The Yusuf</span>
        <span>Adventures</span>
      </h1>

      <nav className="hero-menu" aria-label="Main navigation">
        {menus.map((menu) => (
          <a
            key={menu.href}
            href={menu.href}
            className={`hero-menu__item nes-btn ${menu.classname}`}
          >
            {menu.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
