/**
 * User stats for dashboard: download count, AI generation count.
 * Stored in Firestore at users/{uid}/stats/counts
 */
import { useState, useEffect, useCallback } from 'react'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { db } from '../lib/firebase'

const DEFAULT_STATS = { downloadCount: 0, aiGenerationCount: 0 }

export function useUserStats(uid) {
  const [stats, setStats] = useState(DEFAULT_STATS)
  const [loading, setLoading] = useState(true)

  const fetchStats = useCallback(async () => {
    if (!uid || !db) {
      setStats(DEFAULT_STATS)
      setLoading(false)
      return
    }
    setLoading(true)
    try {
      const ref = doc(db, 'users', uid, 'stats', 'counts')
      const snap = await getDoc(ref)
      const data = snap.exists() ? snap.data() : {}
      setStats({
        downloadCount: data.downloadCount ?? 0,
        aiGenerationCount: data.aiGenerationCount ?? 0,
      })
    } catch (err) {
      console.error('[useUserStats]', err)
      setStats(DEFAULT_STATS)
    } finally {
      setLoading(false)
    }
  }, [uid])

  useEffect(() => {
    fetchStats()
  }, [fetchStats])

  const incrementDownload = useCallback(async () => {
    if (!uid || !db) return
    const ref = doc(db, 'users', uid, 'stats', 'counts')
    try {
      const snap = await getDoc(ref)
      const current = snap.exists() ? snap.data() : {}
      const next = (current.downloadCount ?? 0) + 1
      await setDoc(ref, { ...current, downloadCount: next }, { merge: true })
      setStats((s) => ({ ...s, downloadCount: next }))
    } catch (err) {
      console.error('[useUserStats] incrementDownload', err)
    }
  }, [uid])

  const incrementAiGeneration = useCallback(async () => {
    if (!uid || !db) return
    const ref = doc(db, 'users', uid, 'stats', 'counts')
    try {
      const snap = await getDoc(ref)
      const current = snap.exists() ? snap.data() : {}
      const next = (current.aiGenerationCount ?? 0) + 1
      await setDoc(ref, { ...current, aiGenerationCount: next }, { merge: true })
      setStats((s) => ({ ...s, aiGenerationCount: next }))
    } catch (err) {
      console.error('[useUserStats] incrementAiGeneration', err)
    }
  }, [uid])

  return { stats, loading, fetchStats, incrementDownload, incrementAiGeneration }
}
