import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import Hero from './Hero';

const meta: Meta<typeof Hero> = {
    title: 'Components/Hero',
    component: Hero,
    parameters: {
        layout: 'fullscreen',
        docs: {
            description: {
                component: 'Full-width hero section with a photographic placeholder, large H1, and prominent CTA buttons.',
            },
        },
    },
    args: {
        headline: 'Beyond Travel. Into Kerala.',
        subheadline: 'Boutique Kerala specialist offering immersive, curated journeys — not mass tourism packages.',
    },
};

export default meta;
type Story = StoryObj<typeof Hero>;

export const Default: Story = {};
