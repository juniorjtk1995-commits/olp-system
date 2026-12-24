import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import rules from "../../docs/components/badge-count.md?raw";
import { GuidelinePage } from "../Guideline/GuidelinePage";
import { BadgeCountAnatomy, BadgeCountDemo, badgeCountVisuals } from "./BadgeCount.guideline";

const meta = {
  title: "Guideline/BadgeCount",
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
    <GuidelinePage
      source={rules}
      demo={<BadgeCountDemo />}
      anatomy={<BadgeCountAnatomy />}
      visuals={badgeCountVisuals}
    />
  ),
};
