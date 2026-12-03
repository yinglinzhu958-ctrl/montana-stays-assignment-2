import { useState } from "react";
import type { Decorator, Meta, StoryObj } from "@storybook/react";
import { useArgs } from "storybook/internal/preview-api";
import { expect, userEvent, within } from "@storybook/test";
import type { StayFilter } from "../../data/montana-stays";
import { MontanaStayGallery } from "../../stories/MontanaStayGallery";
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
  { value: "lookout", label: "More stays" },
] as const;

function StayFiltersDemo() {
  const [filter, setFilter] = useState<StayFilter>("all");
  return (
    <MontanaStayGallery filter={filter}>
      <div role="group" aria-label="Filter stays" style={{ display: "flex", flexWrap: "wrap", gap: "calc(var(--spacing) * 3)" }}>
        {filters.map(({ value, label }) => (
          <Tag key={value} appearance="filter" selected={filter === value} onActivate={() => setFilter(value)}>{label}</Tag>
        ))}
      </div>
    </MontanaStayGallery>
  );
}

export const StayFilters: Story = {
  render: () => <StayFiltersDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const all = canvas.getByRole("button", { name: "All stays" });
    const cabins = canvas.getByRole("button", { name: "Cabins" });
    const more = canvas.getByRole("button", { name: "More stays" });
    const names = () => canvas.getAllByRole("listitem").map((item) => item.textContent);
    const original = names();
    await expect(original).toHaveLength(8);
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
    await userEvent.click(all);
    await expect(names()).toEqual(original);
    await expect(canvas.getByRole("status")).toHaveTextContent("8 stays");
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
