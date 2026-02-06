import type { NextApiRequest, NextApiResponse } from 'next';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  process.env.SUPABASE_SERVICE_KEY || ''
);

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { userId, userEmail, conceptId, feedback } = req.body;

  if (!feedback || !feedback.trim()) {
    return res.status(400).json({ error: 'Feedback is required' });
  }

  try {
    const { error } = await supabase.from('feedback').insert({
      user_id: userId || null,
      user_email: userEmail || 'anonymous',
      concept_id: conceptId || 'general',
      feedback: feedback.trim(),
      created_at: new Date().toISOString()
    });

    if (error) {
      console.error('Feedback save error:', error);
      return res.status(500).json({ error: 'Failed to save feedback' });
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Feedback error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
