"use client"
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { ArrowLeft, Loader2 } from 'lucide-react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import UploadDropzone from '@/components/arsip/UploadDropzone'
import api from '@/lib/api'
import type { Kategori } from '@/types'
import toast from 'react-hot-toast'

const schema = z.object({
  judul: z.string().min(3, 'Judul minimal 3 karakter'),
  kategori_id: z.string().optional(),
  tanggal_dokumen: z.string().optional(),
  deskripsi: z.string().optional(),
  level_akses: z.enum(['publik', 'terbatas', 'privat']),
  tags_raw: z.string().optional(),
})
type FormData = z.infer<typeof schema>

export default function ArsipBaruPage() {
  const router = useRouter()
  const [kategoris, setKategoris] = useState<Kategori[]>([])
  const [createdId, setCreatedId] = useState<string | null>(null)
  const [step, setStep] = useState<'info' | 'upload'>('info')

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { level_akses: 'terbatas' },
  })

  useEffect(() => {
    api.get('/kategori').then(({ data }) => {
      const flat: Kategori[] = []
      const flatten = (items: Kategori[]) => items.forEach(k => { flat.push(k); flatten(k.children ?? []) })
      flatten(data.data)
      setKategoris(flat)
    }).catch(() => {})
  }, [])

  const onSubmit = async (data: FormData) => {
    try {
      const tags = data.tags_raw?.split(',').map(t => t.trim()).filter(Boolean) ?? []
      const payload = { ...data, tags, tags_raw: undefined }
      const { data: res } = await api.post('/arsip', payload)
      setCreatedId(res.data.id)
      setStep('upload')
      toast.success(`Arsip dibuat: ${res.data.nomor_arsip}`)
    } catch (err: any) {
      toast.error(err?.response?.data?.message ?? 'Gagal membuat arsip')
    }
  }

  return (
    <DashboardLayout title="Arsip Baru">
      <div className="max-w-2xl mx-auto">
        {/* Back */}
        <button onClick={() => router.back()}
          className="flex items-center gap-1.5 text-sm text-ink-3 hover:text-ink mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Kembali
        </button>

        {/* Progress steps */}
        <div className="flex items-center gap-3 mb-8">
          {[{ key: 'info', label: '1. Informasi' }, { key: 'upload', label: '2. Upload File' }].map(s => (
            <div key={s.key} className={`flex items-center gap-2 text-sm font-medium transition-colors ${step === s.key ? 'text-forest' : 'text-ink-4'}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold border-2 transition-all ${step === s.key ? 'border-forest bg-forest text-white' : createdId && s.key === 'upload' ? 'border-forest' : 'border-sand-300'}`}>
                {s.key === 'info' ? '1' : '2'}
              </div>
              {s.label}
              {s.key === 'info' && <div className="w-12 h-px bg-sand-300 ml-2" />}
            </div>
          ))}
        </div>

        {step === 'info' ? (
          <form onSubmit={handleSubmit(onSubmit)} className="card p-6 space-y-5">
            <h2 className="font-serif text-ink text-lg font-semibold mb-1">Informasi Arsip</h2>

            <div>
              <label className="label">Judul Dokumen <span className="text-red-400">*</span></label>
              <input {...register('judul')} placeholder="cth: SK Kelulusan Santri 2024" className="input" />
              {errors.judul && <p className="text-red-500 text-xs mt-1">{errors.judul.message}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Kategori</label>
                <select {...register('kategori_id')} className="input">
                  <option value="">— Pilih Kategori —</option>
                  {kategoris.map(k => (
                    <option key={k.id} value={k.id}>
                      {k.parent_id ? '  ↳ ' : ''}{k.nama} ({k.kode})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">Tanggal Dokumen</label>
                <input {...register('tanggal_dokumen')} type="date" className="input" />
              </div>
            </div>

            <div>
              <label className="label">Deskripsi</label>
              <textarea {...register('deskripsi')} rows={3}
                placeholder="Keterangan singkat tentang dokumen ini…" className="input resize-none" />
            </div>

            <div>
              <label className="label">Tag / Kata Kunci</label>
              <input {...register('tags_raw')} placeholder="Pisahkan dengan koma: kelulusan, 2024, santri" className="input" />
              <p className="text-xs text-ink-4 mt-1">Pisahkan setiap tag dengan tanda koma</p>
            </div>

            <div>
              <label className="label">Hak Akses</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: 'publik', label: 'Publik', sub: 'Semua pengguna' },
                  { value: 'terbatas', label: 'Terbatas', sub: 'Yang diberi izin' },
                  { value: 'privat', label: 'Privat', sub: 'Hanya admin & uploader' },
                ].map(opt => (
                  <label key={opt.value}
                    className="border border-sand-300 rounded-lg p-3 cursor-pointer has-[:checked]:border-forest has-[:checked]:bg-forest-light transition-all">
                    <input type="radio" {...register('level_akses')} value={opt.value} className="sr-only" />
                    <div className="text-sm font-medium text-ink">{opt.label}</div>
                    <div className="text-xs text-ink-3 mt-0.5">{opt.sub}</div>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => router.back()} className="btn-secondary">Batal</button>
              <button type="submit" disabled={isSubmitting} className="btn-primary flex-1 justify-center">
                {isSubmitting ? <><Loader2 className="w-4 h-4 animate-spin" /> Menyimpan…</> : 'Simpan & Lanjut Upload →'}
              </button>
            </div>
          </form>
        ) : (
          <div className="card p-6">
            <h2 className="font-serif text-ink text-lg font-semibold mb-1">Upload File</h2>
            <p className="text-ink-3 text-sm mb-6">Upload satu atau lebih file untuk arsip ini</p>
            <UploadDropzone arsipId={createdId!} onUploadComplete={() => {
              setTimeout(() => router.push(`/arsip/${createdId}`), 800)
            }} />
            <div className="flex gap-3 mt-6">
              <button onClick={() => router.push(`/arsip/${createdId}`)} className="btn-secondary">
                Lewati, lihat arsip →
              </button>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
