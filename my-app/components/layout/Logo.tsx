import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logo-nobs.jpg"

// Put the official logo in public/images/ and change this path.
const LOGO_SRC = logo;

export default function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} aria-label="Nobs Autospare home"
      className="relative flex h-full w-fit shrink-0 items-center bg-white pl-4 pr-10 [clip-path:polygon(0_0,100%_0,calc(100%-28px)_100%,0_100%)] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-burgundy">
      <Image src={LOGO_SRC} alt="" width={200} height={64} priority unoptimized
        className="h-12 w-auto max-w-40 object-contain sm:h-14 sm:max-w-48" />
    </Link>
  );
}