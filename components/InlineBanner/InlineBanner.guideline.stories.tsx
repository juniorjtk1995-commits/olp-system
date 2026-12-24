import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import rules from "../../docs/components/inline-banner.md?raw";
import { GuidelinePage } from "../Guideline/GuidelinePage";
import { InlineBannerAnatomy, InlineBannerDemo, inlineBannerVisuals } from "./InlineBanner.guideline";

const meta = {
  title: "Guideline/InlineBanner",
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
      demo={<InlineBannerDemo />}
      anatomy={<InlineBannerAnatomy />}
      visuals={inlineBannerVisuals}
    />
  ),
};
