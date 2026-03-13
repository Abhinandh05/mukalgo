import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import SectionTitle from './SectionTitle';

const meta: Meta<typeof SectionTitle> = {
    title: 'Components/SectionTitle',
    component: SectionTitle,
    parameters: {
        docs: {
            description: {
                component:
                    'Reusable section heading with optional tag pill, title, subtitle, and amber accent underline. ' +
                    '⚠️ Accent color change (#f59e0b) → update globals.css token AND this story.',
            },
        },
    },
    args: {
        tag: 'Section Tag',
        title: 'A Compelling Section Heading',
        subtitle: 'A brief supporting statement that gives context to this section of the page.',
        align: 'center',
    },
};

export default meta;
type Story = StoryObj<typeof SectionTitle>;

export const Centered: Story = {};

export const LeftAligned: Story = {
    args: { align: 'left' },
};

export const NoTagNoSubtitle: Story = {
    args: { tag: undefined, subtitle: undefined },
};
