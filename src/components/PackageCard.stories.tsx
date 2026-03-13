import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import PackageCard from './PackageCard';
import { experiences } from '@/constants/experiences';

const meta: Meta<typeof PackageCard> = {
    title: 'Components/PackageCard',
    component: PackageCard,
    parameters: {
        docs: {
            description: {
                component: 'Card displaying a travel itinerary with an earthy accent border on hover.',
            },
        },
    },
    args: {
        experience: experiences[0],
    },
    decorators: [
        (Story) => (
            <div className="max-w-md p-6">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof PackageCard>;

export const Default: Story = {};
