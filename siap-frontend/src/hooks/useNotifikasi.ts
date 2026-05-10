import { useState, useCallback } from 'react'
import api from '@/lib/api'
import type { Notifikasi } from '@/types'

export function useNotifikasi() {
  const [notifikasi, setNotifikasi] = useState<Notifikasi[]>([])
  const [unreadCount, setUnreadCount] = useState(0)

  const fetch = useCallback(async () => {
    try {
      const { data } = await api.get('/notifikasi')
      setNotifikasi(data.data)
      setUnreadCount(data.meta?.unread_count ?? 0)
    } catch {}
  }, [])

  const markRead = useCallback(async (id: string) => {
    await api.patch(`/notifikasi/${id}/read`)
    setNotifikasi((prev) => prev.map((n) => n.id === id ? { ...n, is_read: true } : n))
    setUnreadCount((c) => Math.max(0, c - 1))
  }, [])

  const markAllRead = useCallback(async () => {
    await api.patch('/notifikasi/read-all')
    setNotifikasi((prev) => prev.map((n) => ({ ...n, is_read: true })))
    setUnreadCount(0)
  }, [])

  return { notifikasi, unreadCount, fetch, markRead, markAllRead }
}
