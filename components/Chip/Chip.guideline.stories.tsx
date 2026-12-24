import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import rules from "../../docs/components/chip.md?raw";
import { GuidelinePage } from "../Guideline/GuidelinePage";
import { ChipAnatomy, ChipDemo, chipVisuals } from "./Chip.guideline";

const meta = {
  title: "Guideline/Chip",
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
      demo={<ChipDemo />}
      anatomy={<ChipAnatomy />}
      visuals={chipVisuals}
    />
  ),
};
