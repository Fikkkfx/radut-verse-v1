import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden border-t border-white/10">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(241,4,121,0.25),transparent)] blur-3xl" />
        <div className="absolute bottom-[-8rem] right-[-8rem] h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(closest-side,rgba(189,96,120,0.25),transparent)] blur-3xl" />
      </div>
      <div className="container">
        <div className="text-center text-white">
          <Reveal>
            <h1 className="text-6xl font-extrabold tracking-tight sm:text-7xl">
              404
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-4 text-lg text-white/70">
              Halaman tidak ditemukan atau sudah dipindahkan.
            </p>
          </Reveal>
          <Reveal delay={220}>
            <div className="mt-8 flex items-center justify-center gap-3">
              <a href="/">
                <Button className="transition-transform hover:scale-[1.03] active:scale-95">
                  Kembali ke Beranda
                </Button>
              </a>
              <button
                onClick={() => window.history.back()}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md bg-white/10 px-4 py-2 text-sm font-medium text-white transition-colors transition-transform hover:scale-[1.03] hover:bg-white/20 active:scale-95"
              >
                Kembali
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
