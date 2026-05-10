export type Role = 'admin' | 'tata_usaha' | 'ustadz' | 'santri'
export type ArsipStatus = 'draft' | 'aktif' | 'arsip' | 'dihapus'
export type LevelAkses = 'publik' | 'terbatas' | 'privat'
export type NotifTipe = 'info' | 'warning' | 'success' | 'error'

export interface User {
  id: string; nama_lengkap: string; email: string
  role: Role; is_active: boolean; created_at: string
}
export interface Kategori {
  id: string; nama: string; kode: string; deskripsi?: string
  parent_id?: string; urutan: number; jumlah_arsip: number; children: Kategori[]
}
export interface FileArsip {
  id: string; arsip_id: string; nama_file: string
  mime_type: string; ukuran_bytes: number; uploaded_at: string
}
export interface Arsip {
  id: string; judul: string; nomor_arsip: string; kategori_id?: string
  kategori_nama?: string; kategori_kode?: string; uploader_id: string
  uploader_nama?: string; status: ArsipStatus; tanggal_dokumen?: string
  deskripsi?: string; tags: string[]; level_akses: LevelAkses
  jumlah_file?: number; files?: FileArsip[]; created_at: string; updated_at: string
}
export interface Notifikasi {
  id: string; judul: string; pesan: string; tipe: NotifTipe
  is_read: boolean; arsip_id?: string; arsip_judul?: string; created_at: string
}
export interface ApiResponse<T> {
  success: boolean; message: string; data: T
  meta?: { total: number; page: number; limit: number; total_pages: number; unread_count?: number }
}
export interface AuthTokens {
  access_token: string; refresh_token: string; expires_in: number; user: User
}
