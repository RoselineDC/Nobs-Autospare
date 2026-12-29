"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import logo from "@/public/nobs-logo.png"

const links = [
  { label: "Home", href: "/" },
  { label: "Vehicle", href: "/vehicles", arrow: true },
  { label: "Find a Part", href: "/find-a-part" },
  { label: "Vehicle Categories", href: "/categories", arrow: true },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const icons = [
  { label: "Search", href: "/search", Icon: Search },
  { label: "Account", href: "/account", Icon: User },
  { label: "Cart", href: "/cart", Icon: ShoppingBag },
];

// --u is one pixel of the 1672px-wide design, so everything scales with the screen.
export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 bg-[#0b1f3a]/90 backdrop-blur-xl backdrop-saturate-150 border-b border-white/10 text-white [--u:0.5px] lg:[--u:min(calc(100vw/1672),1px)]">
      <div className="relative h-[calc(var(--u)*152)]">
        <Link href="/" aria-label="Nobs Auto Spares home"
          className="absolute left-0 top-[calc(var(--u)*9)] block h-[calc(var(--u)*142)] w-[calc(var(--u)*476)]">
          <svg aria-hidden viewBox="0 0 476 142" className="absolute inset-0 size-full">
            <path fill="#fff" d="M0 0H453C469 0 480 13 474 27L440 122C435 136 427 142 413 142H0Z" />
          </svg>
          <Image src = {logo}  alt="" width={422} height={114} priority unoptimized
            className="absolute left-0 top-[calc(var(--u)*17)] h-[calc(var(--u)*114)] w-[calc(var(--u)*422)]" />
        </Link>

        <nav aria-label="Main" className="absolute left-[calc(var(--u)*504)] top-0 hidden h-full lg:block">
          <ul className="flex h-full gap-[calc(var(--u)*15)]">
            {links.map(({ label, href, arrow }) => (
              <li key={href}>
                <Link href={href} aria-current={isActive(href) ? "page" : undefined}
                  className={`relative flex h-full items-center gap-[calc(var(--u)*12)] whitespace-nowrap px-[calc(var(--u)*9)] pt-[calc(var(--u)*10)] text-[length:calc(var(--u)*20.5)] ${isActive(href) ? "font-semibold" : "font-medium"}`}>
                  {label}
                  {arrow && <ChevronDown aria-hidden className="size-[calc(var(--u)*28)]" />}
                  {isActive(href) && (
                    <span className="absolute inset-x-0 bottom-[calc(var(--u)*35)] h-[calc(var(--u)*7)] bg-[#a8314c]" />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <span aria-hidden className="absolute left-[calc(var(--u)*1427)] top-[calc(var(--u)*53)] hidden h-[calc(var(--u)*58)] w-px bg-white/30 lg:block" />

        <ul className="absolute right-[calc(var(--u)*21)] top-[calc(var(--u)*54)] hidden gap-[calc(var(--u)*15)] lg:flex">
          {icons.map(({ label, href, Icon }) => (
            <li key={href}>
              <Link href={href} aria-label={label} title={label}
                className="flex size-[calc(var(--u)*56)] items-center justify-center">
                <Icon aria-hidden className="size-[calc(var(--u)*42)]" />
              </Link>
            </li>
          ))}
        </ul>

        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="absolute right-3 top-4 flex size-11 items-center justify-center lg:hidden">
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>

      <div className="h-[max(3px,calc(var(--u)*7))] bg-linear-to-r from-[#641c32] via-[#a0475c] to-[#641c32]" />

      {open && (
        <ul className="max-h-[calc(100dvh-5rem)] overflow-y-auto px-4 py-2 lg:hidden">
          {[...links, ...icons].map(({ label, href }) => (
            <li key={href}>
              <Link href={href} onClick={() => setOpen(false)} className="flex min-h-12 items-center">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}