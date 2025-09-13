import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui/button";

export default function News() {
  const articles = [
    {
      title: "RadutVerse v1 Launch",
      date: "2025-09-01",
      excerpt:
        "The first release featuring a minimalist design, high performance, and smooth navigation.",
    },
    {
      title: "Wallet Integration is Coming",
      date: "2025-10-10",
      excerpt:
        "We are preparing non-custodial wallet connections for secure authentication.",
    },
    {
      title: "Community Program",
      date: "2025-11-05",
      excerpt:
        "A series of online events for education and collaboration within the RadutVerse Web3 ecosystem.",
    },
  ];

  return (
    <section className="relative border-t border-white/10">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(241,4,121,0.25),transparent)] blur-3xl" />
        <div className="absolute bottom-[-8rem] right-[-8rem] h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(closest-side,rgba(189,96,120,0.25),transparent)] blur-3xl" />
      </div>
      <div className="container py-20">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <Reveal>
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Latest News</h1>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-2 text-white/70">Quick updates on RadutVerse and Web3</p>
            </Reveal>
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {articles.map((a, i) => (
            <Reveal
              key={a.title}
              delay={i * 120}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-transform duration-300 hover:-translate-y-1"
            >
              <time className="text-xs text-white/60">
                {new Date(a.date).toLocaleDateString()}
              </time>
              <h3 className="mt-2 text-lg font-semibold">{a.title}</h3>
              <p className="mt-2 text-sm text-white/70">{a.excerpt}</p>
              <div className="mt-4">
                <Button variant="link" className="p-0 text-primary">
                  Read More
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
