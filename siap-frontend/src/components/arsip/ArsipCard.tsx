"use client"
import { FileText, Image, FileSpreadsheet, File, Eye, Download, Trash2, MoreHorizontal } from 'lucide-react'
import { useState } from 'react'
import Link from 'next/link'
import type { Arsip } from '@/types'
import { cn, formatDate, formatFileSize } from '@/lib/utils'

const FileIcon = ({ mime }: { mime?: string }) => {
  const cls = "w-5 h-5"
  if (!mime) return <File className={cn(cls, "text-ink-3")} />
  if (mime.includes('pdf')) return <FileText className={cn(cls, "text-red-500")} />
  if (mime.startsWith('image')) return <Image className={cn(cls, "text-blue-500")} />
  if (mime.includes('spreadsheet') || mime.includes('excel')) return <FileSpreadsheet className={cn(cls, "text-green-600")} />
  return <FileText className={cn(cls, "text-ink-3")} />
}

const StatusBadge = ({ status }: { status: string }) => {
  const map: Record<string, string> = {
    aktif: 'badge-aktif', draft: 'badge-draft', arsip: 'badge-arsip',
  }
  const label: Record<string, string> = { aktif: 'Aktif', draft: 'Draft', arsip: 'Diarsipkan' }
  return <span className={cn('badge', map[status] ?? 'badge-draft')}>{label[status] ?? status}</span>
}

interface Props {
  arsip: Arsip
  onDelete?: (id: string) => void
}

export default function ArsipCard({ arsip, onDelete }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="card flex items-center gap-4 px-4 py-3 hover:bg-sand-50 transition-colors group">
      {/* Icon */}
      <div className={cn(
        'w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0',
        arsip.kategori_kode === 'SK' ? 'bg-gold-light' :
        arsip.kategori_kode === 'IJ' ? 'bg-purple-50' :
        arsip.kategori_kode === 'DOK' ? 'bg-blue-50' : 'bg-forest-light'
      )}>
        <FileIcon mime={arsip.files?.[0]?.mime_type} />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <Link href={`/arsip/${arsip.id}`}
            className="text-sm font-medium text-ink hover:text-forest truncate">
            {arsip.judul}
          </Link>
        </div>
        <div className="flex items-center gap-2 mt-0.5 flex-wrap">
          <span className="text-xs text-ink-4 font-mono">{arsip.nomor_arsip}</span>
          {arsip.kategori_nama && (
            <span className="text-xs text-ink-3 px-1.5 py-0.5 bg-sand-200 rounded">{arsip.kategori_nama}</span>
          )}
          {arsip.tanggal_dokumen && (
            <span className="text-xs text-ink-4">{formatDate(arsip.tanggal_dokumen)}</span>
          )}
          {arsip.tags?.map(tag => (
            <span key={tag} className="text-[10px] text-forest bg-forest-light px-1.5 py-0.5 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Meta */}
      <div className="hidden md:flex items-center gap-3 flex-shrink-0">
        {arsip.jumlah_file !== undefined && (
          <span className="text-xs text-ink-4">{arsip.jumlah_file} file</span>
        )}
        <StatusBadge status={arsip.status} />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <Link href={`/arsip/${arsip.id}`}
          className="w-7 h-7 rounded flex items-center justify-center hover:bg-sand-200 text-ink-3">
          <Eye className="w-3.5 h-3.5" />
        </Link>
        <div className="relative">
          <button onClick={() => setMenuOpen(!menuOpen)}
            className="w-7 h-7 rounded flex items-center justify-center hover:bg-sand-200 text-ink-3">
            <MoreHorizontal className="w-3.5 h-3.5" />
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-8 card shadow-lg z-20 w-40 py-1">
              <Link href={`/arsip/${arsip.id}`}
                className="flex items-center gap-2 px-3 py-2 text-xs hover:bg-sand-100 text-ink-2">
                <Eye className="w-3.5 h-3.5" /> Lihat Detail
              </Link>
              {onDelete && (
                <button onClick={() => { onDelete(arsip.id); setMenuOpen(false) }}
                  className="flex items-center gap-2 px-3 py-2 text-xs hover:bg-red-50 text-red-600 w-full">
                  <Trash2 className="w-3.5 h-3.5" /> Hapus
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
