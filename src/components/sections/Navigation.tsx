/**
 * Navigation Component
 * 
 * Minimalistic navigation bar
 */

"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`
        fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${isScrolled 
          ? "bg-white/95 backdrop-blur-md border-b border-border-color" 
          : "bg-transparent"
        }
      `}
    >
      <nav className="container mx-auto max-w-6xl px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a 
            href="#" 
            className="font-bold text-lg text-text-primary hover:text-cyber transition-colors"
          >
            Tim Štimac
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-text-secondary hover:text-cyber transition-all duration-200 text-sm"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-text-primary hover:text-cyber transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`w-full h-0.5 bg-current transition-all duration-200 ${
                isMobileMenuOpen 
                  ? "rotate-45 translate-y-2" 
                  : ""
              }`} />
              <span className={`w-full h-0.5 bg-current transition-all duration-200 ${
                isMobileMenuOpen ? "opacity-0" : ""
              }`} />
              <span className={`w-full h-0.5 bg-current transition-all duration-200 ${
                isMobileMenuOpen 
                  ? "-rotate-45 -translate-y-2" 
                  : ""
              }`} />
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`
          md:hidden overflow-hidden transition-all duration-300
          ${isMobileMenuOpen ? "max-h-80 pb-4" : "max-h-0"}
        `}>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block text-text-secondary hover:text-cyber transition-all py-2 px-4"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
