"use client"
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import { useAuthStore } from '@/store/auth.store'

interface Props { children: React.ReactNode; title?: string }

export default function DashboardLayout({ children, title = 'Dashboard' }: Props) {
  const { isAuthenticated, fetchMe } = useAuthStore()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth/login')
      return
    }
    fetchMe().catch(() => router.push('/auth/login'))
  }, [isAuthenticated, fetchMe, router])

  if (!isAuthenticated) return null

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar title={title} />
        <main className="flex-1 p-6 bg-sand-100">{children}</main>
      </div>
    </div>
  )
}
