import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import rules from "../../docs/components/badge-dot.md?raw";
import { GuidelinePage } from "../Guideline/GuidelinePage";
import { BadgeDotAnatomy, BadgeDotDemo, badgeDotVisuals } from "./BadgeDot.guideline";

const meta = {
  title: "Guideline/BadgeDot",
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
      demo={<BadgeDotDemo />}
      anatomy={<BadgeDotAnatomy />}
      visuals={badgeDotVisuals}
    />
  ),
};
