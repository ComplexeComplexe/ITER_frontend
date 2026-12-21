import type { Metadata } from 'next';
import articles from '@/lib/content/remup-articles.json';
import { BLOG_ILLUSTRATIONS } from '@/lib/blog-illustrations';
import { estimateReadMinutes } from '@/lib/blog-read-time';
import { extractToc, injectHeadingIds } from '@/lib/blog-toc';
import { transformArticleHtml } from '@/lib/blog-html-transform';
import BlogPostPageRefonte from './BlogPostPageRefonte';

export type RemupSlug = keyof typeof articles;

export function remupMetadata(slug: RemupSlug): Metadata {
  const post = articles[slug];
  const url = `https://www.iteradvisors.com/ressources/blog/${slug}`;
  const image = BLOG_ILLUSTRATIONS[slug];
  const images = [{ url: image.src, width: 1200, height: 630, alt: image.alt }];
  return {
    ...post.meta,
    alternates: { canonical: url, languages: { fr: url, 'x-default': url } },
    robots: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
    openGraph: { ...post.meta, type: 'article', url, locale: 'fr_FR', siteName: 'Iter Advisors', publishedTime: post.publishedDate, modifiedTime: post.updatedDate, images },
    twitter: { card: 'summary_large_image', ...post.meta, images },
  };
}

export default function RemupArticlePage({ slug }: { slug: RemupSlug }) {
  const post = articles[slug];
  const content = injectHeadingIds(post.htmlContent);
  const html = transformArticleHtml(content);
  return <BlogPostPageRefonte
    locale="fr" slug={slug} breadcrumbs={post.breadcrumbs} category={post.category}
    title={post.h1} dek={post.meta.description}
    author={{ name: 'Eliott Godet', url: 'https://remup.fr/equipe/eliott-godet/', jobTitle: 'Cofondateur de RemUp · contribution invitée' }}
    readingTime={estimateReadMinutes(post.htmlContent)} datePublished={post.publishedDate} dateModified={post.updatedDate}
    toc={extractToc(content)} metaDescription={post.meta.description}
    faqItems={html.faqs.map(item => ({ question: item.question, answer: item.answer }))}
    relatedArticles={Object.entries(articles).filter(([key]) => key !== slug).map(([key, article]) => ({ url: `/ressources/blog/${key}`, title: article.h1, category: article.category }))}
  ><div dangerouslySetInnerHTML={{ __html: html.html }} /></BlogPostPageRefonte>;
}
