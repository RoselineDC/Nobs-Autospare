
import Image from "next/image";
import React from "react";

export default function AutomotiveHeroBackground({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-[#0B1F3A]">
      {/* Preserve the complete original image */}
      <div className="absolute inset-x-0 top-0 -z-20 h-80 md:h-full">
        <Image
          src="/hero/automotive-hero-bg.png"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-contain object-right"
        />
      </div>

      {/* Text readability overlays */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#071426]/70 via-[#0B1F3A]/25 to-transparent" />

      <div className="relative z-20 h-full">
        {children}
      </div>

    </section>
  );
}
