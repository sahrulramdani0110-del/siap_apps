import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format, formatDistanceToNow } from 'date-fns'
import { id } from 'date-fns/locale'

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))

export const formatDate = (date: string | Date) =>
  format(new Date(date), 'dd MMMM yyyy', { locale: id })

export const formatDateTime = (date: string | Date) =>
  format(new Date(date), 'dd MMM yyyy, HH:mm', { locale: id })

export const timeAgo = (date: string | Date) =>
  formatDistanceToNow(new Date(date), { addSuffix: true, locale: id })

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`
}

export const getFileIcon = (mimeType: string): string => {
  if (mimeType === 'application/pdf') return 'pdf'
  if (mimeType.startsWith('image/')) return 'image'
  if (mimeType.includes('spreadsheet') || mimeType.includes('excel')) return 'xlsx'
  if (mimeType.includes('word') || mimeType.includes('document')) return 'docx'
  return 'file'
}

export const ROLE_LABEL: Record<string, string> = {
  admin: 'Administrator',
  tata_usaha: 'Tata Usaha',
  ustadz: 'Ustadz/Ustadzah',
  santri: 'Santri',
}

export const STATUS_LABEL: Record<string, string> = {
  draft: 'Draft', aktif: 'Aktif', arsip: 'Diarsipkan', dihapus: 'Dihapus',
}

export const AKSES_LABEL: Record<string, string> = {
  publik: 'Publik', terbatas: 'Terbatas', privat: 'Privat',
}
