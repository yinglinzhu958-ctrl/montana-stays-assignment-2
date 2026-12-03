import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import type { StayFilter } from "../../data/montana-stays";
import { MontanaStayGallery } from "../../stories/MontanaStayGallery";
import { RadioButton, type RadioButtonProps } from "./RadioButton";

const meta = {
  title: "Components/RadioButton",
  component: RadioButton,
  parameters: {
    layout: "padded",
    design: { type: "figma", url: "https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=213-1943" },
  },
} satisfies Meta<typeof RadioButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Focus: Story = {
  args: { appearance: "airbnb", label: "Cabins" },
  play: async ({ canvasElement }) => {
    const cabins = within(canvasElement).getByRole("radio", { name: "Cabins" });
    await userEvent.tab();
    await expect(cabins).toHaveFocus();
    await expect(getComputedStyle(cabins).outlineStyle).toBe("solid");
  },
};

function StayFiltersDemo(props: RadioButtonProps) {
  const [filter, setFilter] = useState<StayFilter>("all");
  function selectStay(value: string) {
    if (value === "all" || value === "cabin" || value === "lookout") {
      setFilter(value);
      props.onSelectedChange?.(value);
    }
  }
  return (
    <MontanaStayGallery filter={filter}>
      <RadioButton {...props} selected={filter} onSelectedChange={selectStay} />
    </MontanaStayGallery>
  );
}

export const HomeCategories: Story = {
  args: {
    appearance: "airbnb",
    orientation: "horizontal",
    label: "Filter stays",
    items: [
      { value: "all", label: "All stays" },
      { value: "cabin", label: "Cabins" },
      { value: "lookout", label: "More stays" },
    ],
    defaultSelected: "all",
    onSelectedChange: fn(),
  },
};

export const HomeStayFilters: Story = {
  args: HomeCategories.args,
  render: (args) => <StayFiltersDemo {...args} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const all = canvas.getByRole("radio", { name: "All stays" });
    const cabins = canvas.getByRole("radio", { name: "Cabins" });
    const names = () => canvas.getAllByRole("listitem").map((item) => item.textContent);
    const original = names();
    await expect(original).toHaveLength(8);
    await expect(all).toBeChecked();
    await userEvent.click(canvas.getByText("Cabins", { selector: "label" }));
    await expect(cabins).toBeChecked();
    await expect(cabins).toHaveFocus();
    await expect(args.onSelectedChange).toHaveBeenCalledWith("cabin");
    await expect(names()).toEqual(["Rillway Cabin", "Ninko Cabin", "Schnaus Cabin", "Kenck Cabin", "Miller Cabin"]);
    await userEvent.click(canvas.getByText("More stays", { selector: "label" }));
    await expect(canvas.getByRole("radio", { name: "More stays" })).toHaveFocus();
    await expect(canvas.getAllByRole("radio", { checked: true })).toHaveLength(1);
    await expect(names()).toEqual(["Garnet Mountain Lookout", "Mission Lookout", "Big Creek Baldy Lookout"]);
    await userEvent.click(all);
    await expect(names()).toEqual(original);
    await userEvent.tab();
    await expect(canvas.getByRole("link", { name: "Rillway Cabin" })).toHaveFocus();
    await userEvent.tab({ shift: true });
    await expect(all).toHaveFocus();
    all.blur();
  },
};
