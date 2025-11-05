"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-white shadow-mui-2 animate-fade-in">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 transition-transform duration-300 hover:scale-105">
          <div className="relative h-10 w-10 overflow-hidden rounded-full bg-gradient-blue p-2 shadow-mui-1">
            <Image
              src="/globe.svg" // Placeholder, replace with GeoTapp logo
              alt="GeoTapp Logo"
              width={24}
              height={24}
              className="h-full w-full object-contain"
            />
          </div>
          <span className="text-2xl font-bold text-geotapp-dark-blue font-poppins">
            Geo<span className="text-geotapp-vibrant-green">Tapp</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden space-x-6 md:flex">
          {[
            { href: "#features", label: "Funzionalità" },
            { href: "#how-it-works", label: "Come Funziona" },
            { href: "#pricing", label: "Pricing" },
            { href: "#faq", label: "FAQ" },
            { href: "#contact", label: "Contatti" }
          ].map((link) => (
            <Link 
              key={link.href} 
              href={link.href} 
              className="relative font-medium text-geotapp-gray-700 transition-colors duration-300 hover:text-geotapp-vibrant-green after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 after:bg-geotapp-vibrant-green after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Auth Buttons */}
        <div className="hidden space-x-4 md:flex">
          <Link
            href="#" // Placeholder for login link
            className="rounded-full border-2 border-geotapp-dark-blue px-5 py-2 text-sm font-medium text-geotapp-dark-blue transition-all duration-300 hover:bg-geotapp-dark-blue hover:text-white hover:shadow-mui-1"
          >
            Accedi
          </Link>
          <Link
            href="#" // Placeholder for signup link
            className="rounded-full bg-geotapp-vibrant-green px-5 py-2 text-sm font-medium text-white shadow-mui-1 transition-all duration-300 hover:bg-geotapp-green-600 hover:shadow-mui-2 hover:translate-y-[-2px]"
          >
            Inizia Prova Gratuita
          </Link>
        </div>

        {/* Mobile Menu Button (Hamburger) */}
        <div className="md:hidden">
          <button 
            className="text-geotapp-dark-blue focus:outline-none transition-transform duration-300 hover:scale-110"
            onClick={toggleMobileMenu}
            aria-label={mobileMenuOpen ? "Chiudi menu" : "Apri menu"}
            aria-expanded={mobileMenuOpen}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                ></path>
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden animate-slide-up">
          <div className="flex flex-col space-y-4 px-4 py-6 bg-white border-t border-geotapp-gray-200">
            {[
              { href: "#features", label: "Funzionalità" },
              { href: "#how-it-works", label: "Come Funziona" },
              { href: "#pricing", label: "Pricing" },
              { href: "#faq", label: "FAQ" },
              { href: "#contact", label: "Contatti" }
            ].map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                className="py-2 text-geotapp-gray-700 font-medium hover:text-geotapp-vibrant-green"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col space-y-3 pt-4 border-t border-geotapp-gray-200">
              <Link
                href="#" // Placeholder for login link
                className="rounded-full border-2 border-geotapp-dark-blue px-5 py-2 text-center text-sm font-medium text-geotapp-dark-blue"
                onClick={() => setMobileMenuOpen(false)}
              >
                Accedi
              </Link>
              <Link
                href="#" // Placeholder for signup link
                className="rounded-full bg-geotapp-vibrant-green px-5 py-2 text-center text-sm font-medium text-white shadow-mui-1"
                onClick={() => setMobileMenuOpen(false)}
              >
                Inizia Prova Gratuita
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}