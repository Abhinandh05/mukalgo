import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import Navbar from './Navbar';

const meta: Meta<typeof Navbar> = {
    title: 'Components/Navbar',
    component: Navbar,
    parameters: {
        layout: 'fullscreen',
        docs: {
            description: {
                component:
                    'Sticky top navbar with logo, desktop nav links, mobile hamburger, and Work With Us CTA. ' +
                    'Uses Inter (body) and Poppins (heading) fonts via CSS variables. ' +
                    '⚠️ Font change → update .storybook/preview.ts and this story.',
            },
        },
    },
};

export default meta;
type Story = StoryObj<typeof Navbar>;

export const Default: Story = {};
