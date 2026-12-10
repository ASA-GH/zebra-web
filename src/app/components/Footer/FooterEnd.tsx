import {
  footer,
} from "./styles";
import { Container } from "@/app/components/ui/Container";
import { Soh } from "@/app/components/Footer/Soh";
import Link from "next/link";

const LINKS = [
  { href: "/terms", text: "Terms" },
  { href: "/about-us/how-we-work/governance-policies-and-corporate-information/policies/customer-privacy-statement",
    text: "Privacy" },
];


export function FooterEnd() {
  return (
    <nav aria-labelledby="block-footerend-menu" id="block-footerend">
      <h2 className="visually-hidden" id="block-footerend-menu">Footer End</h2>
      <ul>
        {LINKS.map(({ href, text }) => (
          <li key={href}>
            <Link href={href}>{text}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
