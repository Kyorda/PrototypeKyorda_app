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

  const { adminKey } = req.body;
  
  if (adminKey !== process.env.ADMIN_SECRET_KEY) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    // Get all users
    const { data: users, error: usersError } = await supabase
      .from('users')
      .select('id, email, created_at');
    
    if (usersError) throw usersError;

    // Get all progress records
    const { data: progress, error: progressError } = await supabase
      .from('user_progress')
      .select('*');
    
    if (progressError) throw progressError;

    // Calculate analytics
    const totalStudents = users?.length || 0;
    const totalCompletions = progress?.filter(p => p.completed).length || 0;

    // Concept stats
    const conceptStats: Record<string, any> = {};
    const conceptGroups: Record<string, any[]> = {};
    
    progress?.forEach(p => {
      if (!conceptGroups[p.concept_id]) {
        conceptGroups[p.concept_id] = [];
      }
      conceptGroups[p.concept_id].push(p);
    });

    Object.entries(conceptGroups).forEach(([conceptId, records]) => {
      const completed = records.filter(r => r.completed);
      conceptStats[conceptId] = {
        completions: completed.length,
        avgScore: completed.length > 0 ? Math.round(completed.reduce((sum, r) => sum + (r.score || 0), 0) / completed.length) : 0,
        avgConfidence: completed.length > 0 ? (completed.reduce((sum, r) => sum + (r.confidence || 3), 0) / completed.length).toFixed(1) : '3.0',
        avgAttempts: completed.length > 0 ? (completed.reduce((sum, r) => sum + (r.attempts || 1), 0) / completed.length).toFixed(1) : '1.0',
        needHelpRate: completed.length > 0 ? Math.round((completed.filter(r => r.needed_help).length / completed.length) * 100) : 0,
        avgTimeSeconds: completed.length > 0 ? Math.round(completed.reduce((sum, r) => sum + (r.time_spent_seconds || 0), 0) / completed.length) : 0
      };
    });

    // Student progress
    const studentProgress: Record<string, any> = {};
    users?.forEach(user => {
      const userRecords = progress?.filter(p => p.user_id === user.id && p.completed) || [];
      studentProgress[user.id] = {
        email: user.email,
        conceptsCompleted: userRecords.length,
        avgScore: userRecords.length > 0 ? Math.round(userRecords.reduce((sum, r) => sum + (r.score || 0), 0) / userRecords.length) : 0,
        avgConfidence: userRecords.length > 0 ? (userRecords.reduce((sum, r) => sum + (r.confidence || 3), 0) / userRecords.length).toFixed(1) : '0',
        lastActive: userRecords.length > 0 ? userRecords.sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())[0].updated_at : user.created_at
      };
    });

    // Identify struggling concepts (low score, high help rate, or low confidence)
    const strugglingConcepts = Object.entries(conceptStats)
      .filter(([_, stats]) => stats.completions > 0 && (stats.avgScore < 70 || stats.needHelpRate > 30 || parseFloat(stats.avgConfidence) < 3))
      .map(([id]) => id);

    // Fetch feedback
    const { data: feedback, error: feedbackError } = await supabase
      .from('feedback')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);
    
    if (feedbackError) {
      console.error('Feedback fetch error:', feedbackError);
    }

    res.status(200).json({
      totalStudents,
      totalCompletions,
      conceptStats,
      studentProgress,
      strugglingConcepts,
      feedback: feedback || []
    });
  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
}
