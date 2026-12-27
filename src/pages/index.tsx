import { useState } from 'react';
import { GetStaticProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { getArticlePage, ArticlePage } from '../lib/articles';
import { shortDate } from '../lib/date';
import styles from './home.module.scss';

interface HomeProps {
  postsPagination: ArticlePage;
}

export default function Home({ postsPagination }: HomeProps): JSX.Element {
  const [posts, setPosts] = useState(postsPagination.results);
  const [next, setNext] = useState(postsPagination.next_page);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  async function more(): Promise<void> {
    if (!next || loading) return;
    setLoading(true);
    setMessage('');
    try {
      const response = await fetch(next);
      if (response.ok === false) throw new Error();
      const data: ArticlePage = await response.json();
      if (!Array.isArray(data.results)) throw new Error();
      const known = new Set(posts.map(post => post.uid));
      const added = data.results.filter(post => post.uid && !known.has(post.uid));
      setPosts(previous => [...previous, ...added]);
      setNext(data.next_page);
      setMessage(added.length === 1 ? '1 artigo adicionado.' : added.length + ' artigos adicionados.');
    } catch {
      setMessage('Não foi possível carregar mais artigos. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Head><title>Artigos | SpaceTraveling</title></Head>
      <main className={styles.container}>
        <h1>Últimos artigos</h1>
        {!posts.length && <p>Nenhum artigo publicado ainda.</p>}
        {posts.map(post => (
          <article key={post.uid}>
            <Link href={`/post/${post.uid}`}>
              <a>
                <h2>{post.data.title}</h2>
                <p>{post.data.subtitle}</p>
                <div className={styles.byline}>
                  <time dateTime={post.first_publication_date || undefined}>{shortDate(post.first_publication_date)}</time>
                  <span>{post.data.author}</span>
                </div>
              </a>
            </Link>
          </article>
        ))}
        <p role="status">{message}</p>
        {next && <button type="button" onClick={more} disabled={loading}>
          {loading ? 'Carregando…' : 'Carregar mais posts'}
        </button>}
      </main>
    </>
  );
}

export const getStaticProps: GetStaticProps<HomeProps> = async () => ({
  props: { postsPagination: await getArticlePage(1) },
  revalidate: 120,
});
