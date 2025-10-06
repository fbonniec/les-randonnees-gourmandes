import React from "react";
import Image from "next/image";
import logo from "@/public/images/logo.png";
import iconFacebook from "@/public/images/iconFacebook.png";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footerWrappers">
        <h2>Randonnées Gourmandes</h2>
        <Image src={logo} width={120} height={120} alt="" />
        <nav>
          <Link href="/">Accueil</Link>
          <Link href="/about">A propos</Link>
          <Link href="/#cardSection">Trouver un restaurant</Link>
          <Link href="/adresses-gourmandes">Les adresses gourmandes</Link>
          <Link href="/vins-du-terroir">
            A la découverte des vins du terroir
          </Link>
        </nav>
      </div>
      <div className="mentionsLegals">
        <p>© 2025 Les randonnées gourmandes. Tous droits reservés.</p>
        <div className="socials">
          <Image src={iconFacebook} width={35} height={35} alt="" />
        </div>
      </div>
    </footer>
  );
}
