import type { Meta, StoryObj } from "@storybook/react";
import ItineraryCard from "./ItineraryCard";
import { itineraries } from "@/constants/itineraries";

const meta: Meta<typeof ItineraryCard> = {
  title: "Components/ItineraryCard",
  component: ItineraryCard,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof ItineraryCard>;

export const Collapsed: Story = {
  args: {
    itinerary: itineraries[0], // Lovely Tour Package
  },
};

export const LongerItinerary: Story = {
  args: {
    itinerary: itineraries[2], // Memorable Tour Package (11N/12D)
  },
};
