export default function Footer() {
  return (
    <section className="bg-slate-50 w-full py-6 border-t-3 border-slate-700 font-title">
      <div className="flex items-center justify-center gap-8">
        <a
          href="mailto:yqisthi2002@gmail.com"
          aria-label="Email"
          className="nes-icon gmail is-medium"
        />
        <a
          href="https://github.com/yqisthi"
          aria-label="Github"
          target="_blank"
          className="nes-icon github is-medium"
        />
        <a
          href="https://www.linkedin.com/in/yusufqisthi/"
          aria-label="LinkedIn"
          target="_blank"
          className="nes-icon linkedin is-medium"
        />
      </div>
      <div className="text-center mt-4">
        © 2026 Yusuf Qisthi. Made with{" "}
        <span className="nes-icon is-small heart"></span> and passion
      </div>
    </section>
  );
}
