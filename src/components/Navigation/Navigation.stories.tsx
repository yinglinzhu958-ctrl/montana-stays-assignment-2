import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { Navigation } from "./Navigation";

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: "https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=8-297" },
  },
} satisfies Meta<typeof Navigation>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const home = canvas.getByRole("link", { name: "Airbnb home" });
    await expect(home).toHaveAttribute("href", "/");
    const logo = home.querySelector("img")!;
    await logo.decode();
    await expect(logo.getBoundingClientRect().width).toBeGreaterThan(0);
    await expect(canvas.getByText("Anywhere")).toBeVisible();
    await userEvent.tab();
    await expect(home).toHaveFocus();
    home.blur();
  },
};

export const HeaderWithoutSearch: Story = {
  args: { showCompactSearch: false },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByText("Anywhere")).not.toBeInTheDocument();
    await expect(within(canvasElement).getByRole("link")).toHaveAttribute("href", "/");
  },
};

export const ExpandedStays: Story = {
  args: { variant: "expandedStays" },
  decorators: [(Story) => <div style={{ maxWidth: "var(--spacing-navigation-expanded-width)" }}><Story /></div>],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const label of ["Where", "Check-in", "Check-out", "Who"]) {
      await expect(canvas.getByText(label)).toBeVisible();
    }
    await expect(canvas.queryAllByRole("button")).toHaveLength(0);
  },
};

export const HomeSearch: Story = {
  args: { variant: "expandedStays" },
  play: ExpandedStays.play,
  decorators: [(Story) => <div style={{ marginInline: "var(--spacing-navigation-header-inset)" }}><Story /></div>],
};
