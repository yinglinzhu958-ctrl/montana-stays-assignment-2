import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { montanaFooter } from "../../data/montana-footer";
import { Footer } from "./Footer";

const meta = {
  title: "Components/Footer", component: Footer, tags: ["autodocs"],
  parameters: { layout: "fullscreen", design: { type: "figma", url: "https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=2429-3251" } },
} satisfies Meta<typeof Footer>;
export default meta;

export const MontanaFooter: StoryObj<typeof meta> = {
  args: { title: montanaFooter.title, topics: montanaFooter.topics, destinations: montanaFooter.destinations,
    groups: montanaFooter.groups, legal: montanaFooter.legal, copyright: montanaFooter.copyright },
  play: async ({ canvasElement }) => {
    const footer = within(within(canvasElement).getByRole("contentinfo"));
    await expect(footer.getByRole("heading", { name: montanaFooter.title })).toBeVisible();
    await expect(within(footer.getByRole("list", { name: "Destinations" })).getAllByRole("listitem")).toHaveLength(18);
    for (const group of montanaFooter.groups) {
      await expect(footer.getByRole("heading", { name: group.title })).toBeVisible();
      for (const label of group.labels) await expect(footer.getAllByText(label).some(element => element.matches("a"))).toBe(true);
    }
  },
};
