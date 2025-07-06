import { Document } from '@contentful/rich-text-types';
export interface NavigationEntry {
  sys: {
    id: string;
  };
  title: string;
  slug: string;
}

export interface GetNavigationPagesResponse {
  pageCollection: {
    items: {
      sys: {
        id: string; 
      }
      title: string;
      slug: string;
    }[];
  };
}

export interface HeaderProps {
  logo: string;
  navigationEntries: NavigationEntry[];
}

export interface FooterProps {
  logo: string;
  navigationEntries: NavigationEntry[];
}

export interface Asset {
  id: string;
  url: string;
  fileName: string;
  description: string;
  width?: number;
  height?: number;
}

export interface PageBuilderBlock {
  __typename: string;
  bannerTitle?: string;
  bannerText?: string;
  bannerImage?: Asset;
  richTextEditor?: {
    json: Document;
  };
  leftAlign: boolean;
  slideCollection?: {
    items?: {
      title?: string;
      slug?: string;
      coverImage?: Asset;
      excerpt?: string;
      date?: string;
      author?: {
        name: string;
      }
    }[];
  };
  centreText: boolean;
  title?: string;
  backgroundColour?: string;
  backgroundImage?: Asset;
  textColour?: string;
}

export interface PageItem {
  title: string;
  slug: string;
  coverImage?: Asset;
  content?: {
    json: Document;
  };
  componentsCollection: {
    items: PageBuilderBlock[];
  };
}

export interface GetPageSingleResponse {
  pageCollection: {
    items: PageItem[];
  };
}


export interface ShopifyProductVariant {
  id: string;
  title: string;
  price: {
    amount: string;
    currencyCode: string;
  };
}

export interface ShopifyProductBase {
  id: string;
  title: string;
  handle: string;
  variants: {
    edges: {
      node: ShopifyProductVariant;
    }[];
  };
}
export interface GetShopifyProducts {
  products: {
    edges: {
      node: ShopifyProductBase;
    }[];
  };
}

export interface ShopifyProductWithMedia extends ShopifyProductBase {
  descriptionHtml: string;
  media: {
    edges: {
      node: {
        __typename: string;
        image?: {
          url: string;
          altText: string | null;
        };
      };
    }[];
  };
}

export interface GetShopifyProductByHandle {
  productByHandle: ShopifyProductWithMedia;
}

export interface ProductListProps {
  products: ShopifyProductBase[];
}

export interface GetPostSingleResponse {
  postCollection: {
    items: PageItem[];
  };
}

export interface HeroBannerProps {
  title: string;
  text: string;
  image: Asset | string;
}

export interface RichTextProps {
  text?: Document;
}

export interface Slide {
  title?: string;
  slug?: string;
  coverImage?: Asset;
  excerpt?: string;
  date?: string;
  author?: {
    name: string;
  }
}

export interface CarouselProps {
  alignLeft?: boolean;
  slides: Slide[];
}

export interface CardProps {
  title?: string;
  slug: string;
  coverImage?: Asset;
  excerpt?: string;
  date?: string;
  author?: {
    name: string;
  };
}

export interface PromoProps {
  title?: string;
  text?: Document;
  richTextEditor?: {
    json: Document;
  };
  backgroundColour?: string;
  backgroundImage?: Asset;
  textColour?: string;
  centre?: boolean;
}