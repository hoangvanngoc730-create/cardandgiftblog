/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'Card & Gift Blog',

  description: 'Gift guides for every occasion, personality-matched present ideas and card inspiration from Card & Gift Blog.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://cardandgiftblog.com',

  contactEmail: 'contact@example.com',

  categories: [
    {
      id: 'category-1',
      name: 'Top Gift Picks',
      slug: 'top-gifts',
      description: 'Top Gift Picks articles and buying advice',
    },
    {
      id: 'category-2',
      name: 'Gift Guides by Occasion',
      slug: 'gift-guides',
      description: 'Gift Guides by Occasion articles and buying advice',
    },
    {
      id: 'category-3',
      name: 'Card & Wrap Ideas',
      slug: 'card-ideas',
      description: 'Card & Wrap Ideas articles and buying advice',
    },
  ],
};
