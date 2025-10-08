import type { Meta, StoryObj } from '@storybook/react-vite';
import { SampleButton } from './sample-button';

const meta: Meta<typeof SampleButton> = {
  component: SampleButton,
  parameters: {
    backgrounds: {
      // default: ,
    },
  },
  args: {
  },
  argTypes: {
    className: {
      // control: false,
    },
  },
};

export default meta;

type Story = StoryObj<typeof SampleButton>;

export const Default: Story = {
  name: 'default',
};
