import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import detailReference from "../../../my-website/figma/ListingDetail.png";
import { ninkoCabin, rillwayCabin } from "../../data/montana-listing-examples";
import { Card } from "./Card";

const meta = {
  title: "Components/Card",
  component: Card,
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: "https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=2371-727" },
  },
  decorators: [
    (Story) => (
      <div style={{ minHeight: "100vh", boxSizing: "border-box", padding: "calc(var(--spacing) * 8)", backgroundColor: "var(--color-bg)" }}>
        <div style={{ maxWidth: "303px" }}><Story /></div>
      </div>
    ),
  ],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const RillwayListing: Story = {
  // The isolated preview opens the approved detail frame. The site data carries the site route.
  args: { listing: { ...rillwayCabin, href: detailReference } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole("link", { name: "View Rillway Cabin" });
    await expect(link).toHaveAttribute("href", detailReference);
    await expect(within(link).getByRole("img", { name: "Rated 4.91 out of 5" })).toBeVisible();
    await expect(within(link).getByText("$440 night")).toBeVisible();
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
};

export const NinkoListing: Story = {
  args: { listing: ninkoCabin },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Ninko Cabin")).toBeVisible();
    await expect(canvas.getByText("$125 night")).toBeVisible();
    await expect(canvas.queryByRole("link")).not.toBeInTheDocument();
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
};
