const WHATSAPP_URL =
  "https://wa.me/5521980163780?text=Ol%C3%A1%2C%20Karina!%20Gostaria%20de%20agendar%20uma%20sess%C3%A3o%20de%20psicoterapia.";

function Brain({ className }: { className: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        fillOpacity="0.08"
        d="M12 5.2a3 3 0 0 0-5.7-1.3A4 4 0 0 0 3.75 9.6a4 4 0 0 0 .56 6.58A4 4 0 0 0 12 18.2Z"
      />
      <path
        fill="currentColor"
        fillOpacity="0.08"
        d="M12 5.2a3 3 0 0 1 5.7-1.3 4 4 0 0 1 2.55 5.7 4 4 0 0 1-.56 6.58A4 4 0 0 1 12 18.2Z"
      />
      <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
    </svg>
  );
}

function InfoSparklesIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M10.6 3.4c.6 4.4 2.2 6 6.6 6.6-4.4.6-6 2.2-6.6 6.6-.6-4.4-2.2-6-6.6-6.6 4.4-.6 6-2.2 6.6-6.6Z" />
      <path d="M18.4 14.6c.3 1.9 1.1 2.7 3 3-1.9.3-2.7 1.1-3 3-.3-1.9-1.1-2.7-3-3 1.9-.3 2.7-1.1 3-3Z" />
    </svg>
  );
}

function BrainIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
      <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
      <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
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
        <Brain className="soon-float soon-float--1" />
        <Brain className="soon-float soon-float--2" />
        <Brain className="soon-float soon-float--3" />
        <Brain className="soon-float soon-float--4" />
        <span className="soon-grain" />
      </div>

      <div className="soon-stage">
        <span className="soon-halo" aria-hidden="true" />

        <section className="soon-card">
          <div className="soon-head">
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

            <p className="soon-credentials">
              <span>Psicóloga</span>
              <span>Neuropsicóloga</span>
              <span>CRP 05/59617</span>
            </p>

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
              Estamos preparando o novo site com muito cuidado. Em breve, ele
              estará pronto para receber você.
            </p>
          </div>

          <div className="soon-body">
            <ul className="soon-info">
              <li>
                <span className="soon-info-icon">
                  <InfoSparklesIcon />
                </span>
                <span className="soon-info-text">
                  Terapia e Autoconhecimento
                </span>
              </li>
              <li>
                <span className="soon-info-icon">
                  <BrainIcon />
                </span>
                <span className="soon-info-text">
                  Especialista em Avaliação Neuropsicológica e Saúde Mental
                </span>
              </li>
            </ul>

            <a
              className="soon-whatsapp"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Agendar sessão de Psicoterapia pelo WhatsApp no número (21) 98016-3780"
            >
              <WhatsAppIcon />
              <span>
                Agende sua sessão de Psicoterapia online/presencial:{" "}
                <strong>(21) 98016-3780</strong>
              </span>
            </a>

            <p className="soon-footer">
              <span>© {year} Karina França</span>
              <span className="soon-footer-dot" aria-hidden="true" />
              <span>Psicóloga</span>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
