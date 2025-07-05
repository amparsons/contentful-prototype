import type { Meta, StoryObj } from "@storybook/nextjs";
import HeroBanner from '@/app/components/heroBanner/heroBanner';
import { HeroBannerProps } from "@/app/types";

const meta: Meta<typeof HeroBanner> = {
  title: "Molecules/HeroBanner",
  component: HeroBanner,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof HeroBanner>;

export const Default: Story = {
  args: {
      title: "Welcome to Contentful",
      text: "Contentful is a headless CMS SaaS Platform",
      image: {
          url: "/images/banner-1280.jpg",
          id: "",
          fileName: "",
          description: "Hero banner graphic"
      }
  } satisfies HeroBannerProps,
};