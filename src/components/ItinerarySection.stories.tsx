import type { Meta, StoryObj } from "@storybook/react";
import ItinerarySection from "./ItinerarySection";

const meta: Meta<typeof ItinerarySection> = {
  title: "Components/ItinerarySection",
  component: ItinerarySection,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof ItinerarySection>;

export const Default: Story = {};
