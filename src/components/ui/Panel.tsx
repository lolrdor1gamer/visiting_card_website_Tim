/**
 * Panel Component
 * 
 * CHAOS ENGINEERED - Punk styled container
 * Industrial control panel with glitch accents
 */

import { ReactNode } from "react";

interface PanelProps {
  /** Panel content */
  children: ReactNode;
  /** Additional CSS classes */
  className?: string;
  /** Panel variant for different visual styles */
  variant?: "default" | "elevated" | "bordered";
  /** Whether to show the top accent line */
  showAccent?: boolean;
  /** Custom accent color class */
  accentColor?: "cyber" | "punk" | "acid";
  /** Whether to show corner cut effect */
  cornerCut?: boolean;
}

export function Panel({
  children,
  className = "",
  variant = "default",
  showAccent = true,
  accentColor = "cyber",
  cornerCut = false,
}: PanelProps) {
  // Variant styles
  const variantStyles = {
    default: "bg-base-800 border-base-700",
    elevated: "bg-base-700 border-base-600",
    bordered: "bg-transparent border-base-600 border-2",
  }[variant];

  return (
    <div
      className={`
        relative
        border
        p-5 md:p-6
        transition-all duration-200
        group
        hover:border-${accentColor}/30
        ${variantStyles}
        ${cornerCut ? "corner-cut" : ""}
        ${className}
      `}
    >
      {/* Multi-color top accent line - punk style */}
      {showAccent && (
        <div className="absolute top-0 left-0 right-0 h-[2px]" aria-hidden="true">
          {accentColor === "cyber" && (
            <>
              <div className="absolute left-0 w-1/2 h-full bg-cyber" />
              <div className="absolute right-0 w-1/2 h-full bg-punk/50" />
            </>
          )}
          {accentColor === "punk" && (
            <>
              <div className="absolute left-0 w-1/2 h-full bg-punk" />
              <div className="absolute right-0 w-1/2 h-full bg-acid/50" />
            </>
          )}
          {accentColor === "acid" && (
            <>
              <div className="absolute left-0 w-1/2 h-full bg-acid" />
              <div className="absolute right-0 w-1/2 h-full bg-cyber/50" />
            </>
          )}
        </div>
      )}
      
      {/* Corner glitch element */}
      <div 
        className="absolute top-0 right-0 w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity"
        style={{ clipPath: "polygon(100% 0, 0 0, 100% 100%)" }}
        aria-hidden="true"
      >
        <div className={`w-full h-full bg-${accentColor}/10`} />
      </div>
      
      {children}
      
      {/* Bottom chaos line */}
      <div 
        className="absolute bottom-0 left-0 w-1/4 h-px bg-gradient-to-r from-transparent to-transparent opacity-0 group-hover:opacity-50 transition-opacity"
        style={{ background: `linear-gradient(to right, transparent, var(--color-${accentColor}), transparent)` }}
        aria-hidden="true"
      />
    </div>
  );
}

/**
 * Panel Header Component
 * 
 * CHAOS ENGINEERED - Punk styled panel header
 */
interface PanelHeaderProps {
  /** Label text (appears above title) */
  label?: string;
  /** Panel title */
  title: string;
  /** Additional CSS classes */
  className?: string;
}

export function PanelHeader({ label, title, className = "" }: PanelHeaderProps) {
  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <span className="font-mono text-[10px] text-punk tracking-widest block mb-1">
          [{label}]
        </span>
      )}
      <h3 className="font-mono text-base text-text-primary font-semibold">
        {title}
      </h3>
      {/* Mini divider */}
      <div className="mt-2 h-px w-1/4 bg-gradient-to-r from-cyber to-transparent" aria-hidden="true" />
    </div>
  );
}
