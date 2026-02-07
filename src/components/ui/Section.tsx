/**
 * Section Component
 * 
 * Main structural wrapper for content sections.
 * Provides consistent spacing, optional IDs for navigation,
 * and subtle industrial background effects.
 */

import { ReactNode } from "react";

interface SectionProps {
  /** Unique identifier for anchor navigation */
  id?: string;
  /** Section content */
  children: ReactNode;
  /** Additional CSS classes */
  className?: string;
  /** Whether to show grid background pattern */
  showGrid?: boolean;
  /** Whether this is a full-height hero section */
  isHero?: boolean;
}

export function Section({
  id,
  children,
  className = "",
  isHero = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`
        relative
        w-full
        ${isHero ? "min-h-screen flex items-center pt-20 md:pt-24" : "py-20 md:py-28"}
        ${className}
      `}
    >
      {/* Container for content centering */}
      <div className="container mx-auto px-6 max-w-4xl w-full">
        {children}
      </div>
    </section>
  );
}

/**
 * Section Header Component
 * 
 * Refined punk styling with elegant details
 */
interface SectionHeaderProps {
  /** Section title */
  title: string;
  /** Optional subtitle or description */
  subtitle?: string;
  /** Section number for visual hierarchy (e.g., "01") */
  sectionNumber?: string;
}

export function SectionHeader({
  title,
  subtitle,
  sectionNumber,
}: SectionHeaderProps) {
  return (
    <header className="mb-12 md:mb-16 pb-8 border-b border-border-color">
      {/* Section number */}
      {sectionNumber && (
        <p className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-4">
          {sectionNumber}
        </p>
      )}
      
      {/* Title */}
      <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
        {title}
      </h2>
      
      {/* Subtitle */}
      {subtitle && (
        <p className="text-lg text-text-secondary max-w-2xl">
          {subtitle}
        </p>
      )}
    </header>
  );
}
