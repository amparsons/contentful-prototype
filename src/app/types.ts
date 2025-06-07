export interface NavigationEntry {
  sys: {
    id: string;
  };
  title: string;
  slug: string;
}

export interface GetNavigationPagesResponse {
  pageCollection: {
    sys: {
     id: string; 
    }
    items: {
      title: string;
      slug: string;
    }[];
  };
}

export interface HeaderProps {
  logo: string;
  navigationEntries: NavigationEntry[];
}
