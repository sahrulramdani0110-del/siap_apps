"use client"
import { useEffect, useState, useCallback } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import DashboardLayout from '@/components/layout/DashboardLayout'
import ArsipCard from '@/components/arsip/ArsipCard'
import { Search, Plus, Filter, SlidersHorizontal, ChevronLeft, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { useArsip } from '@/hooks/useArsip'
import { cn } from '@/lib/utils'
import api from '@/lib/api'
import type { Kategori } from '@/types'

const STATUS_OPTS = [
  { value: '', label: 'Semua Status' },
  { value: 'aktif', label: 'Aktif' },
  { value: 'draft', label: 'Draft' },
  { value: 'arsip', label: 'Diarsipkan' },
]

export default function ArsipPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { arsipList, total, isLoading, fetchArsip, deleteArsip, searchArsip } = useArsip()

  const [page, setPage] = useState(1)
  const [q, setQ] = useState(searchParams.get('q') ?? '')
  const [kategoriId, setKategoriId] = useState('')
  const [status, setStatus] = useState('')
  const [kategoris, setKategoris] = useState<Kategori[]>([])
  const limit = 20

  useEffect(() => {
    api.get('/kategori').then(({ data }) => {
      const flat: Kategori[] = []
      const flatten = (items: Kategori[]) => items.forEach(k => { flat.push(k); flatten(k.children ?? []) })
      flatten(data.data)
      setKategoris(flat)
    }).catch(() => {})
  }, [])

  const load = useCallback(() => {
    if (q.trim()) {
      searchArsip(q)
    } else {
      fetchArsip({ page, limit, kategori_id: kategoriId || undefined, status: status || undefined })
    }
  }, [q, page, limit, kategoriId, status, fetchArsip, searchArsip])

  useEffect(() => { load() }, [load])

  const totalPages = Math.ceil(total / limit)

  return (
    <DashboardLayout title="Manajemen Arsip">
      <div className="space-y-4">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-4" />
            <input
              value={q}
              onChange={e => { setQ(e.target.value); setPage(1) }}
              placeholder="Cari judul, nomor arsip, tag…"
              className="input pl-9"
            />
          </div>
          <select value={kategoriId} onChange={e => { setKategoriId(e.target.value); setPage(1) }}
            className="input w-auto">
            <option value="">Semua Kategori</option>
            {kategoris.map(k => (
              <option key={k.id} value={k.id}>
                {k.parent_id ? '  ↳ ' : ''}{k.nama}
              </option>
            ))}
          </select>
          <select value={status} onChange={e => { setStatus(e.target.value); setPage(1) }}
            className="input w-auto">
            {STATUS_OPTS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <Link href="/arsip/baru" className="btn-primary flex-shrink-0">
            <Plus className="w-4 h-4" /> Arsip Baru
          </Link>
        </div>

        {/* Count */}
        <div className="text-xs text-ink-4">
          {isLoading ? 'Memuat…' : `Menampilkan ${arsipList.length} dari ${total.toLocaleString()} arsip`}
        </div>

        {/* List */}
        <div className="space-y-2">
          {isLoading ? (
            Array(5).fill(0).map((_, i) => (
              <div key={i} className="card px-4 py-3 animate-pulse">
                <div className="flex gap-3">
                  <div className="w-9 h-9 bg-sand-200 rounded-lg" />
                  <div className="flex-1 space-y-2 py-1">
                    <div className="h-3 bg-sand-200 rounded w-3/4" />
                    <div className="h-2.5 bg-sand-200 rounded w-1/2" />
                  </div>
                </div>
              </div>
            ))
          ) : arsipList.length === 0 ? (
            <div className="card py-16 text-center">
              <Search className="w-10 h-10 text-sand-400 mx-auto mb-3" />
              <p className="text-ink-3 text-sm font-medium">Tidak ada arsip ditemukan</p>
              <p className="text-ink-4 text-xs mt-1">Coba ubah filter pencarian</p>
            </div>
          ) : (
            arsipList.map(a => <ArsipCard key={a.id} arsip={a} onDelete={deleteArsip} />)
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 pt-2">
            <button onClick={() => setPage(p => Math.max(1, p-1))} disabled={page === 1}
              className="w-8 h-8 rounded border border-sand-300 flex items-center justify-center hover:bg-sand-200 disabled:opacity-40">
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const p = Math.max(1, Math.min(totalPages - 4, page - 2)) + i
              return (
                <button key={p} onClick={() => setPage(p)}
                  className={cn('w-8 h-8 rounded text-sm border',
                    p === page ? 'bg-ink text-white border-ink' : 'border-sand-300 hover:bg-sand-200')}>
                  {p}
                </button>
              )
            })}
            <button onClick={() => setPage(p => Math.min(totalPages, p+1))} disabled={page === totalPages}
              className="w-8 h-8 rounded border border-sand-300 flex items-center justify-center hover:bg-sand-200 disabled:opacity-40">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
