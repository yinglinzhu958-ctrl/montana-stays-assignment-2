import { forwardRef } from "react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import "./Button.css";

export type ButtonVariant = "primary" | "secondary" | "outline" | "tertiary";
export type ButtonSize = "l" | "m" | "s";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: Type */
  variant?: ButtonVariant;
  /** Figma: Size */
  size?: ButtonSize;
  /** Figma: Has icon */
  hasIcon?: boolean;
  /** Render a reservation action as a native link. */
  reservationLink?: ReservationLink;
  linkAppearance?: "reserve" | "backToStays" | "back";
  presentation?: "standard" | "save" | "caption" | "photoCaption";
  children?: ReactNode;
}

export interface ReservationLink extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "m", hasIcon = false, className, children, type = "button", reservationLink, linkAppearance = "reserve", presentation = "standard", ...rest },
  ref,
) {
  if (reservationLink) {
    const { className: anchorClass, ...anchorProps } = reservationLink;
    const linkClass = { backToStays: "ds-button--back-to-stays", reserve: "ds-button--reserve", back: "ds-button--back" }[linkAppearance];
    return (
      <a {...anchorProps} className={[linkClass, className, anchorClass].filter(Boolean).join(" ")} data-testid="ds-button">
        <span>{children}</span>
      </a>
    );
  }
  if (presentation === "caption" || presentation === "photoCaption") {
    return <span className={`ds-button--${presentation}`} data-testid="ds-button">{children}</span>;
  }
  if (presentation === "save") {
    return <button ref={ref} type={type} className="ds-button--save" data-testid="ds-button" {...rest}>{children}</button>;
  }
  const classes = [
    "ds-button",
    `ds-button--${variant}`,
    `ds-button--${size}`,
    hasIcon && "ds-button--hasicon",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    // type 기본값이 submit 이면 form 안의 모든 버튼이 제출 버튼이 된다.
    <button ref={ref} type={type} className={classes} data-testid="ds-button" {...rest}>
      {children}
    </button>
  );
});
