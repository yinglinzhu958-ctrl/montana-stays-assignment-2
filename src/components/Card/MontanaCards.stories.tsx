import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Card } from "./Card";
import { Button } from "../Button";
import { rillwayTrip } from "../../data/montana-trip";
import ninko from "../../../my-assets/images/ninko-cabin.png";
import bunks from "../../../my-assets/images/rillway-gallery-bunks.png";
import diamond from "../../../my-assets/images/kit-diamond.png";
const meta = {
  title: "Components/Card", component: Card,
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=2371-948" } },
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Reservation: Story = {
  args: { presentation: "reservation", trip: rillwayTrip, children: <Button reservationLink={{ href: "/booking-confirmation" }}>Reserve</Button> },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("$2,400")).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Reserve" })).toHaveAttribute("href", "/booking-confirmation");
  },
};
export const Receipt: Story = {
  args: { presentation: "receipt", trip: rillwayTrip },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("$2,400")).toBeVisible();
    await expect(canvas.getByText("Dec 12 – 17, 2026 · 1 guest")).toBeVisible();
  },
};
export const Sleep: Story = {
  args: { presentation: "sleep", staySummary: { name: "Bunk room", description: "3 sets of bunk beds", photo: bunks, photoAlt: "Wooden bunk beds inside Rillway Cabin" } },
};
export const PastStay: Story = {
  args: { presentation: "pastStay", staySummary: { name: "Ninko Cabin", description: "Reservation code: MT26-5100", photo: ninko, photoAlt: "Wood-paneled kitchen inside Ninko Cabin" } },
};
export const ServiceTile: Story = {
  args: { presentation: "serviceTile", serviceIcon: diamond },
  decorators: [(Story) => <div style={{ width: "fit-content", padding: "var(--spacing)", background: "var(--color-text)" }}><Story /></div>],
};
