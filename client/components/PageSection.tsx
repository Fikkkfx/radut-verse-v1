import React from "react";
import { cn } from "@/lib/utils";

interface PageSectionProps extends React.HTMLAttributes<HTMLElement> {}

export default function PageSection({
  className,
  children,
  ...rest
}: PageSectionProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-t border-white/10",
        className,
      )}
      {...rest}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(241,4,121,0.25),transparent)] blur-3xl" />
        <div className="absolute bottom-[-8rem] right-[-8rem] h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(closest-side,rgba(189,96,120,0.25),transparent)] blur-3xl" />
      </div>
      <div className="container flex min-h-[calc(100svh-4rem)] items-center">
        <div className="mx-auto w-full max-w-[1920px] aspect-[16/9] max-h-[calc(100svh-4rem)] p-6 sm:p-8 lg:p-12 flex items-center">
          {children}
        </div>
      </div>
    </section>
  );
}
