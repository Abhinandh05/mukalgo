import type { Meta, StoryObj } from "@storybook/react";
import BikiStayCard from "./BikiStayCard";

const meta: Meta<typeof BikiStayCard> = {
  title: "Components/BikiStayCard",
  component: BikiStayCard,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof BikiStayCard>;

export const Default: Story = {};
