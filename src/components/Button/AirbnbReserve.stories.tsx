import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import confirmationPreview from "../../../my-website/figma/BookingConfirmation.png";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: "https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=2371-948" },
  },
  decorators: [
    (Story) => (
      <div style={{ minHeight: "100vh", boxSizing: "border-box", background: "var(--color-bg)", padding: "calc(var(--spacing) * 8)" }}>
        <div style={{ maxWidth: "325px" }}><Story /></div>
      </div>
    ),
  ],
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Reserve: Story = {
  args: { reservationLink: { href: confirmationPreview }, children: "Reserve" },
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole("link", { name: "Reserve" });
    await expect(link).toHaveAttribute("href", confirmationPreview);
    await expect(link).toBeVisible();
  },
};
