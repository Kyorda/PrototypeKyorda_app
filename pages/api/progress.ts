import type { NextApiRequest, NextApiResponse } from 'next';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  process.env.SUPABASE_SERVICE_KEY || ''
);

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const { userId } = req.query;
    
    if (!userId) {
      return res.status(400).json({ error: 'User ID required' });
    }

    try {
      const { data, error } = await supabase
        .from('user_progress')
        .select('*')
        .eq('user_id', userId);

      if (error) throw error;
      res.status(200).json({ progress: data || [] });
    } catch (error) {
      console.error('Progress fetch error:', error);
      res.status(500).json({ error: 'Failed to fetch progress' });
    }
  } else if (req.method === 'POST') {
    const { userId, conceptId, score, confidence, attempts, timeSpent, neededHelp } = req.body;

    if (!userId || !conceptId) {
      return res.status(400).json({ error: 'User ID and concept ID required' });
    }

    try {
      const { data, error } = await supabase
        .from('user_progress')
        .upsert({
          user_id: userId,
          concept_id: conceptId,
          completed: true,
          score: score || 0,
          confidence: confidence || 3,
          attempts: attempts || 1,
          time_spent_seconds: timeSpent || 0,
          needed_help: neededHelp || false,
          updated_at: new Date().toISOString()
        }, {
          onConflict: 'user_id,concept_id'
        });

      if (error) throw error;
      res.status(200).json({ success: true });
    } catch (error) {
      console.error('Progress save error:', error);
      res.status(500).json({ error: 'Failed to save progress' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
