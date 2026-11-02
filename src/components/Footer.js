export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-night text-paper">
      <img src="/art/strip-night.svg" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-80" />
      <div className="absolute inset-0 bg-gradient-to-b from-night via-night/40 to-night/80" />
      <div className="relative mx-auto max-w-5xl px-6 pb-12 pt-28 text-center">
        <p className="font-serif text-3xl font-bold sm:text-4xl">Let&apos;s build something that thinks, remembers and ships.</p>
        <a href="mailto:152802887+CrypticCortex@users.noreply.github.com" className="btn mt-6">152802887+CrypticCortex@users.noreply.github.com</a>
        <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-base text-paper/85">
          <a className="hover:text-gold" href="https://github.com/CrypticCortex" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="hover:text-gold" href="https://linkedin.com/in/crypticcortex" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
        <p className="mt-8 text-sm text-paper/70">Kalyan, Bangalore, 2026. The landscapes are painted by <i>Anant Yatra</i> (<span lang="hi">अनन्त यात्रा</span>), my procedural painting engine.</p>
      </div>
    </footer>
  );
}
