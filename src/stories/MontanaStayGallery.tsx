import type { ReactNode } from "react";
import { visibleStays, type StayFilter } from "../data/montana-stays";

export function MontanaStayGallery({ filter, children }: { filter: StayFilter; children: ReactNode }) {
  const stays = visibleStays(filter);
  const sections = filter === "all"
    ? [
        { title: "Cabins in Montana", items: stays.filter((stay) => stay.section === "cabins") },
        { title: "Fire lookouts & cabins", items: stays.filter((stay) => stay.section === "more") },
      ]
    : [{ title: filter === "cabin" ? "Cabins in Montana" : "Fire lookouts", items: stays }];

  return (
    <section aria-label="Montana stay filters" style={{ maxWidth: "calc(var(--spacing) * 256)", marginInline: "auto", color: "var(--color-text)", fontFamily: "var(--font-type-body-copy-14pt-regular)" }}>
      {children}
      <p role="status" aria-live="polite" style={{ color: "var(--color-text-secondary)", marginBlock: "calc(var(--spacing) * 3)" }}>
        {stays.length} stays
      </p>
      {sections.map(({ title, items }) => (
        <section key={title} aria-label={title} style={{ marginBlock: "calc(var(--spacing) * 6)" }}>
          <h2 style={{ fontSize: "var(--text-type-header-22pt-semibold)", fontWeight: "var(--font-weight-type-header-22pt-semibold)" }}>{title}</h2>
          <ul style={{ listStyle: "none", padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, calc(var(--spacing) * 50)), 1fr))", gap: "calc(var(--spacing) * 6)", marginBlock: "calc(var(--spacing) * 4)" }}>
            {items.map((stay) => (
              <li key={stay.name}>
                <img src={stay.photo} alt="" style={{ display: "block", width: "100%", aspectRatio: "4/3", objectFit: "cover", borderRadius: "var(--radius-lg)", marginBottom: "calc(var(--spacing) * 2)" }} />
                {stay.name === "Rillway Cabin"
                  ? <a href="https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=2371-947">{stay.name}</a>
                  : stay.name}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </section>
  );
}
