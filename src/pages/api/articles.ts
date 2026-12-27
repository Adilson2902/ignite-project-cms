import { NextApiRequest, NextApiResponse } from 'next';
import { getArticlePage } from '../../lib/articles';

export default async function articles(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).end();
  }
  const page = Number(req.query.page);
  if (!Number.isSafeInteger(page) || page < 1) return res.status(400).end();

  try {
    return res.status(200).json(await getArticlePage(page));
  } catch {
    return res.status(502).json({ error: 'Artigos indisponíveis.' });
  }
}
