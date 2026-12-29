
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { vehicles } from "./homeData";

export default function VehicleSelect() {
    return (
        <section
            aria-labelledby="vehicle-heading"
            className="bg-[#cbe0f5] px-6 py-16 md:py-24"
        >
            <SectionHeading
                id="vehicle-heading"
                title="Select Your Vehicle"
                text="Choose your vehicle to help us find the right parts."
            />

            <ul className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-3">
                {vehicles.map(({ name, href, partsHref, image, alt }) => (
                    <li key={name}>
                        <div className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:shadow-lg">

                            {/* Vehicle image */}
                            <div className="relative h-[280px] w-full bg-white">
                                {image ? (
                                    <Image
                                        src={image}
                                        alt={alt}
                                        fill
                                        sizes="(min-width: 768px) 33vw, 100vw"
                                        className="object-contain object-top"
                                    />
                                ) : (
                                    <span className="absolute inset-4 flex items-center justify-center rounded-xl border border-dashed border-silver text-sm text-steel">
                                        Photo to be added
                                    </span>
                                )}
                            </div>

                            {/* Card footer */}
                            <div className="relative z-10 -mt-14 rounded-t-2xl bg-navy p-5">

                                <h3 className="mb-4 text-xl font-bold text-white">
                                    {name}
                                </h3>

                                <div className="flex flex-col gap-3 sm:flex-row">
                                    <Link
                                        href={href}
                                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#8B263F] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#702033] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                                    >
                                        View Vehicles
                                        <ArrowRight
                                            aria-hidden
                                            className="size-5 shrink-0 text-accent transition-transform group-hover:translate-x-1"
                                        />                  </Link>

                                    <Link
                                        href={partsHref}
                                        className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/70 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                                    >
                                        View Parts
                                        <ArrowRight aria-hidden className="size-4" />
                                    </Link>
                                </div>
                            </div>

                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}
