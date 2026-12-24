import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { BadgeCount } from "./BadgeCount";

const meta = {
  title: "Components/BadgeCount",
  component: BadgeCount,
  tags: ["autodocs"],
  args: { children: "00" },
  argTypes: { children: { control: "text", name: "number" } },
} satisfies Meta<typeof BadgeCount>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The value shown in Figma. */
export const Default: Story = {};
export const OneDigit: Story = { args: { children: "5" } };
export const TwoDigits: Story = { args: { children: "99" } };
