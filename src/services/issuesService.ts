import { supabase } from '@/lib/supabase';
import type { Issue } from '@/mocks/issues';

// GET ALL ISSUES
export async function fetchIssues(): Promise<Issue[]> {
  const { data, error } = await supabase
    .from('issues')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Fetch error:', error.message);
    return [];
  }

  return data || [];
}

// TOGGLE STATUS (Pending → Fixed → Reopen → Pending)
export async function toggleIssueStatus(id: string, current: string) {
  let newStatus: 'Pending' | 'Fixed' | 'Reopen';

  if (current === 'Pending') newStatus = 'Fixed';
  else if (current === 'Fixed') newStatus = 'Reopen';
  else newStatus = 'Pending';

  const { error } = await supabase
    .from('issues')
    .update({ status: newStatus })
    .eq('id', id);

  if (error) {
    console.error('Toggle error:', error.message);
  }
}

// DELETE ISSUE (ADMIN ONLY - assumed protected by RLS)
export async function deleteIssue(id: string) {
  const { error } = await supabase
    .from('issues')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Delete error:', error.message);
  }
}

// CREATE ISSUE (user submit)
export async function createIssue(issue: any) {
  const { error } = await supabase
    .from('issues')
    .insert([issue]);

  if (error) console.error('Create error:', error.message);
}