"use client";

import Image from "next/image";
import React, { useState } from "react";
import logo from "@/public/images/logo.png";
import Link from "next/link";

export default function MobileHeader() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <div
        onClick={() => {
          setIsOpen(!isOpen);
        }}
        className="hamburgerBtn"
      >
        <div className="bar"></div>
        <div className="bar"></div>
        <div className="bar"></div>
      </div>
      <header className={`mobileHeader ${isOpen ? "isOpen" : null}`}>
        <Image width={60} height={60} alt="toto" src={logo} />
        <nav>
          <Link
            onClick={() => {
              setIsOpen(!isOpen);
            }}
            className="btnCallToAction"
            href="/#cardSection"
          >
            Trouver un restaurant
          </Link>
          <Link
            onClick={() => {
              setIsOpen(!isOpen);
            }}
            href="/"
          >
            Accueil
          </Link>
          <Link
            onClick={() => {
              setIsOpen(!isOpen);
            }}
            href="/about"
          >
            A propos
          </Link>
          <Link
            onClick={() => {
              setIsOpen(!isOpen);
            }}
            href="/hebergement"
          >
            Les Hébergements
          </Link>
          <Link
            onClick={() => {
              setIsOpen(!isOpen);
            }}
            href="/adresses-gourmandes"
          >
            Adresses gourmandes
          </Link>
          {/* <Link href="/contact">Contact</Link> */}
        </nav>
        <div className="closeBtnWrapper">
          <div
            className="closeBtn"
            onClick={() => {
              setIsOpen(!isOpen);
            }}
          >
            <div className="bar"></div>
            <div className="bar"></div>
          </div>
        </div>
      </header>
    </>
  );
}
