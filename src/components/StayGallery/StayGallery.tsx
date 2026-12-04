import { useState } from "react";
import { Card, type CardListing } from "../Card";
import { Tag } from "../Tag";
import "./StayGallery.css";

export interface GalleryListing extends CardListing {
  category: string;
}

export interface StayGalleryProps {
  options: { label: string; value: string }[];
  stays: GalleryListing[];
}

export function StayGallery({ options, stays }: StayGalleryProps) {
  const [filter, setFilter] = useState("all");
  const selected = options.some(option => option.value === filter) ? filter : "all";
  const visible = selected === "all" ? stays : stays.filter(stay => stay.category === selected);
  return (
    <section className="ds-stay-gallery" data-testid="ds-stay-gallery" aria-label="Stays in Montana">
      <div className="ds-stay-gallery__filters" role="group" aria-label="Filter stays">
        {options.map(option => (
          <Tag key={option.value} appearance="filter" selected={option.value === selected}
            onActivate={() => setFilter(option.value)}>{option.label}</Tag>
        ))}
      </div>
      <ul className="ds-stay-gallery__list" aria-label="Matching stays">
        {visible.map(stay => <li key={stay.name}><Card listing={stay} /></li>)}
      </ul>
    </section>
  );
}
