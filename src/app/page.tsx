/**
 * Home Page
 * 
 * Main landing page for Les Torgovets' portfolio.
 * One-page structure with all sections assembled.
 * 
 * Design: "Engineered Punk" - Professional with rebellious edge
 */

import {
  Navigation,
  Hero,
  About,
  Experience,
  Skills,
  Projects,
  Education,
  Contact,
  Footer,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      {/* Fixed Navigation */}
      <Navigation />

      {/* Main Content */}
      <main>
        {/* Hero - Full screen landing */}
        <Hero />

        {/* About - Introduction and mindset */}
        <About />

        {/* Experience - Work history and applied engineering */}
        <Experience />

        {/* Skills - Technical capabilities as modules */}
        <Skills />

        {/* Projects - Mission logs (most important section) */}
        <Projects />

        {/* Education - System history timeline */}
        <Education />

        {/* Contact - Establish connection */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
