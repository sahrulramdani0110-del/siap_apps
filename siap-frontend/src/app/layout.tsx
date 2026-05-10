import type { Metadata, Viewport } from 'next'
import { DM_Sans, Lora } from 'next/font/google'
import { Toaster } from 'react-hot-toast'
import './globals.css'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })
const lora = Lora({ subsets: ['latin'], variable: '--font-lora' })

export const metadata: Metadata = {
  title: 'SIAP — Sistem Informasi Arsip Pesantren',
  description: 'Platform digital pengelolaan arsip pesantren yang modern dan aman',
  manifest: '/manifest.json',
  appleWebApp: { capable: true, statusBarStyle: 'default', title: 'SIAP' },
  icons: { icon: '/icons/icon-192.png', apple: '/icons/icon-192.png' },
}

export const viewport: Viewport = {
  themeColor: '#1C1A14',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className={`${dmSans.variable} ${lora.variable} font-sans antialiased bg-sand-100`}>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: { fontFamily: 'var(--font-dm-sans)', fontSize: '13px', borderRadius: '8px' },
            success: { iconTheme: { primary: '#2D5016', secondary: '#E8F0DC' } },
          }}
        />
      </body>
    </html>
  )
}
