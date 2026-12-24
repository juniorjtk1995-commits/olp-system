import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import rules from "../../docs/components/button.md?raw";
import { GuidelinePage } from "../Guideline/GuidelinePage";
import { ButtonAnatomy, ButtonDemo, buttonVisuals } from "./Button.guideline";

const meta = {
  title: "Guideline/Button",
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
      demo={<ButtonDemo />}
      anatomy={<ButtonAnatomy />}
      visuals={buttonVisuals}
    />
  ),
};
