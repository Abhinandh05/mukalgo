import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import SignatureSection from './SignatureSection';

const meta: Meta<typeof SignatureSection> = {
    title: 'Components/SignatureSection',
    component: SignatureSection,
    parameters: {
        layout: 'fullscreen',
        docs: {
            description: {
                component:
                    'Amber CTA band used at the bottom of pages. Fully configurable heading, subtext, and CTA. ' +
                    '⚠️ Brand color or font change → update preview.ts globals import AND this story.',
            },
        },
    },
    args: {
        heading: 'Ready to Build Something Remarkable?',
        subtext: "Let's turn your vision into a world-class digital product. We're just one conversation away.",
        ctaLabel: 'Start a Project',
        ctaHref: '/contact',
    },
};

export default meta;
type Story = StoryObj<typeof SignatureSection>;

export const Default: Story = {};

export const AlternateVariant: Story = {
    args: {
        heading: 'Want to Know Us Better?',
        subtext: "Let's have a no-obligation discovery call.",
        ctaLabel: 'Schedule a Call',
    },
};
