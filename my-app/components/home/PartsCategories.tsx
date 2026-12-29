import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { parts } from "./homeData";

export default function PartsCategories() {
  return (
    <section aria-labelledby="parts-heading" className="bg-white px-6 py-16 md:py-24">
      <SectionHeading id="parts-heading" title="Find the Part You Need" text="Explore our parts categories and tell us what you're looking for. We'll help you source the right part." />
      <ul className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {parts.map(({ name, href, image, alt, Icon }) => (
          <li key={name}>
            <Link href={href} className="group relative isolate flex h-64 items-end overflow-hidden rounded-2xl bg-linear-to-br from-steel to-navy p-5 text-white shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy motion-reduce:transition-none lg:h-72">
              {image && (
                <Image src={image} alt={alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="-z-20 object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
              )}
              <span aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-navy via-navy/60 to-navy/10" />
              <div className="flex w-full items-center gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent">
                  <Icon aria-hidden className="size-6" />
                </span>
                <h3 className="flex-1 text-lg font-bold leading-snug xl:text-xl">{name}</h3>
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#8B263F] text-white transition-transform group-hover:translate-x-1 motion-reduce:transition-none">
                  <ArrowRight
                    aria-hidden
                    className="size-5"
                  />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}