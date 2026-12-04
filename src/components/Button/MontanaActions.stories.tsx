import type { Meta, StoryObj } from "@storybook/react";
import { expect, within, userEvent } from "@storybook/test";
import { Button } from "./Button";
import { useArgs } from "storybook/internal/preview-api";
import type { ButtonProps } from "./Button";
const meta = {
  title: "Components/Button", component: Button,
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=2429-4431" } },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const SaveStay: Story = {
  args: { presentation: "save", "aria-pressed": false, children: "Save" },
  decorators: [(Story, context) => {
    const [, update] = useArgs<ButtonProps>();
    const saved = context.args["aria-pressed"] === true;
    return <Story args={{ ...context.args, onClick: () => update({ "aria-pressed": !saved, children: saved ? "Save" : "Saved" }) }} />;
  }],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    const saved = await canvas.findByRole("button", { name: "Saved" });
    await expect(saved).toHaveAttribute("aria-pressed", "true");
    saved.focus();
    await userEvent.keyboard("{Enter}");
    await expect(await canvas.findByRole("button", { name: "Save" })).toHaveAttribute("aria-pressed", "false");
  },
};
export const ShareCaption: Story = { args: { presentation: "caption", children: "Share" } };
export const PhotoCaption: Story = { args: { presentation: "photoCaption", children: "Show all photos" } };
export const BackToListing: Story = { args: { reservationLink: { href: "/listing/rillway-cabin" }, linkAppearance: "back", children: "Back" } };
