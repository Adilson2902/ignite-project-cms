import { getPrismicClient } from '../services/prismic';

export interface ArticleSummary {
  uid?: string;
  first_publication_date: string | null;
  data: { title: string; subtitle: string; author: string };
}

export interface ArticlePage {
  results: ArticleSummary[];
  next_page: string | null;
}

export async function getArticlePage(page: number): Promise<ArticlePage> {
  const client = getPrismicClient({});
  const response = await client.getByType('post', { page });

  // URLs de paginação do CMS podem incluir parâmetros privados.
  return {
    next_page: response.next_page ? '/api/articles?page=' + (page + 1) : null,
    results: response.results.filter(post => post.uid).map(post => ({
      uid: post.uid,
      first_publication_date: post.first_publication_date || null,
      data: {
        title: String(post.data.title || ''),
        subtitle: String(post.data.subtitle || ''),
        author: String(post.data.author || ''),
      },
    })),
  };
}
