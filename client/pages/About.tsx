import Reveal from "@/components/Reveal";
import PageSection from "@/components/PageSection";

export default function About() {
  return (
    <PageSection>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 w-full">
        <div className="lg:col-span-5">
          <Reveal>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              About RadutVerse
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-4 text-white/70">
              RadutVerse is an ecosystem focused on a simple and reliable Web3
              experience. Minimalist design, intuitive navigation, and access to
              the latest crypto content make RadutVerse a comfortable place for
              beginners and web3 enthusiasts alike.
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
    </PageSection>
  );
}
