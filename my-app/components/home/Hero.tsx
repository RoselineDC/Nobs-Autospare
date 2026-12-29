import Link from "next/link";
import AutomotiveHeroBackground from "@/components/layout/AutomotiveHeroBackground";

const button =
    "inline-flex min-h-12 items-center justify-center rounded-sm border px-7 font-semibold transition-colors duration-200 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export default function Hero() {
    return (
        <AutomotiveHeroBackground>
            <div className="flex min-h-[650px] flex-col justify-end px-6 pb-12 pt-72 text-white md:min-h-[calc(100svh-81px)] md:justify-center md:px-8 md:py-16 lg:min-h-[calc(100svh-min(9.51vw,159px)-1px)] xl:px-16">
                <h1 className="text-[length:clamp(1.5rem,7vw,2.75rem)] font-extrabold uppercase leading-[1.1] tracking-tight md:text-3xl lg:text-[2.5rem] xl:text-[3.5rem] 2xl:text-[4rem]">
                    <span className="block">The part you need.</span>{" "}
                    <span className="block text-[#c2415f]">The source we find.</span>
                </h1>

                <p className="mt-6 max-w-md text-base leading-7 text-silver md:max-w-sm lg:max-w-md lg:text-lg lg:leading-8">
                    From everyday replacements to rare and discontinued automotive parts,
                    we help you find the parts you need.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <Link href="/find-a-part" className={`${button} border-burgundy bg-burgundy hover:border-[#82253f] hover:bg-[#82253f]`}>
                        Find a Part
                    </Link>
                    <Link href="/contact" className={`${button} border-white hover:bg-white/10`}>
                        Request a Quote
                    </Link>
                </div>

                <p className="mt-6 text-sm tracking-wide text-silver/90">
                    “If the part exists, we’ll find it.”
                </p>
            </div>
        </AutomotiveHeroBackground>
    );
}