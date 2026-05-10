"use client"
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Loader2, User, Mail, Lock, Shield } from 'lucide-react'
import { useAuthStore } from '@/store/auth.store'
import toast from 'react-hot-toast'

const schema = z.object({
  nama_lengkap: z.string().min(3, 'Nama minimal 3 karakter'),
  email: z.string().email('Email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
  role: z.enum(['admin','tata_usaha','ustadz','santri']),
})
type FormData = z.infer<typeof schema>

export default function RegisterPage() {
  const router = useRouter()
  const { register: registerUser, isLoading } = useAuthStore()

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { role: 'santri' },
  })

  const onSubmit = async (data: FormData) => {
    try {
      await registerUser(data)
      toast.success('Akun berhasil dibuat!')
      router.push('/dashboard')
    } catch (err: any) {
      toast.error(err?.response?.data?.message ?? 'Registrasi gagal')
    }
  }

  return (
    <div className="min-h-screen bg-sand-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-gold rounded-xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-serif font-bold text-xl">S</span>
          </div>
          <h1 className="font-serif text-ink text-2xl font-semibold">Buat akun baru</h1>
          <p className="text-ink-3 text-sm mt-1">Isi data di bawah untuk mendaftar</p>
        </div>

        <div className="card p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="label">Nama Lengkap</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-4" />
                <input {...register('nama_lengkap')} placeholder="Ahmad Fauzi" className="input pl-10" />
              </div>
              {errors.nama_lengkap && <p className="text-red-500 text-xs mt-1">{errors.nama_lengkap.message}</p>}
            </div>

            <div>
              <label className="label">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-4" />
                <input {...register('email')} type="email" placeholder="nama@pesantren.id" className="input pl-10" />
              </div>
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label className="label">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-4" />
                <input {...register('password')} type="password" placeholder="Minimal 6 karakter" className="input pl-10" />
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
            </div>

            <div>
              <label className="label">Peran</label>
              <div className="relative">
                <Shield className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-4" />
                <select {...register('role')} className="input pl-10 appearance-none">
                  <option value="santri">Santri</option>
                  <option value="ustadz">Ustadz / Ustadzah</option>
                  <option value="tata_usaha">Tata Usaha</option>
                  <option value="admin">Administrator</option>
                </select>
              </div>
            </div>

            <button type="submit" disabled={isLoading} className="btn-primary w-full justify-center py-2.5 mt-2">
              {isLoading ? <><Loader2 className="w-4 h-4 animate-spin" />Mendaftar...</> : 'Daftar Sekarang'}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-ink-3 mt-4">
          Sudah punya akun?{' '}
          <Link href="/auth/login" className="text-forest hover:underline font-medium">Masuk</Link>
        </p>
      </div>
    </div>
  )
}
