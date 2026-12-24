import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Chip, ChipPlaceholderIcon } from "./Chip";

const sizes = ["md", "sm"] as const;
const states = ["default", "pressed", "disabled", "selected"] as const;
const icon = <ChipPlaceholderIcon />;

const meta = {
  title: "Components/Chip",
  component: Chip,
  tags: ["autodocs"],
  args: {
    children: "หมวดหมู่",
    size: "md",
    selected: false,
    disabled: false,
    badge: true,
    iconLeft: icon,
    iconRight: icon,
  },
  argTypes: {
    size: { control: "inline-radio", options: sizes },
    children: { control: "text", name: "label" },
    iconLeft: { control: false },
    iconRight: { control: false },
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Small: Story = { args: { size: "sm" } };
export const Selected: Story = { args: { selected: true } };
export const Disabled: Story = { args: { disabled: true } };
export const LabelOnly: Story = {
  args: { iconLeft: undefined, iconRight: undefined, badge: false },
};

/** Every state and size, laid out like the Figma component set. */
export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, max-content)", gap: "48px 28px", justifyItems: "center" }}>
      {states.flatMap((state) =>
        sizes.map((size) => (
          <Chip
            key={`${state}-${size}`}
            {...args}
            size={size}
            selected={state === "selected"}
            disabled={state === "disabled"}
            data-state={state}
          />
        )),
      )}
    </div>
  ),
};
