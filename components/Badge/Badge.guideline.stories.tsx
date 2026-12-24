import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import rules from "../../docs/components/badge.md?raw";
import { GuidelinePage } from "../Guideline/GuidelinePage";
import { BadgeAnatomy, BadgeDemo, badgeVisuals } from "./Badge.guideline";

const meta = {
  title: "Guideline/Badge",
  parameters: {
    layout: "fullscreen",
    controls: { disable: true },
    backgrounds: { options: { paper: { name: "Paper", value: "#ffffff" } } },
  },
  globals: { backgrounds: { value: "paper" } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Guideline: Story = {
  render: () => (
    <GuidelinePage source={rules} demo={<BadgeDemo />} anatomy={<BadgeAnatomy />} visuals={badgeVisuals} />
  ),
};
