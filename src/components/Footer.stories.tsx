import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import Footer from './Footer';

const meta: Meta<typeof Footer> = {
    title: 'Components/Footer',
    component: Footer,
    parameters: {
        layout: 'fullscreen',
        docs: {
            description: {
                component:
                    'Site footer with brand, quick links, and contact info. ' +
                    'Design tokens: bg #1e293b, link hover #f59e0b. ' +
                    '⚠️ Token/font change → update this story.',
            },
        },
    },
};

export default meta;
type Story = StoryObj<typeof Footer>;

export const Default: Story = {};
