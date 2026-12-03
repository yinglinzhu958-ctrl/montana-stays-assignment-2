import { useState } from "react";
import type { Decorator, Meta, StoryObj } from "@storybook/react";
import { useArgs } from "storybook/internal/preview-api";
import { expect, userEvent, within } from "@storybook/test";
import { visibleStays, type StayFilter } from "../../data/montana-stays";
import { Tag } from "./Tag";

const meta = {
  title: "Components/Tag",
  component: Tag,
  parameters: {
    layout: "padded",
    design: { type: "figma", url: "https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=234-2568" },
  },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

const filters = [
  { value: "all", label: "All stays" },
  { value: "cabin", label: "Cabins" },
  { value: "lookout", label: "Fire lookouts" },
  { value: "lodge", label: "Lodges" },
] as const;

function StayFiltersDemo() {
  const [filter, setFilter] = useState<StayFilter>("all");
  const stays = visibleStays(filter);

  return (
    <section aria-label="Montana stay filters" style={{ maxWidth: "calc(var(--spacing) * 320)", marginInline: "auto", color: "var(--color-text)", fontFamily: "var(--font-type-body-copy-14pt-regular)" }}>
      <h2>Stays in Montana</h2>
      <div role="group" aria-label="Filter stays" style={{ display: "flex", flexWrap: "wrap", gap: "calc(var(--spacing) * 5)" }}>
        {filters.map(({ value, label }) => (
          <Tag key={value} appearance="filter" selected={filter === value} onActivate={() => setFilter(value)}>{label}</Tag>
        ))}
      </div>
      <p role="status" aria-live="polite" style={{ color: "var(--color-text-secondary)", marginBlock: "calc(var(--spacing) * 3)" }}>
        {stays.length} stays
      </p>
      <ul style={{ listStyle: "none", padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, calc(var(--spacing) * 70)), 1fr))", gap: "calc(var(--spacing) * 6)", marginBlock: "calc(var(--spacing) * 4)" }}>
        {stays.map((stay) => (
          <li key={stay.name}>
            <img src={stay.photo} alt="" style={{ display: "block", width: "100%", aspectRatio: "4/3", objectFit: "cover", borderRadius: "var(--radius-lg)", marginBottom: "calc(var(--spacing) * 2)" }} />
            {stay.name === "Rillway Cabin"
              ? <a href="https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=2371-947">{stay.name}</a>
              : stay.name}
          </li>
        ))}
      </ul>
    </section>
  );
}

export const StayFilters: Story = {
  render: () => <StayFiltersDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const all = canvas.getByRole("button", { name: "All stays" });
    const cabins = canvas.getByRole("button", { name: "Cabins" });
    const more = canvas.getByRole("button", { name: "Fire lookouts" });
    const names = () => canvas.getAllByRole("listitem").map((item) => item.textContent);
    const original = names();
    await expect(original).toHaveLength(12);
    await userEvent.click(cabins);
    await expect(names()).toEqual(["Rillway Cabin", "Ninko Cabin", "Schnaus Cabin", "Kenck Cabin", "Miller Cabin"]);
    await expect(cabins).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByRole("status")).toHaveTextContent("5 stays");
    await userEvent.tab();
    await expect(more).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(names()).toEqual(["Garnet Mountain Lookout", "Mission Lookout", "Big Creek Baldy Lookout"]);
    await expect(canvas.getAllByRole("button", { pressed: true })).toEqual([more]);
    await userEvent.click(canvas.getByRole("button", { name: "Lodges" }));
    await expect(names()).toEqual(["Lake McDonald Lodge", "Many Glacier Lodge", "Cedar Hall Lodge", "Ptarmigan Trail Lodge"]);
    await userEvent.click(all);
    await expect(names()).toEqual(original);
    await expect(canvas.getByRole("status")).toHaveTextContent("12 stays");
    all.blur();
  },
};

const selectOnActivation: Decorator = (Story, context) => {
  const [args, updateArgs] = useArgs();
  return <Story args={{ ...context.args, selected: args.selected, onActivate: () => updateArgs({ selected: true }) }} />;
};

export const CabinFilter: Story = {
  args: { appearance: "filter", selected: false, children: "Cabins" },
  decorators: [selectOnActivation],
};

export const SelectedFilter: Story = {
  args: { appearance: "filter", selected: true, children: "All stays" },
  decorators: [selectOnActivation],
};

export const CabinAmenity: Story = {
  args: { appearance: "amenity", children: "Propane stove" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Propane stove")).toBeVisible();
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
    await expect(canvasElement.querySelector("[tabindex]")).toBeNull();
  },
};
