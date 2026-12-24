import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Badge } from "./Badge";

const colors = ["discount", "warning", "error", "info", "neutral", "new"] as const;

const meta = {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  args: { children: "ลด 30%", color: "discount" },
  argTypes: {
    color: { control: "inline-radio", options: colors },
    children: { control: "text", name: "label" },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Discount: Story = {};
export const Warning: Story = { args: { color: "warning" } };
export const Error: Story = { args: { color: "error" } };
export const Info: Story = { args: { color: "info" } };
export const Neutral: Story = { args: { color: "neutral" } };
export const New: Story = { args: { color: "new" } };

/** Text wider than 120px is cut with an ellipsis. */
export const LongLabel: Story = { args: { children: "ลดพิเศษสำหรับสมาชิกใหม่เท่านั้น" } };

/** Every color, in the order of the Figma component set. */
export const AllColors: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
      {colors.map((color) => (
        <Badge key={color} color={color}>
          ลด 30%
        </Badge>
      ))}
    </div>
  ),
};
