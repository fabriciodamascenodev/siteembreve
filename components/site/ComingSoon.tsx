function Sparkle({ className }: { className: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        d="M12 0c.8 7.2 4.8 11.2 12 12-7.2.8-11.2 4.8-12 12-.8-7.2-4.8-11.2-12-12C7.2 11.2 11.2 7.2 12 0Z"
      />
    </svg>
  );
}

export default function ComingSoon() {
  const year = new Date().getFullYear();

  return (
    <main className="soon" aria-labelledby="soon-title">
      <div className="soon-bg" aria-hidden="true">
        <span className="soon-blob soon-blob--lilac" />
        <span className="soon-blob soon-blob--blush" />
        <span className="soon-blob soon-blob--peach" />
        <span className="soon-blob soon-blob--mist" />
        <Sparkle className="soon-spark soon-spark--1" />
        <Sparkle className="soon-spark soon-spark--2" />
        <Sparkle className="soon-spark soon-spark--3" />
        <Sparkle className="soon-spark soon-spark--4" />
        <Sparkle className="soon-spark soon-spark--5" />
        <span className="soon-grain" />
      </div>

      <div className="soon-stage">
        <span className="soon-halo" aria-hidden="true" />

        <section className="soon-card">
          <div className="soon-brand">
            <img
              className="soon-logo"
              src="/logo.png"
              alt="Karina França — Psicóloga"
              width={512}
              height={139}
              fetchPriority="high"
            />
          </div>

          <p className="soon-badge">
            <span className="soon-badge-dot" aria-hidden="true" />
            Em breve
          </p>

          <h1 id="soon-title" className="soon-title">
            <span className="soon-title-line">Um novo site</span>
            <span className="soon-title-line">
              está <em>chegando.</em>
            </span>
          </h1>

          <p className="soon-text">
            Estamos preparando o novo site da psicóloga{" "}
            <strong>Karina França</strong> com muito cuidado. Em breve, ele
            estará pronto para receber você.
          </p>

          <p className="soon-footer">
            <span>© {year} Karina França</span>
            <span className="soon-footer-dot" aria-hidden="true" />
            <span>Psicóloga</span>
          </p>
        </section>
      </div>
    </main>
  );
}
