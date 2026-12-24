import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";
import { InlineBanner } from "./InlineBanner";

const types = ["announce", "information", "neutral"] as const;

const meta = {
  title: "Components/InlineBanner",
  component: InlineBanner,
  tags: ["autodocs"],
  args: {
    type: "announce",
    title: "แจ้งปรับปรุงระบบแอปพลิเคชัน",
    description:
      "ระบบจะปิดปรับปรุงในวันที่ 7 ธันวาคม ตั้งแต่เวลา 00.00 - 05.00 น. ขออภัยในความไม่สะดวก",
    action: { label: "Label", href: "#" },
    onClose: fn(),
  },
  argTypes: {
    type: { control: "inline-radio", options: types },
  },
  decorators: [
    (Story) => (
      <div style={{ width: "min(390px, 90vw)" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof InlineBanner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Announce: Story = {};
export const Information: Story = { args: { type: "information" } };
export const Neutral: Story = { args: { type: "neutral" } };
export const WithoutAction: Story = { args: { action: undefined } };
export const WithoutClose: Story = { args: { onClose: undefined } };

/** The title stops at 2 lines and the description at 3. */
export const LongText: Story = {
  args: {
    title: "แจ้งปรับปรุงระบบแอปพลิเคชันและช่องทางบริการออนไลน์ทั้งหมดประจำเดือนธันวาคม",
    description:
      "ระบบจะปิดปรับปรุงในวันที่ 7 ธันวาคม ตั้งแต่เวลา 00.00 - 05.00 น. ระหว่างนี้จะไม่สามารถเข้าสู่ระบบ ดูยอด ชำระเงิน หรือขอใบแจ้งยอดได้ กรุณาทำรายการล่วงหน้า ขออภัยในความไม่สะดวก",
  },
};

/** Every type, in the order of the Figma component set. */
export const AllTypes: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: "24px" }}>
      {types.map((type) => (
        <InlineBanner key={type} {...args} type={type} />
      ))}
    </div>
  ),
};
