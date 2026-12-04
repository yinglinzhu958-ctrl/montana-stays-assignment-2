import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { Button } from "../Button";
import { bookingPanels } from "../../data/montana-booking-panels";
import { Accordion } from "./Accordion";

const meta = {
  title: "Components/Accordion",
  component: Accordion,
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: "https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=2429-4750" },
  },
  decorators: [
    (Story) => (
      <div style={{ minHeight: "100vh", boxSizing: "border-box", padding: "calc(var(--spacing) * 8)", background: "var(--color-bg)" }}>
        <div style={{ maxWidth: "calc(var(--spacing) * 135)" }}><Story /></div>
      </div>
    ),
  ],
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BookingPanels: Story = {
  args: { presentation: "booking", items: bookingPanels, defaultOpen: ["confirmed"], align: "end", single: false },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("region", { name: "1. Booking confirmed" })).toBeVisible();
    await expect(canvas.getByRole("button", { name: "2. Trip details" })).toHaveAttribute("aria-expanded", "false");
    await expect(canvas.getByRole("button", { name: "3. Before you go" })).toHaveAttribute("aria-expanded", "false");
  },
};

export const BookingPanelsWithReturn: Story = {
  args: {
    presentation: "booking", items: bookingPanels, defaultOpen: ["confirmed"], align: "end", single: false,
    contentItemId: "confirmed", children: <Button linkAppearance="backToStays" reservationLink={{ href: "/" }}>Back to stays</Button>,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole("button", { name: "1. Booking confirmed" });
    await expect(canvas.getByRole("link", { name: "Back to stays" })).toHaveAttribute("href", "/");
    await userEvent.click(toggle);
    await expect(canvas.queryByRole("link", { name: "Back to stays" })).toBeNull();
    toggle.focus();
    await userEvent.keyboard("{Enter}");
    await userEvent.tab();
    await expect(canvas.getByRole("link", { name: "Back to stays" })).toHaveFocus();
  },
};
