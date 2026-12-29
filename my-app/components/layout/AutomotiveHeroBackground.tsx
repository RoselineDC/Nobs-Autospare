import React from "react";

export default function AutomotiveHeroBackground({ children }: { children?: React.ReactNode }) {
  return (
    <section className="relative isolate min-h-[650px] overflow-hidden bg-[#0B1F3A]">
      <div
        className="absolute right-0 -top-[35%] -z-20 h-[125%] aspect-[4/5] max-w-full bg-cover bg-center" style={{
          backgroundImage: "url('/automotive-hero-bg.jpg')",
          maskImage: "linear-gradient(to right, transparent, black 35%)",
        }}
      />
      <div className="absolute inset-0 -z-10 bg-[#0B1F3A]/30" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#071426]/80 via-[#0B1F3A]/30 to-transparent" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#071426]/60 via-transparent to-transparent" />
      {children}
    </section>
  );
}