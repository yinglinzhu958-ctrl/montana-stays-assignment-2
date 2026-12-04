import type { Meta, StoryObj } from "@storybook/react";
import type { ReactNode } from "react";
import { expect, userEvent, within } from "@storybook/test";
import homePreview from "../../../my-website/figma/Home.png";
import { bookingPanels } from "../../data/montana-booking-panels";
import { Accordion } from "../Accordion";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: "https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=2371-1087" },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

function ConfirmationWithReturn({ children }: { children: ReactNode }) {
  const items = bookingPanels.map(item => item.id === "confirmed" ? {
    ...item,
    content: (
      <div style={{ display: "grid", justifyItems: "start", gap: "calc(var(--spacing) * 3)" }}>
        <div>{item.content}</div>
        {children}
      </div>
    ),
  } : item);
  return (
    <div style={{ minHeight: "100vh", boxSizing: "border-box", padding: "calc(var(--spacing) * 8)", background: "var(--color-bg)" }}>
      <div style={{ maxWidth: "calc(var(--spacing) * 135)" }}>
        <Accordion presentation="booking" items={items} defaultOpen={["confirmed"]} />
      </div>
    </div>
  );
}

export const BackToStays: Story = {
  args: { linkAppearance: "backToStays", reservationLink: { href: homePreview }, children: "Back to stays" },
  render: args => <ConfirmationWithReturn><Button {...args} /></ConfirmationWithReturn>,
  play: async ({ canvasElement }) => {
    const panel = within(canvasElement).getByRole("region", { name: "1. Booking confirmed" });
    await expect(within(panel).getByRole("link", { name: "Back to stays" })).toHaveAttribute("href", homePreview);
  },
};

export const FocusBackToStays: Story = {
  args: { linkAppearance: "backToStays", reservationLink: { href: homePreview }, children: "Back to stays" },
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole("link", { name: "Back to stays" });
    await userEvent.tab();
    await expect(link).toHaveFocus();
  },
};
