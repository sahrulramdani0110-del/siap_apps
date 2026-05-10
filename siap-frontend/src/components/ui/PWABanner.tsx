"use client"
import { Download, Wifi, WifiOff, X } from 'lucide-react'
import { usePWA } from '@/hooks/usePWA'
import { useState } from 'react'

export default function PWABanner() {
  const { isInstallable, isOffline, installApp } = usePWA()
  const [dismissed, setDismissed] = useState(false)

  return (
    <>
      {/* Offline indicator */}
      {isOffline && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 bg-ink text-white text-xs px-4 py-2 rounded-full shadow-lg">
          <WifiOff className="w-3.5 h-3.5" />
          Mode Offline — Data ditampilkan dari cache
        </div>
      )}

      {/* Install banner */}
      {isInstallable && !dismissed && (
        <div className="fixed bottom-4 right-4 z-50 card shadow-xl p-4 w-72 border-forest/20 border">
          <button onClick={() => setDismissed(true)}
            className="absolute top-3 right-3 text-ink-4 hover:text-ink">
            <X className="w-4 h-4" />
          </button>
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-forest-light rounded-xl flex items-center justify-center flex-shrink-0">
              <Download className="w-5 h-5 text-forest" />
            </div>
            <div>
              <div className="text-sm font-semibold text-ink mb-0.5">Install SIAP</div>
              <div className="text-xs text-ink-3 leading-relaxed">
                Pasang aplikasi untuk akses lebih cepat dan mode offline
              </div>
              <button onClick={installApp} className="btn-primary mt-3 text-xs py-1.5 px-3">
                Pasang Sekarang
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
