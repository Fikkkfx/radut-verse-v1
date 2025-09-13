import Reveal from "@/components/Reveal";

export default function About() {
  return (
    <section className="relative border-t border-white/10">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(241,4,121,0.25),transparent)] blur-3xl" />
        <div className="absolute bottom-[-8rem] right-[-8rem] h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(closest-side,rgba(189,96,120,0.25),transparent)] blur-3xl" />
      </div>
      <div className="container grid gap-10 py-20 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Reveal>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">About RadutVerse</h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-4 text-white/70">
              RadutVerse is an ecosystem focused on a simple and reliable Web3 experience.
              Minimalist design, intuitive navigation, and access to the latest crypto content make
              RadutVerse a comfortable place for beginners and web3 enthusiasts alike.
            </p>
          </Reveal>
        </div>
        <div className="lg:col-span-7 grid gap-6 sm:grid-cols-2">
          {[
            {
              title: "Professional Design",
              desc: "Clean interface with crisp typography and proper contrast.",
            },
            {
              title: "Web3-Friendly",
              desc: "Neon and dark aesthetics familiar to the crypto community.",
            },
            {
              title: "Fast Performance",
              desc: "Built with modern tech for speed and stability.",
            },
            {
              title: "Community Focus",
              desc: "Curated updates from trusted Web3 sources.",
            },
          ].map((c, i) => (
            <Reveal
              key={c.title}
              delay={i * 100}
              className="rounded-xl border border-white/10 bg-white/5 p-6 transition-transform duration-300 hover:-translate-y-1"
            >
              <h3 className="font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm text-white/70">{c.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
