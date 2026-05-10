"use client"
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  LayoutGrid, FileText, FolderOpen, Search,
  Users, Shield, Activity, Settings, LogOut, ChevronRight
} from 'lucide-react'
import { useAuthStore } from '@/store/auth.store'
import { cn, ROLE_LABEL } from '@/lib/utils'
import toast from 'react-hot-toast'

const navItems = [
  { href: '/dashboard', icon: LayoutGrid, label: 'Dashboard' },
  { href: '/arsip', icon: FileText, label: 'Semua Arsip' },
  { href: '/kategori', icon: FolderOpen, label: 'Kategori' },
  { href: '/search', icon: Search, label: 'Cari Dokumen' },
]
const adminItems = [
  { href: '/pengguna', icon: Users, label: 'Pengguna' },
  { href: '/akses', icon: Shield, label: 'Hak Akses' },
  { href: '/log', icon: Activity, label: 'Log Aktivitas' },
]

export default function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout } = useAuthStore()

  const handleLogout = async () => {
    await logout()
    toast.success('Sampai jumpa!')
    router.push('/auth/login')
  }

  const isAdmin = user?.role === 'admin' || user?.role === 'tata_usaha'
  const initials = user?.nama_lengkap?.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase() ?? 'U'

  return (
    <aside className="w-56 bg-ink flex flex-col h-screen sticky top-0 flex-shrink-0">
      {/* Brand */}
      <div className="px-4 py-5 border-b border-white/8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gold rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-white font-serif font-bold text-sm">S</span>
          </div>
          <div>
            <div className="text-white font-serif font-semibold text-sm leading-tight">SIAP</div>
            <div className="text-white/40 text-[10px] uppercase tracking-widest">Arsip Pesantren</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
        <p className="px-2 pt-2 pb-1 text-[10px] text-white/30 uppercase tracking-widest font-medium">Utama</p>
        {navItems.map(({ href, icon: Icon, label }) => (
          <Link key={href} href={href}
            className={cn(
              'flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all',
              pathname === href || pathname.startsWith(href + '/')
                ? 'bg-gold text-white'
                : 'text-white/60 hover:text-white hover:bg-white/6'
            )}>
            <Icon className="w-4 h-4 flex-shrink-0" />
            {label}
          </Link>
        ))}

        {isAdmin && (
          <>
            <p className="px-2 pt-4 pb-1 text-[10px] text-white/30 uppercase tracking-widest font-medium">Manajemen</p>
            {adminItems.map(({ href, icon: Icon, label }) => (
              <Link key={href} href={href}
                className={cn(
                  'flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all',
                  pathname === href
                    ? 'bg-gold text-white'
                    : 'text-white/60 hover:text-white hover:bg-white/6'
                )}>
                <Icon className="w-4 h-4 flex-shrink-0" />
                {label}
              </Link>
            ))}
          </>
        )}

        <p className="px-2 pt-4 pb-1 text-[10px] text-white/30 uppercase tracking-widest font-medium">Sistem</p>
        <Link href="/pengaturan"
          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/6 transition-all">
          <Settings className="w-4 h-4" /> Pengaturan
        </Link>
      </nav>

      {/* User */}
      <div className="px-2 py-3 border-t border-white/8">
        <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg">
          <div className="w-7 h-7 bg-gold rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-white text-xs font-semibold">{initials}</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-white text-xs font-medium truncate">{user?.nama_lengkap}</div>
            <div className="text-white/35 text-[10px]">{ROLE_LABEL[user?.role ?? ''] ?? user?.role}</div>
          </div>
        </div>
        <button onClick={handleLogout}
          className="flex items-center gap-2.5 px-3 py-2 w-full rounded-lg text-sm text-white/50 hover:text-white hover:bg-white/6 transition-all mt-0.5">
          <LogOut className="w-4 h-4" /> Keluar
        </button>
      </div>
    </aside>
  )
}
