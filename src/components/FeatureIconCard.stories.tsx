import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import FeatureIconCard from './FeatureIconCard';

const meta: Meta<typeof FeatureIconCard> = {
    title: 'Components/FeatureIconCard',
    component: FeatureIconCard,
    args: {
        title: 'Tailor-Made Private Tours',
        icon: '✨',
        description: 'We do not sell boxed packages. Every itinerary is crafted from scratch based on your pace.',
    },
    decorators: [
        (Story) => (
            <div className="max-w-xs p-6">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof FeatureIconCard>;

export const Default: Story = {};
