
import { Car, Cog, Disc3, Fan, Wrench, Zap } from "lucide-react";

// Vehicle data
export type Vehicle = {
  name: string;
  href: string;
  partsHref: string;
  alt: string;
  image?: string;
};

export type Category = {
  name: string;
  href: string;
  alt: string;
  Icon: typeof Car;
};
export type Part = {
  name: string;
  href: string;
  alt: string;
  image: string;
  Icon: typeof Car;
};

export const vehicles: Vehicle[] = [
  {
    name: "Passenger Cars",
    href: "/vehicles",
    partsHref: "/categories/passenger-car-parts",
    alt: "Passenger car",
    image: "/vehicles/Passenger.png",
  },
  {
    name: "Pickups",
    href: "/vehicles",
    partsHref: "/categories/pickup-parts",
    alt: "Pickup truck",
    image: "/vehicles/Pickups.png",
  },
  {
    name: "SUVs",
    href: "/vehicles",
    partsHref: "/categories/suv-parts",
    alt: "Sport utility vehicle",
    image: "/vehicles/SUVs.png",
  },
];

export const parts: Part[] = [
  {
    name: "Engine Parts",
    href: "/parts/engine",
    alt: "Automotive engine components",
    image: "/parts/engine.png",
    Icon: Cog,
  },
  {
    name: "Braking System",
    href: "/parts/braking",
    alt: "Brake discs and calipers",
    image: "/parts/braking.png",
    Icon: Disc3,
  },
  {
    name: "Suspension & Steering",
    href: "/parts/suspension-steering",
    alt: "Vehicle suspension and steering components",
    image: "/parts/suspension.png",
    Icon: Wrench,
  },
  {
    name: "Electrical Parts",
    href: "/parts/electrical",
    alt: "Automotive electrical components",
    image: "/parts/electrical.png",
    Icon: Zap,
  },
  {
    name: "Cooling System",
    href: "/parts/cooling",
    alt: "Radiators and cooling fans",
    image: "/parts/cooling.png",
    Icon: Fan,
  },
  {
    name: "Body Parts",
    href: "/parts/body",
    alt: "Automotive body panels",
    image: "/parts/body.png",
    Icon: Car,
  },
];