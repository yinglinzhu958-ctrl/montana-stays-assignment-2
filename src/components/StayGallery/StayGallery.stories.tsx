import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { galleryListings, stayOptions } from "../../data/montana-gallery";
import { StayGallery } from "./StayGallery";

const meta = {
  title: "Components/StayGallery", component: StayGallery, tags: ["autodocs"],
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=2429-1050" } },
} satisfies Meta<typeof StayGallery>;
export default meta;

export const MontanaStays: StoryObj<typeof meta> = {
  args: { options: stayOptions, stays: galleryListings },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole("listitem")).toHaveLength(12);
    for (const [label, count] of [["Cabins", 5], ["Fire lookouts", 3], ["Lodges", 4], ["All stays", 12]] as const) {
      const button = canvas.getByRole("button", { name: label });
      button.focus();
      await userEvent.keyboard("{Enter}");
      await expect(button).toHaveFocus();
      await expect(button).toHaveAttribute("aria-pressed", "true");
      await expect(canvas.getAllByRole("listitem")).toHaveLength(count);
    }
    const listingLink = canvas.getByRole("link");
    await expect(listingLink).toHaveAccessibleName("View Rillway Cabin");
    await expect(listingLink).toHaveAttribute("href", "/listing/rillway-cabin");
  },
};
