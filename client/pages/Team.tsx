import Reveal from "@/components/Reveal";

export default function Team() {
  return (
    <section className="relative border-t border-white/10">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(241,4,121,0.25),transparent)] blur-3xl" />
        <div className="absolute bottom-[-8rem] right-[-8rem] h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(closest-side,rgba(189,96,120,0.25),transparent)] blur-3xl" />
      </div>
      <div className="container py-20">
        <div className="mb-10">
          <Reveal>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Core Team</h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-2 text-white/70">The people behind RadutVerse</p>
          </Reveal>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { name: "Radut", role: "Founder & Visionary" },
            { name: "Nova", role: "Lead Engineer" },
            { name: "Astra", role: "Product Designer" },
          ].map((m, i) => (
            <Reveal
              key={m.name}
              delay={i * 120}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/10 to-transparent p-6 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#f10479] to-[#bd6078] text-xl font-bold">
                {m.name.charAt(0)}
              </div>
              <h3 className="text-lg font-semibold">{m.name}</h3>
              <p className="text-sm text-white/70">{m.role}</p>
              <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-[radial-gradient(closest-side,rgba(241,4,121,0.25),transparent)] blur-2xl transition-transform group-hover:translate-x-6 group-hover:-translate-y-3" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
