import React from "react";
import Image from "next/image";
import logo from "@/public/images/logo.png";
import Link from "next/link";
import MobileHeader from "./MobileHeader";

export default function Header() {
  return (
    <>
      <header className="header">
        <Image width={60} height={60} alt="toto" src={logo} />
        <nav>
          <Link href="/">Accueil</Link>
          <Link href="/about">A propos</Link>
          <Link className="btnCallToAction" href="/#cardSection">
            Trouver un restaurant
          </Link>
          <Link href="/hebergement">Les Hébergements</Link>
          <Link href="/cote-loisirs">Côté Loisirs</Link>
        </nav>
      </header>
      <MobileHeader />
    </>
  );
}
