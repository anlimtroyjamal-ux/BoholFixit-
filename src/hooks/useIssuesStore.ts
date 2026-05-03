import { supabase } from '@/lib/supabase'
import { useState, useEffect, useCallback } from 'react'
import type { Issue } from '@/mocks/issues'

/* -----------------------------
   EVENT SYSTEM (SYNC ALL PAGES)
----------------------------- */

const EVENT_KEY = 'bohol_issues_updated'

export function broadcastIssuesUpdate() {
  window.dispatchEvent(new Event(EVENT_KEY))
}

/* -----------------------------
   LOAD ALL ISSUES
----------------------------- */

export async function loadAllIssues(): Promise<Issue[]> {
  const { data, error } = await supabase
    .from('issues')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Supabase fetch error:', error)
    return []
  }

  return (data || []).map((i: any) => ({
    id: i.id,
    title: i.title,
    category: i.category,
    status: i.status,
    barangay: i.barangay,
    reporter: i.reporter,
    date: i.created_at?.split('T')[0] ?? '',
    description: i.description,
    photo: i.photo,
    latitude: i.latitude,
    longitude: i.longitude,
  }))
}

/* -----------------------------
   ADD ISSUE (USER)
----------------------------- */

export async function addIssue(issue: Issue) {
  const { error } = await supabase.from('issues').insert({
    title: issue.title,
    category: issue.category,
    status: 'Pending',
    barangay: issue.barangay,
    reporter: issue.reporter,
    description: issue.description,
    photo: issue.photo,
    latitude: issue.latitude,
    longitude: issue.longitude,
    created_at: new Date().toISOString(),
  })

  if (error) {
    console.error('Insert error:', error)
    return
  }

  broadcastIssuesUpdate()
}

/* -----------------------------
   DELETE ISSUE (ADMIN ONLY)
----------------------------- */

export async function deleteIssue(id?: string) {
  if (!id) return

  const { error } = await supabase
    .from('issues')
    .delete()
    .eq('id', id)

  if (error) {
    console.error('Delete error:', error)
    return
  }

  broadcastIssuesUpdate()
}

/* -----------------------------
   TOGGLE STATUS (ADMIN)
----------------------------- */

export async function toggleIssueStatus(
  id?: string,
  currentStatus?: string
) {
  if (!id || !currentStatus) return

  const nextStatus =
    currentStatus === 'Pending' ? 'Fixed' : 'Pending'

  const { error } = await supabase
    .from('issues')
    .update({ status: nextStatus })
    .eq('id', id)

  if (error) {
    console.error('Update error:', error)
    return
  }

  broadcastIssuesUpdate()
}

/* -----------------------------
   GLOBAL STORE (ALL PAGES)
----------------------------- */

export function useIssuesStore() {
  const [issues, setIssues] = useState<Issue[]>([])
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    setLoading(true)
    const data = await loadAllIssues()
    setIssues(data)
    setLoading(false)
  }, [])

  useEffect(() => {
    refresh()

    const handler = () => refresh()
    window.addEventListener(EVENT_KEY, handler)

    return () => {
      window.removeEventListener(EVENT_KEY, handler)
    }
  }, [refresh])

  return { issues, loading, refresh }
}