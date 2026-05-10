import { useState, useCallback } from 'react'
import api from '@/lib/api'
import type { Arsip, ApiResponse } from '@/types'
import toast from 'react-hot-toast'

interface ListParams {
  page?: number
  limit?: number
  kategori_id?: string
  status?: string
  q?: string
  sort?: string
  order?: string
}

export function useArsip() {
  const [arsipList, setArsipList] = useState<Arsip[]>([])
  const [total, setTotal] = useState(0)
  const [isLoading, setIsLoading] = useState(false)

  const fetchArsip = useCallback(async (params: ListParams = {}) => {
    setIsLoading(true)
    try {
      const { data } = await api.get<ApiResponse<Arsip[]>>('/arsip', { params })
      setArsipList(data.data)
      setTotal(data.meta?.total ?? 0)
    } catch {
      toast.error('Gagal memuat daftar arsip')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const deleteArsip = useCallback(async (id: string) => {
    await api.delete(`/arsip/${id}`)
    setArsipList((prev) => prev.filter((a) => a.id !== id))
    toast.success('Arsip dipindahkan ke tempat sampah')
  }, [])

  const searchArsip = useCallback(async (q: string) => {
    if (!q.trim()) return
    setIsLoading(true)
    try {
      const { data } = await api.get<ApiResponse<Arsip[]>>('/arsip/search', { params: { q } })
      setArsipList(data.data)
      setTotal(data.data.length)
    } catch {
      toast.error('Pencarian gagal')
    } finally {
      setIsLoading(false)
    }
  }, [])

  return { arsipList, total, isLoading, fetchArsip, deleteArsip, searchArsip }
}
