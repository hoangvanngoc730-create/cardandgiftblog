/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'Card & Gift Blog',

  description: 'Gift guides for every occasion, personality-matched present ideas and card inspiration from Card & Gift Blog.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://cardandgiftblog.com',

  contactEmail: 'info@cardandgiftblog.com',

  categories: [
    {
      id: 'category-1',
      name: 'Top Gift Picks',
      slug: 'top-gifts',
      description: 'Our most-recommended gifts by occasion and recipient',
    },
    {
      id: 'category-2',
      name: 'Gift Guides',
      slug: 'gift-guides',
      description: 'Occasion-by-occasion gifting without the guesswork',
    },
    {
      id: 'category-3',
      name: 'Card Ideas',
      slug: 'card-ideas',
      description: 'Cards and stationery compared and rated',
    },
    {
      id: 'category-4',
      name: 'Budget Gifts',
      slug: 'budget-gifts',
      description: 'Gifts that look expensive but are not',
    },
    {
      id: 'category-5',
      name: 'Gift Comparisons',
      slug: 'gift-comparisons',
      description: 'Popular gift options compared head to head',
    },
  ],
};

/** 分类 slug → 展示名（文章卡片/标签等处避免直接显示 slug） */
export function categoryName(slug: string): string {
  const matched = siteConfig.categories.find(
    (c) => c.slug.toLowerCase() === String(slug).toLowerCase()
  );
  return matched ? matched.name : String(slug);
}
