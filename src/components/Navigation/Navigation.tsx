import { Fragment, useId } from "react";
import logo from "../../../my-assets/images/airbnb-logo.png";
import "./Navigation.css";

export interface NavigationProps {
  variant?: "main" | "expandedStays";
  homeHref?: string;
  showCompactSearch?: boolean;
}

function ProfileGraphic() {
  const maskId = useId();
  return (
    <svg aria-hidden="true" width="82" height="39" viewBox="0 0 82 39" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="0.5" y="0.5" width="81" height="38" rx="19" fill="var(--color-bg)" stroke="var(--color-border-subtle)"/>
    <line x1="12.5" y1="14.75" x2="26.5" y2="14.75" strokeWidth="1.5" stroke="currentColor"/>
    <line x1="12.5" y1="18.75" x2="26.5" y2="18.75" strokeWidth="1.5" stroke="currentColor"/>
    <line x1="12.5" y1="22.75" x2="26.5" y2="22.75" strokeWidth="1.5" stroke="currentColor"/>
    <circle cx="59.5" cy="19.5" r="15" fill="var(--color-text-muted)"/>
    <circle cx="70.5" cy="6.5" r="5.5" fill="var(--color-primary)" stroke="var(--color-bg)"/>
    <mask id={maskId} style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="47" y="7" width="25" height="25">
    <circle cx="59.5" cy="19.5" r="12.1875" fill="#737373"/>
    </mask>
    <g mask={`url(#${maskId})`}>
    <circle cx="59.5" cy="17.625" r="6.5625" fill="var(--color-bg)"/>
    <circle cx="59.5" cy="33.5625" r="11.25" fill="var(--color-bg)"/>
    </g>
    </svg>
  );
}

function GlobeGraphic() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="8.75" cy="8.75" r="8" strokeWidth="1.5" stroke="currentColor"/>
    <ellipse cx="8.75" cy="8.75" rx="3" ry="8" strokeWidth="1.5" stroke="currentColor"/>
    <line x1="0.75" y1="9" x2="16.75" y2="9" strokeWidth="1.5" stroke="currentColor"/>
    </svg>
  );
}

function SearchGraphic({ expanded = false }: { expanded?: boolean }) {
  return expanded ? (
    <svg aria-hidden="true" width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g>
    <circle cx="24" cy="24" r="24" fill="var(--color-primary)"/>
    <circle cx="22.5" cy="22.5" r="5.98611" strokeWidth="2.97222" stroke="var(--color-on-primary)"/>
    <line x1="31.9492" y1="32.5508" x2="25.5852" y2="26.1869" strokeWidth="2.97222" stroke="var(--color-on-primary)"/>
    </g>
    </svg>
  ) : (
    <svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g>
    <circle cx="16" cy="16" r="16" fill="var(--color-primary)"/>
    <circle cx="15" cy="15" r="4" strokeWidth="2" stroke="var(--color-on-primary)"/>
    <line x1="21.2929" y1="21.7071" x2="17.0503" y2="17.4645" strokeWidth="2" stroke="var(--color-on-primary)"/>
    </g>
    </svg>
  );
}

const fields = [
  ["Where", "Search destinations"],
  ["Check-in", "Add dates"],
  ["Check-out", "Add dates"],
  ["Who", "Add guests"],
] as const;

export function Navigation({ variant = "main", homeHref = "/", showCompactSearch = true }: NavigationProps) {
  if (variant === "expandedStays") {
    return (
      <div role="group" aria-label="Stay search preview" className="ds-navigation ds-navigation--expanded" data-testid="ds-navigation">
        {fields.map(([label, prompt], index) => (
          <Fragment key={label}>
            {index > 0 && <span className="ds-navigation__divider" aria-hidden="true" />}
            <div className="ds-navigation__field">
              <strong>{label}</strong><span>{prompt}</span>
            </div>
          </Fragment>
        ))}
        <SearchGraphic expanded />
      </div>
    );
  }
  return (
    <header className="ds-navigation ds-navigation--main" data-testid="ds-navigation">
      <a className="ds-navigation__home" href={homeHref} aria-label="Airbnb home"><img src={logo} alt="" /></a>
      {showCompactSearch && (
        <div className="ds-navigation__compact" role="group" aria-label="Stay search preview">
          <span>Anywhere</span><span className="ds-navigation__divider" />
          <span>Any week</span><span className="ds-navigation__divider" />
          <span className="ds-navigation__guests">Add guests</span>
          <SearchGraphic />
        </div>
      )}
      <div className="ds-navigation__account">
        <span>Become a Host</span><GlobeGraphic /><ProfileGraphic />
      </div>
    </header>
  );
}
