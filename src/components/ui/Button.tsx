/**
 * Button Component
 * 
 * Minimalistic buttons with purple accent
 */

import { ReactNode, ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";

type ButtonBaseProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  className?: string;
};

type ButtonAsButton = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    as?: "button";
  };

type ButtonAsAnchor = ButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps> & {
    as: "a";
  };

type ButtonProps = ButtonAsButton | ButtonAsAnchor;

export function Button({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  className = "",
  ...props
}: ButtonProps) {
  const sizeStyles = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  }[size];

  const variantStyles = {
    primary: "bg-cyber text-white font-semibold border border-cyber hover:bg-cyber-dark hover:border-cyber-dark transition-colors",
    secondary: "bg-white text-cyber font-semibold border-2 border-cyber hover:bg-cyber hover:text-white transition-colors",
    ghost: "bg-transparent text-cyber font-semibold border border-cyber hover:bg-cyber/10 transition-colors",
  }[variant];

  const baseStyles = [
    "inline-flex items-center justify-center gap-2",
    "transition-all duration-200",
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400",
    "disabled:opacity-50 disabled:cursor-not-allowed",
    "rounded-sm",
    sizeStyles,
    variantStyles,
    fullWidth ? "w-full" : "",
    className,
  ].join(" ");

  if (props.as === "a") {
    const { as, ...anchorProps } = props as ButtonAsAnchor;
    return (
      <a className={baseStyles} {...anchorProps}>
        {children}
      </a>
    );
  }

  const { as, ...buttonProps } = props as ButtonAsButton;
  return (
    <button className={baseStyles} {...buttonProps}>
      {children}
    </button>
  );
}
