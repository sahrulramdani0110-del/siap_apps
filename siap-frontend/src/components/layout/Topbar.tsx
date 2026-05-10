"use client"
import { useState, useEffect } from 'react'
import { Bell, Search, X, CheckCheck } from 'lucide-react'
import { useNotifikasi } from '@/hooks/useNotifikasi'
import { cn, timeAgo } from '@/lib/utils'

interface TopbarProps { title: string }

export default function Topbar({ title }: TopbarProps) {
  const [open, setOpen] = useState(false)
  const { notifikasi, unreadCount, fetch, markRead, markAllRead } = useNotifikasi()

  useEffect(() => { fetch() }, [fetch])

  return (
    <header className="h-14 bg-sand-100 border-b border-sand-300 flex items-center px-6 gap-4 sticky top-0 z-30">
      <h1 className="font-serif text-ink text-lg font-semibold flex-1">{title}</h1>

      <div className="relative">
        <button onClick={() => setOpen(!open)}
          className="relative w-9 h-9 bg-white border border-sand-300 rounded-lg flex items-center justify-center hover:bg-sand-200 transition-colors">
          <Bell className="w-4 h-4 text-ink-2" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center border-2 border-sand-100">
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          )}
        </button>

        {open && (
          <div className="absolute right-0 top-11 w-80 card shadow-xl z-50">
            <div className="flex items-center justify-between px-4 py-3 border-b border-sand-200">
              <span className="font-medium text-ink text-sm">Notifikasi</span>
              <div className="flex gap-2">
                {unreadCount > 0 && (
                  <button onClick={markAllRead}
                    className="flex items-center gap-1 text-xs text-forest hover:underline">
                    <CheckCheck className="w-3 h-3" /> Baca semua
                  </button>
                )}
                <button onClick={() => setOpen(false)}><X className="w-4 h-4 text-ink-4" /></button>
              </div>
            </div>
            <div className="max-h-80 overflow-y-auto divide-y divide-sand-200">
              {notifikasi.length === 0 ? (
                <div className="py-8 text-center text-ink-4 text-sm">Tidak ada notifikasi</div>
              ) : notifikasi.map((n) => (
                <button key={n.id} onClick={() => markRead(n.id)}
                  className={cn('w-full text-left px-4 py-3 hover:bg-sand-100 transition-colors', !n.is_read && 'bg-forest-light/30')}>
                  <div className="flex items-start gap-2.5">
                    <div className={cn('w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0', n.is_read ? 'bg-sand-300' : 'bg-forest')} />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium text-ink">{n.judul}</div>
                      <div className="text-xs text-ink-3 mt-0.5 line-clamp-2">{n.pesan}</div>
                      <div className="text-[10px] text-ink-4 mt-1">{timeAgo(n.created_at)}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
