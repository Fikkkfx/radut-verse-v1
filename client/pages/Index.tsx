import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";
import PageSection from "@/components/PageSection";
import { Link } from "react-router-dom";

export default function Index() {
  const logoUrl =
    "https://cdn.builder.io/api/v1/image/assets%2Fc692190cfd69486380fecff59911b51b%2F52cfa9fa715049a49469c1473e1a313e";

  return (
    <PageSection className="text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-no-repeat bg-contain bg-right-bottom opacity-90 -z-10"
        style={{
          backgroundImage:
            "url('https://cdn.builder.io/api/v1/image/assets%2Fc692190cfd69486380fecff59911b51b%2F511edf77620547c8a68be21441335e7d?format=webp&width=800')",
        }}
      />
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8 w-full">
        <div className="lg:col-span-7 space-y-6">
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
              Step into a Web3 world that is elegant and professional.
              RadutVerse delivers a modern, fast, and easy-to-understand crypto
              experience for everyone.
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
        </div>
      </div>
    </PageSection>
  );
}
