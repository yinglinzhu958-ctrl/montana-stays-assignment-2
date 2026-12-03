import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { Link } from "./Link";

const meta = {
  title: "Components/Link",
  component: Link,
  args: { variant: "footer", size: "md" },
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: "https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=2432-3072" },
  },
  decorators: [
    (Story) => (
      <div style={{ minHeight: "100vh", boxSizing: "border-box", padding: "calc(var(--spacing) * 12)", backgroundColor: "var(--color-neutral-01)" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FooterLabel: Story = {
  args: { children: "Help Center" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const label = canvas.getByText("Help Center");
    await expect(canvas.queryByRole("link")).not.toBeInTheDocument();
    await userEvent.tab();
    await expect(label).not.toHaveFocus();
  },
};

export const FocusFooter: Story = {
  args: { children: "Stay resources", href: "#stay-resources" },
  decorators: [
    (Story) => (
      <>
        <Story />
        <section id="stay-resources" tabIndex={-1} aria-label="Stay resources"
          style={{ marginTop: "100vh", fontFamily: "var(--font-type-body-copy-14pt-regular)", color: "var(--color-text)" }}>
          <h2>Stay resources</h2>
          <p>Bring bedding and drinking water to Rillway Cabin.</p>
        </section>
      </>
    ),
  ],
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole("link", { name: "Stay resources" });
    await expect(link).toHaveAttribute("href", "#stay-resources");
    await expect(within(canvasElement).getByRole("region", { name: "Stay resources" })).toHaveAttribute("id", "stay-resources");
  },
};
