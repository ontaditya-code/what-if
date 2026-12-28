// Vercel runs this file for /api/simulate.

import { simulate } from '../lib/simulate.js';

export const config = { maxDuration: 60 };

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  const visitor = String(req.headers['x-forwarded-for'] ?? 'unknown').split(',')[0].trim();
  const { status, body } = await simulate(req.body, visitor);
  return res.status(status).json(body);
}
