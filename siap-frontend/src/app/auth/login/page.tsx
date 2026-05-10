"use client"
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Eye, EyeOff, Lock, Mail, Loader2 } from 'lucide-react'
import { useAuthStore } from '@/store/auth.store'
import toast from 'react-hot-toast'

const schema = z.object({
  email: z.string().email('Email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
})
type FormData = z.infer<typeof schema>

export default function LoginPage() {
  const router = useRouter()
  const { login, isLoading } = useAuthStore()
  const [showPass, setShowPass] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    try {
      await login(data.email, data.password)
      toast.success('Selamat datang kembali!')
      router.push('/dashboard')
    } catch (err: any) {
      toast.error(err?.response?.data?.message ?? 'Login gagal')
    }
  }

  return (
    <div className="min-h-screen bg-ink flex">
      {/* Branding panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-ink flex-col justify-between p-12">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gold rounded-xl flex items-center justify-center">
            <span className="text-white font-serif font-bold text-lg">S</span>
          </div>
          <div>
            <div className="text-white font-serif font-semibold text-lg leading-tight">SIAP</div>
            <div className="text-white/40 text-xs uppercase tracking-widest">Sistem Arsip Pesantren</div>
          </div>
        </div>
        <div>
          <h1 className="font-serif text-white text-4xl font-semibold leading-tight mb-4">
            Kelola arsip pesantren<br />dengan mudah & aman
          </h1>
          <p className="text-white/50 text-sm leading-relaxed max-w-sm">
            Platform digital terpusat untuk menyimpan, mencari, dan mengelola seluruh dokumen pesantren dari berbagai perangkat.
          </p>
        </div>
        <div className="flex gap-8">
          {[['1.200+', 'Dokumen tersimpan'], ['3', 'Platform'], ['100%', 'Aman & terenkripsi']].map(([n, l]) => (
            <div key={l}>
              <div className="text-gold font-serif text-2xl font-semibold">{n}</div>
              <div className="text-white/40 text-xs mt-1">{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Form panel */}
      <div className="flex-1 flex items-center justify-center p-6 bg-sand-100">
        <div className="w-full max-w-sm">
          {/* Mobile brand */}
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <div className="w-9 h-9 bg-gold rounded-xl flex items-center justify-center">
              <span className="text-white font-serif font-bold">S</span>
            </div>
            <div className="font-serif font-semibold text-ink text-lg">SIAP</div>
          </div>

          <h2 className="font-serif text-ink text-2xl font-semibold mb-1">Masuk ke akun</h2>
          <p className="text-ink-3 text-sm mb-8">Masukkan email dan password Anda</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="label">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-4" />
                <input
                  {...register('email')}
                  type="email"
                  placeholder="nama@pesantren.id"
                  className="input pl-10"
                  autoComplete="email"
                />
              </div>
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label className="label">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-4" />
                <input
                  {...register('password')}
                  type={showPass ? 'text' : 'password'}
                  placeholder="••••••••"
                  className="input pl-10 pr-10"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-4 hover:text-ink-2"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
            </div>

            <button type="submit" disabled={isLoading} className="btn-primary w-full justify-center py-2.5 mt-2">
              {isLoading ? <><Loader2 className="w-4 h-4 animate-spin" />Memuat...</> : 'Masuk'}
            </button>
          </form>

          <p className="text-center text-xs text-ink-3 mt-6">
            Belum punya akun?{' '}
            <Link href="/auth/register" className="text-forest hover:underline font-medium">Daftar</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
