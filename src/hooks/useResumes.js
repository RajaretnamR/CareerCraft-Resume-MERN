/**
 * Firestore CRUD for user resumes.
 * Collection: users/{uid}/resumes/{resumeId}
 */
import { useState, useEffect, useCallback } from 'react'
import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from '../lib/firebase'

function resumeConverter() {
  return {
    toFirestore(data) {
      const { id, ...rest } = data
      return { ...rest, updatedAt: serverTimestamp() }
    },
    fromFirestore(snap) {
      return { id: snap.id, ...snap.data(), createdAt: snap.data().createdAt?.toDate?.(), updatedAt: snap.data().updatedAt?.toDate?.() }
    },
  }
}

export function useResumes(uid) {
  const [resumes, setResumes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchResumes = useCallback(async () => {
    if (!uid || !db) {
      setLoading(false)
      setResumes([])
      return
    }
    setLoading(true)
    setError(null)
    try {
      const resumesRef = collection(db, 'users', uid, 'resumes')
      const q = query(resumesRef, orderBy('updatedAt', 'desc'))
      const snap = await getDocs(q)
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data(), createdAt: d.data().createdAt?.toDate?.(), updatedAt: d.data().updatedAt?.toDate?.() }))
      setResumes(list)
      console.log('[useResumes] Fetched', list.length, 'resumes')
    } catch (err) {
      console.error('[useResumes]', err)
      setError(err.message)
      setResumes([])
    } finally {
      setLoading(false)
    }
  }, [uid])

  useEffect(() => {
    fetchResumes()
  }, [fetchResumes])

  const getResume = useCallback(
    async (resumeId) => {
      if (!uid || !db || !resumeId) return null
      const ref = doc(db, 'users', uid, 'resumes', resumeId)
      const snap = await getDoc(ref)
      if (!snap.exists()) return null
      return { id: snap.id, ...snap.data(), createdAt: snap.data().createdAt?.toDate?.(), updatedAt: snap.data().updatedAt?.toDate?.() }
    },
    [uid]
  )

  const createResume = useCallback(
    async (initialData = {}) => {
      if (!uid || !db) throw new Error('Not authenticated')
      const ref = doc(collection(db, 'users', uid, 'resumes'))
      const payload = {
        title: initialData.title || 'Untitled Resume',
        personalInfo: initialData.personalInfo || {},
        experience: initialData.experience || [],
        education: initialData.education || [],
        skills: initialData.skills || [],
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      }
      await setDoc(ref, payload)
      console.log('[useResumes] Created', ref.id)
      await fetchResumes()
      return ref.id
    },
    [uid, fetchResumes]
  )

  const saveResume = useCallback(
    async (resumeId, data) => {
      if (!uid || !db) throw new Error('Not authenticated')
      const ref = doc(db, 'users', uid, 'resumes', resumeId)
      const payload = {
        ...data,
        updatedAt: serverTimestamp(),
      }
      await setDoc(ref, payload, { merge: true })
      console.log('[useResumes] Saved', resumeId)
      await fetchResumes()
    },
    [uid, fetchResumes]
  )

  const deleteResume = useCallback(
    async (resumeId) => {
      if (!uid || !db) throw new Error('Not authenticated')
      await deleteDoc(doc(db, 'users', uid, 'resumes', resumeId))
      console.log('[useResumes] Deleted', resumeId)
      await fetchResumes()
    },
    [uid, fetchResumes]
  )

  return { resumes, loading, error, fetchResumes, getResume, createResume, saveResume, deleteResume }
}
