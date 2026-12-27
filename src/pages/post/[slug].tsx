import { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { PrismicRichText } from '@prismicio/react';
import type { RichTextField } from '@prismicio/types';
import { getPrismicClient } from '../../services/prismic';
import { shortDate } from '../../lib/date';
import styles from './post.module.scss';

interface Section {
  heading: string | { text?: string }[];
  body: Record<string, unknown>[];
}

interface Article {
  first_publication_date: string | null;
  data: {
    title: string;
    author: string;
    banner?: { url?: string; alt?: string };
    content: Section[];
  };
}

function headingText(heading: Section['heading']): string {
  return Array.isArray(heading) ? heading.map(part => part.text || '').join(' ') : heading || '';
}

export default function Post({ post }: { post: Article }): JSX.Element {
  const { isFallback } = useRouter();
  if (isFallback || !post) return <p className={styles.article} role="status">Carregando...</p>;

  const { title, author, banner, content = [] } = post.data;
  const text = content.map(section => [
    headingText(section.heading),
    ...(section.body || []).map(block => String(block.text || '')),
  ].join(' ')).join(' ');
  const minutes = Math.max(1, Math.ceil(text.trim().split(/\s+/).length / 200));

  return (
    <main>
      <Head><title>{title} | SpaceTraveling</title></Head>
      {banner?.url && <img className={styles.banner} src={banner.url} alt={banner.alt || ''} />}
      <article className={styles.article}>
        <h1>{title}</h1>
        <div className={styles.meta}>
          <time dateTime={post.first_publication_date || undefined}>{shortDate(post.first_publication_date)}</time>
          <span>{author}</span>
          <span>{minutes} min</span>
        </div>
        {content.map((section, index) => (
          <section key={index}>
            {section.heading && <h2>{headingText(section.heading)}</h2>}
            <PrismicRichText field={(section.body || []) as unknown as RichTextField} />
          </section>
        ))}
        <Link href="/"><a>Voltar aos artigos</a></Link>
      </article>
    </main>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const client = getPrismicClient({});
  const response = await client.getByType('post');
  return {
    paths: response.results.filter(item => !!item.uid).map(item => ({ params: { slug: item.uid } })),
    fallback: true,
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const client = getPrismicClient({});
  const response = await client.getByUID('post', String(params.slug));
  if (!response) return { notFound: true };
  return {
    props: { post: {
      uid: response.uid,
      first_publication_date: response.first_publication_date,
      data: response.data,
    } },
    revalidate: 120,
  };
};
