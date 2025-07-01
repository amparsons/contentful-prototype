import type { Meta, StoryObj } from "@storybook/nextjs";
import Promo from '@/app/components/promo/promo';
import { PromoProps } from "@/app/types";

import { BLOCKS } from "@contentful/rich-text-types";
import type { Document } from "@contentful/rich-text-types";

const demoText: Document = {
  nodeType: BLOCKS.DOCUMENT,
  data: {},
  content: [
    {
      nodeType: BLOCKS.PARAGRAPH,
      data: {},
      content: [
        {
          nodeType: "text",
          value: "In a world overflowing with content, the brands that win aren’t just creating more — they deliver personalized, optimized experiences that drive engagement and impact. With Contentful, you have one place to create, personalize, and launch seamless omnichannel digital experiences — at the speed your business demands.",
          marks: [],
          data: {},
        },
      ],
    },
  ],
};

const meta: Meta<typeof Promo> = {
  title: "App/Components/Promo",
  component: Promo,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Promo>;

export const Default: Story = {
  args: {
      centre: true,
      title: "Welcome to Contentful",
      text: demoText,
      backgroundImage: {
          url: "/images/promo.jpg",
          id: "",
          fileName: "",
          description: ""
      },
      backgroundColour: "f0f0f0",
      textColour: "ffffff",
  } satisfies PromoProps,
};