import Image from "next/image";
import Link from "next/link";
import { business } from "@/lib/d-d-seamless-gutters";
import logo from "@/public/logo.webp";

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} data-logo>
      <Image src={logo} alt={business.name} sizes="10rem" loading="eager" />
    </Link>
  );
}
