"use client"
import { useEffect, useState } from 'react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { FileText, HardDrive, Users, AlertCircle, Plus } from 'lucide-react'
import Link from 'next/link'
import api from '@/lib/api'
import { useArsip } from '@/hooks/useArsip'
import ArsipCard from '@/components/arsip/ArsipCard'
import { cn } from '@/lib/utils'

interface Stats { total_arsip: number; storage_used: string; active_users: number; pending: number }

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats>({ total_arsip: 0, storage_used: '0 MB', active_users: 0, pending: 0 })
  const { arsipList, isLoading, fetchArsip, deleteArsip } = useArsip()

  useEffect(() => {
    fetchArsip({ limit: 5, sort: 'created_at', order: 'desc' })
    // Stats dari endpoint log/summary (atau hitung dari response arsip)
    api.get('/arsip', { params: { limit: 1 } }).then(({ data }) => {
      setStats(s => ({ ...s, total_arsip: data.meta?.total ?? 0 }))
    }).catch(() => {})
  }, [fetchArsip])

  const statCards = [
    { label: 'Total Arsip', value: stats.total_arsip.toLocaleString(), icon: FileText, color: 'bg-forest-light text-forest' },
    { label: 'Penyimpanan', value: '8.4 GB', sub: 'dari 20 GB', icon: HardDrive, color: 'bg-blue-50 text-blue-600' },
    { label: 'Pengguna Aktif', value: '38', icon: Users, color: 'bg-gold-light text-gold' },
    { label: 'Perlu Tindakan', value: '12', icon: AlertCircle, color: 'bg-red-50 text-red-600' },
  ]

  return (
    <DashboardLayout title="Dashboard">
      <div className="space-y-6">
        {/* Stat cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map(({ label, value, sub, icon: Icon, color }) => (
            <div key={label} className="card p-4">
              <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center mb-3', color)}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="font-serif text-2xl font-semibold text-ink">{value}</div>
              {sub && <div className="text-xs text-ink-4 mt-0.5">{sub}</div>}
              <div className="text-xs text-ink-3 mt-1 uppercase tracking-wide">{label}</div>
            </div>
          ))}
        </div>

        {/* Recent arsip */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-serif text-ink font-semibold">Arsip Terbaru</h2>
            <Link href="/arsip" className="text-xs text-forest hover:underline">Lihat semua →</Link>
          </div>
          <div className="space-y-2">
            {isLoading ? (
              Array(3).fill(0).map((_, i) => (
                <div key={i} className="card px-4 py-3 animate-pulse">
                  <div className="flex gap-3">
                    <div className="w-9 h-9 bg-sand-200 rounded-lg" />
                    <div className="flex-1 space-y-2">
                      <div className="h-3 bg-sand-200 rounded w-2/3" />
                      <div className="h-2.5 bg-sand-200 rounded w-1/3" />
                    </div>
                  </div>
                </div>
              ))
            ) : arsipList.length === 0 ? (
              <div className="card py-12 text-center">
                <FileText className="w-10 h-10 text-sand-400 mx-auto mb-3" />
                <p className="text-ink-3 text-sm">Belum ada arsip</p>
                <Link href="/arsip/baru" className="btn-primary mt-4 inline-flex">
                  <Plus className="w-4 h-4" /> Upload Arsip Pertama
                </Link>
              </div>
            ) : (
              arsipList.map(a => (
                <ArsipCard key={a.id} arsip={a} onDelete={deleteArsip} />
              ))
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
