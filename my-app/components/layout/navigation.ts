import { CircleQuestionMark, FileText, MapPin } from "lucide-react";

export const navLinks = [
  { label: "Vehicle", href: "/vehicles" },
  { label: "Find a Part", href: "/find-a-part" },
  { label: "Vehicle Categories", href: "/categories" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const utilityLinks = [
  { label: "Support", href: "/support", Icon: CircleQuestionMark },
  { label: "Location", href: "/location", Icon: MapPin },
  { label: "My Quote", href: "/my-quote", Icon: FileText },
];