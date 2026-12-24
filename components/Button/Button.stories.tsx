import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button, ButtonPlaceholderIcon } from "./Button";

const variants = ["primary", "outlined", "text"] as const;
const sizes = ["lg", "md", "sm"] as const;
const states = ["default", "pressed", "disabled"] as const;

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `ใช้ปุ่มเพื่อสั่ง action หรือไปขั้นตอนถัดไป

- **primary**: action หลักของหน้า (1 หน้าต่อ 1 ปุ่ม)
- **outlined**: action รอง เช่น ยกเลิก, ย้อนกลับ
- **text**: action ระดับต่ำสุด เช่น ดูเพิ่มเติม
- **lg**: ปุ่มเด่นเต็มหน้าจอ / mobile, **md**: ค่าเริ่มต้น, **sm**: พื้นที่แคบ เช่น ตาราง, การ์ด
- ไอคอนเปิดได้ทีละข้าง
- Label ขึ้นต้นด้วยคำกริยา 1-3 คำ ห้ามใช้ "คลิกที่นี่"
- Disabled ใช้เมื่อยังกดไม่ได้เท่านั้น และควรมีข้อความบอกเหตุผลใกล้ปุ่ม`,
      },
    },
  },
  args: { children: "บันทึก", variant: "primary", size: "md", disabled: false },
  argTypes: {
    variant: { control: "inline-radio", options: variants },
    size: { control: "inline-radio", options: sizes },
    children: { control: "text", name: "label" },
    startIcon: { control: false },
    endIcon: { control: false },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const Outlined: Story = { args: { variant: "outlined", children: "ยกเลิก" } };
export const Text: Story = { args: { variant: "text", children: "ดูเพิ่มเติม" } };
export const Disabled: Story = { args: { disabled: true } };
export const StartIcon: Story = { args: { startIcon: <ButtonPlaceholderIcon /> } };
export const EndIcon: Story = { args: { endIcon: <ButtonPlaceholderIcon /> } };

/** Every variant, state and size, laid out like the Figma component set. */
export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, max-content)",
        gap: "48px",
        alignItems: "center",
        justifyItems: "start",
      }}
    >
      {variants.flatMap((variant) =>
        states.flatMap((state) =>
          sizes.map((size) => (
            <Button
              key={`${variant}-${state}-${size}`}
              variant={variant}
              size={size}
              disabled={state === "disabled"}
              data-state={state}
              endIcon={<ButtonPlaceholderIcon />}
            >
              Small
            </Button>
          )),
        ),
      )}
    </div>
  ),
};
