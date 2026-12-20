export default function Footer() {
  return (
    <footer
      id="footer"
      className="border-t border-white/10 bg-black px-6 py-10"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div>
          <p className="text-xl font-bold text-white">
            Ben Nguyen<span className="text-primary">.</span>
          </p>
          <p className="mt-1 text-sm text-neutral-400">
            © {new Date().getFullYear()} Ben Nguyen.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-neutral-300">
          <a
            href="https://github.com/hereisben"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/here-is-ben"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary"
          >
            LinkedIn
          </a>
          <a
            href="mailto:hi.imben.nguyen@gmail.com"
            className="hover:text-primary"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
