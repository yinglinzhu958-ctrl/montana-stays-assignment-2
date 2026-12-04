import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Text } from "./Text";
import photo from "../../../my-assets/images/montana-hero.png";
import type { Decorator } from "@storybook/react";
const meta = {
  title: "Components/Text", component: Text,
  parameters: { layout: "padded", design: { type: "figma", url: "https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=2371-738" } },
} satisfies Meta<typeof Text>;
export default meta;
type Story = StoryObj<typeof meta>;

const onLandscape: Decorator = Story => <div style={{ backgroundImage: `url("${photo}")`, backgroundSize: "cover", padding: "calc(var(--spacing) * 8)" }}><Story /></div>;
export const MontanaHero: Story = {
  args: { as: "h1", variant: "hero", tone: "onPhoto", children: "Start your trip to Montana" },
  decorators: [onLandscape],
  play: async ({ canvasElement }) => { await expect(within(canvasElement).getByRole("heading", { level: 1 })).toBeVisible(); },
};
export const ServiceCaption: Story = { args: { as: "span", variant: "kitLabel", tone: "onPhoto", children: "Homes" }, decorators: [onLandscape] };
export const StayTitle: Story = { args: { as: "h1", variant: "stayHeading", children: "Rillway Cabin" } };
export const SectionTitle: Story = { args: { as: "h2", variant: "stayHeading", children: "Stays in Montana" } };
export const KitLabel: Story = { args: { as: "span", variant: "kitLabel", children: "Whitefish" } };
export const ColumnTitle: Story = { args: { as: "h3", variant: "kitLabel", children: "Support" } };
export const KitBody: Story = { args: { as: "p", variant: "kitBody", children: "Review the cabin policy before making a reservation." } };
export const InlineBody: Story = { args: { as: "span", variant: "kitBody", children: "Cabin rentals" } };
export const SecondaryBody: Story = { args: { as: "span", variant: "kitBody", tone: "secondary", children: "Cabin rentals" } };
