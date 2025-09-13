import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";
import { Link } from "react-router-dom";

export default function Index() {
  const logoUrl =
    "https://cdn.builder.io/api/v1/image/assets%2F2711b768900f460f84e959042bd91f7e%2F3293657936e64761b5d866e8d5d775b7?format=webp&width=800";

  return (
    <section className="relative overflow-hidden text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[48rem] w-[48rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(241,4,121,0.35),transparent)] blur-3xl" />
        <div className="absolute bottom-[-10rem] right-[-10rem] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(closest-side,rgba(189,96,120,0.35),transparent)] blur-3xl" />
      </div>
      <div className="container grid gap-10 pb-24 pt-24 md:pt-28 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7 space-y-6">
          <Reveal className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-primary" /> Live on-chain vibes
          </Reveal>
          <Reveal delay={100}>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              RadutVerse
              <span className="block bg-gradient-to-r from-[#f10479] via-[#d06786] to-white bg-clip-text text-transparent">
                Minimalist Web3 Experience
              </span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="max-w-xl text-white/70 text-base sm:text-lg">
              Step into a Web3 world that is elegant and professional. RadutVerse delivers a modern, fast, and easy-to-understand crypto experience for everyone.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="flex flex-wrap gap-3">
              <Link to="/about">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_theme(colors.primary.DEFAULT)] transition-transform hover:scale-[1.03] active:scale-95">
                  Start Exploring
                </Button>
              </Link>
              <Link to="/news">
                <Button
                  variant="secondary"
                  className="bg-white/10 text-white hover:bg-white/20 transition-transform hover:scale-[1.03] active:scale-95"
                >
                  View News
                </Button>
              </Link>
            </div>
          </Reveal>
          <Reveal delay={400}>
            <div className="flex items-center gap-3 pt-4">
              <img src={logoUrl} alt="RadutVerse" className="h-10 w-10 rounded" />
              <span className="text-sm text-white/60">Theme follows the official RadutVerse logo</span>
            </div>
          </Reveal>
        </div>
        <div className="lg:col-span-5">
          <Reveal delay={150}>
            <div className="relative mx-auto mt-6 aspect-square w-72 max-w-full rounded-2xl border border-white/10 bg-gradient-to-br from-black to-[#1a0b15] p-4 shadow-2xl sm:w-80 lg:mt-0 transition-transform duration-500 hover:-translate-y-1">
              <img src={logoUrl} alt="RadutVerse logo" className="h-full w-full rounded-xl object-cover" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
