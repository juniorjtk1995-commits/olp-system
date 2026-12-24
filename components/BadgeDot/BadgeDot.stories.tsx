import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { BadgeDot } from "./BadgeDot";

const meta = {
  title: "Components/BadgeDot",
  component: BadgeDot,
  tags: ["autodocs"],
  argTypes: { label: { control: "text" } },
} satisfies Meta<typeof BadgeDot>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithLabel: Story = { args: { label: "มีเรื่องใหม่" } };
