export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-14 pt-8 sm:px-6">
      <section className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
        <article className="bento-card relative overflow-hidden md:col-span-8 md:row-span-2">
          <div className="pointer-events-none absolute -right-16 -top-12 h-52 w-52 rounded-full bg-cyan-300/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 left-8 h-52 w-52 rounded-full bg-yellow-300/20 blur-3xl" />
          <p className="text-xs uppercase tracking-[0.25em] text-cyan-200/85">
            Marcelo Design X Experience
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-[0.95] text-white sm:text-6xl">
            PIERLUIGI
            <br />
            <span className="bg-gradient-to-r from-yellow-300 to-cyan-300 bg-clip-text text-transparent">
              CIULLO
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/80">
            Il tuo evento. <span className="text-cyan-200">Virale.</span>{" "}
            <span className="text-yellow-200">Indimenticabile.</span>
          </p>
        </article>

        <article id="urgency" className="bento-card md:col-span-4">
          <p className="text-xs uppercase tracking-[0.22em] text-white/65">Urgency</p>
          <p className="mt-4 text-sm uppercase tracking-[0.16em] text-white/80">
            LE PRENOTAZIONI CHIUDONO IL
          </p>
          <p className="mt-2 inline-flex rounded-xl border border-[#D4AF37]/60 bg-[#D4AF37]/20 px-3 py-2 text-3xl font-extrabold leading-tight text-[#FFF3B0] shadow-[0_0_18px_rgba(212,175,55,0.55)]">
            01 GIUGNO
          </p>
          <p className="mt-3 text-sm text-white/65">
            Posti limitati per garantire produzione contenuti e servizio premium.
          </p>
        </article>

        <article id="bar" className="bento-card md:col-span-4">
          <p className="text-xs uppercase tracking-[0.22em] text-white/65">Bar service</p>
          <ul className="mt-4 space-y-3 text-white/88">
            <li className="shake-subtle-hover rounded-xl border border-white/10 bg-white/5 px-3 py-2">
              Drinklist su misura
            </li>
            <li className="shake-subtle-hover rounded-xl border border-white/10 bg-white/5 px-3 py-2">
              Ingredienti premium
            </li>
            <li className="shake-subtle-hover rounded-xl border border-white/10 bg-white/5 px-3 py-2">
              Eventi corporate e privati
            </li>
          </ul>
        </article>

        <article id="media" className="bento-card md:col-span-5">
          <p className="text-xs uppercase tracking-[0.22em] text-white/65">Media features</p>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-white/85">
            <div className="shake-subtle-hover rounded-xl border border-cyan-300/30 bg-white/5 px-3 py-3">
              Content Creation
            </div>
            <div className="shake-subtle-hover rounded-xl border border-yellow-300/30 bg-white/5 px-3 py-3">
              Drone
            </div>
            <div className="shake-subtle-hover rounded-xl border border-white/20 bg-white/5 px-3 py-3">
              Selfie360
            </div>
            <div className="shake-subtle-hover rounded-xl border border-white/20 bg-white/5 px-3 py-3">
              Social Coverage
            </div>
          </div>
        </article>

        <article className="bento-card md:col-span-3">
          <p className="text-xs uppercase tracking-[0.22em] text-white/65">Vivi l'esperienza Social</p>
          <div className="mt-4 rounded-[1.6rem] border border-cyan-300/45 bg-black/40 p-2 shadow-[0_0_24px_rgba(0,229,255,0.34)]">
            <div className="mx-auto aspect-[9/16] w-full max-w-[220px] rounded-[1.2rem] border border-white/10 bg-gradient-to-b from-black/70 to-zinc-900/80 p-3">
              <div className="flex h-full items-center justify-center rounded-xl border border-dashed border-white/20 text-center text-xs text-white/60">
                9:16 Vertical Wrapper
              </div>
            </div>
          </div>
        </article>

        <article id="contatti" className="bento-card md:col-span-12">
          <p className="text-xs uppercase tracking-[0.22em] text-white/65">Contatti</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a className="neon-button" href="tel:+393913302558">
              +39 391 330 2558
            </a>
            <a
              className="neon-button"
              href="https://instagram.com/pierluigiciulloo"
              target="_blank"
              rel="noopener noreferrer"
            >
              @pierluigiciulloo
            </a>
          </div>
        </article>
      </section>
    </main>
  );
}
