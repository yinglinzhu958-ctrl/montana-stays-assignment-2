import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";

const reviewGroups = [
  { name: "StayGallery", stories: [["1", "Montana Stays", "montana-stays"]] },
  { name: "Card", stories: [
    ["1", "Rillway Listing", "rillway-listing"], ["2", "Ninko Listing", "ninko-listing"],
    ["3", "Default", "default"], ["4", "Reservation", "reservation"],
    ["5", "Receipt", "receipt"], ["6", "Sleep", "sleep"], ["7", "Past Stay", "past-stay"], ["8", "Service Tile", "service-tile"],
  ] },
  { name: "Button", stories: [
    ["1", "Back to Stays", "back-to-stays"], ["2", "Focus Back to Stays", "focus-back-to-stays"],
    ["3", "Reserve", "reserve"], ["21", "Save Stay", "save-stay"], ["22", "Share Caption", "share-caption"],
    ["23", "Photo Caption", "photo-caption"], ["24", "Back to Listing", "back-to-listing"],
  ] },
  { name: "Accordion", stories: [["11", "Booking Panels", "booking-panels"], ["12", "Booking Panels With Return", "booking-panels-with-return"]] },
  { name: "Text", stories: [
    ["1", "Montana Hero", "montana-hero"], ["2", "Service Caption", "service-caption"], ["3", "Stay Title", "stay-title"],
    ["4", "Section Title", "section-title"], ["5", "Kit Label", "kit-label"], ["6", "Column Title", "column-title"],
    ["7", "Kit Body", "kit-body"], ["8", "Inline Body", "inline-body"], ["9", "Secondary Body", "secondary-body"],
    ["12", "Title", "title"], ["15,19,21,35", "Matrix · span/body-sm, p/body, p/body-sm, h2/title (default)", "matrix"],
  ] },
  { name: "Footer", stories: [["1", "Montana Footer", "montana-footer"]] },
] as const;

function DesktopReview() {
  const [groupIndex, setGroupIndex] = useState(0);
  const [storyIndex, setStoryIndex] = useState(0);
  const group = reviewGroups[groupIndex] ?? reviewGroups[0];
  const [number, label, id] = group.stories[storyIndex] ?? group.stories[0];
  const changeGroup = (i: number) => { setGroupIndex(i); setStoryIndex(0); };
  const next = () => {
    if (storyIndex < group.stories.length - 1) setStoryIndex(storyIndex + 1);
    else if (groupIndex < reviewGroups.length - 1) changeGroup(groupIndex + 1);
  };
  const url = `./iframe.html?id=components-${group.name.toLowerCase()}--${id}&viewMode=story`;
  return (
    <main style={{ display: "grid", gridTemplateRows: "auto 1fr", height: "100vh", fontFamily: "var(--font-sans)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "calc(var(--spacing) * 3)", flexWrap: "wrap", padding: "calc(var(--spacing) * 3)" }}>
        <label>组件 <select value={groupIndex} onChange={event => changeGroup(Number(event.target.value))}>
          {reviewGroups.map((entry, i) => <option key={entry.name} value={i}>{entry.name}</option>)}
        </select></label>
        <label>签认编号 <select value={storyIndex} onChange={event => setStoryIndex(Number(event.target.value))}>
          {group.stories.map(([num, title], i) => <option key={num} value={i}>{num} · {title}</option>)}
        </select></label>
        <button type="button" onClick={next} disabled={groupIndex === reviewGroups.length - 1 && storyIndex === group.stories.length - 1}>下一项</button>
        <a href={url} target="_blank" rel="noreferrer">单独打开示例</a>
      </div>
      <iframe key={url} title={`${group.name} ${number} · ${label}`} src={url} style={{ width: "100%", height: "100%", border: 0 }} />
    </main>
  );
}

export default { title: "Assignment 2/Desktop review", parameters: { layout: "fullscreen" } } satisfies Meta;
export const Review: StoryObj = { render: () => <DesktopReview /> };
