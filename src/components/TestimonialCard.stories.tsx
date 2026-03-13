import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import TestimonialCard from './TestimonialCard';
import { testimonials } from '@/constants/testimonials';

const meta: Meta<typeof TestimonialCard> = {
    title: 'Components/TestimonialCard',
    component: TestimonialCard,
    args: {
        testimonial: testimonials[0],
    },
    decorators: [
        (Story) => (
            <div className="max-w-sm p-6">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof TestimonialCard>;

export const Default: Story = {};
