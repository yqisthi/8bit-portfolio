export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__links">
        <a href="mailto:yqisthi2002@gmail.com" aria-label="Email">
          <span className="nes-icon gmail" aria-hidden="true" />
        </a>
        <a
          href="https://github.com/yqisthi"
          aria-label="GitHub"
          target="_blank"
          rel="noreferrer"
        >
          <span className="nes-icon github" aria-hidden="true" />
        </a>
        <a
          href="https://www.linkedin.com/in/yusufqisthi/"
          aria-label="LinkedIn"
          target="_blank"
          rel="noreferrer"
        >
          <span className="nes-icon linkedin" aria-hidden="true" />
        </a>
      </div>
      <p className="site-footer__caption">
        <span>© 2026 Yusuf Qisthi.</span>{" "}
        <span>
          Made with{" "}
          <span className="nes-icon is-small heart" role="img" aria-label="love" />{" "}
          and passion
        </span>
      </p>
    </footer>
  );
}
