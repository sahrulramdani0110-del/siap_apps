"use client"
import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, X, CheckCircle, Loader2, File } from 'lucide-react'
import { cn, formatFileSize } from '@/lib/utils'
import api from '@/lib/api'
import toast from 'react-hot-toast'

interface UploadFile {
  file: File
  progress: number
  status: 'waiting' | 'uploading' | 'done' | 'error'
  error?: string
}

interface Props {
  arsipId: string
  onUploadComplete?: () => void
}

export default function UploadDropzone({ arsipId, onUploadComplete }: Props) {
  const [files, setFiles] = useState<UploadFile[]>([])

  const onDrop = useCallback((accepted: File[]) => {
    const newFiles = accepted.map(f => ({
      file: f, progress: 0, status: 'waiting' as const,
    }))
    setFiles(prev => [...prev, ...newFiles])
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'image/*': ['.jpg', '.jpeg', '.png', '.webp'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/vnd.ms-excel': ['.xls'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
    },
    maxSize: 52428800,
  })

  const uploadAll = async () => {
    for (let i = 0; i < files.length; i++) {
      if (files[i].status !== 'waiting') continue
      setFiles(prev => prev.map((f, idx) => idx === i ? { ...f, status: 'uploading' } : f))

      try {
        const formData = new FormData()
        formData.append('file', files[i].file)
        await api.post(`/arsip/${arsipId}/files`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
          onUploadProgress: (e) => {
            const progress = Math.round((e.loaded * 100) / (e.total ?? 1))
            setFiles(prev => prev.map((f, idx) => idx === i ? { ...f, progress } : f))
          },
        })
        setFiles(prev => prev.map((f, idx) => idx === i ? { ...f, status: 'done', progress: 100 } : f))
      } catch (err: any) {
        setFiles(prev => prev.map((f, idx) =>
          idx === i ? { ...f, status: 'error', error: err?.response?.data?.message ?? 'Upload gagal' } : f
        ))
        toast.error(`Gagal upload: ${files[i].file.name}`)
      }
    }
    onUploadComplete?.()
    toast.success('Upload selesai!')
  }

  const removeFile = (idx: number) =>
    setFiles(prev => prev.filter((_, i) => i !== idx))

  const hasWaiting = files.some(f => f.status === 'waiting')

  return (
    <div className="space-y-4">
      {/* Drop zone */}
      <div
        {...getRootProps()}
        className={cn(
          'border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all',
          isDragActive
            ? 'border-forest bg-forest-light'
            : 'border-sand-300 bg-sand-100 hover:border-sand-400 hover:bg-sand-200'
        )}
      >
        <input {...getInputProps()} />
        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-4 shadow-sm">
          <Upload className="w-5 h-5 text-ink-3" />
        </div>
        <p className="text-sm font-medium text-ink mb-1">
          {isDragActive ? 'Lepas file di sini' : 'Seret & lepas file di sini'}
        </p>
        <p className="text-xs text-ink-3 mb-3">atau klik untuk memilih dari komputer</p>
        <div className="flex gap-1.5 justify-center flex-wrap">
          {['PDF','DOCX','XLSX','JPG/PNG'].map(fmt => (
            <span key={fmt} className="text-[10px] bg-white px-2 py-0.5 rounded border border-sand-300 text-ink-3">
              {fmt}
            </span>
          ))}
          <span className="text-[10px] bg-white px-2 py-0.5 rounded border border-sand-300 text-ink-3">Max 50MB</span>
        </div>
      </div>

      {/* File list */}
      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((f, idx) => (
            <div key={idx} className="card px-3 py-2.5 flex items-center gap-3">
              <div className="w-8 h-8 bg-sand-200 rounded-lg flex items-center justify-center flex-shrink-0">
                <File className="w-4 h-4 text-ink-3" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-medium text-ink truncate">{f.file.name}</div>
                <div className="text-[10px] text-ink-4">{formatFileSize(f.file.size)}</div>
                {f.status === 'uploading' && (
                  <div className="mt-1.5 h-1 bg-sand-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-forest transition-all duration-300 rounded-full"
                      style={{ width: `${f.progress}%` }}
                    />
                  </div>
                )}
                {f.error && <div className="text-[10px] text-red-500 mt-0.5">{f.error}</div>}
              </div>
              <div className="flex-shrink-0">
                {f.status === 'waiting' && (
                  <button onClick={() => removeFile(idx)} className="text-ink-4 hover:text-red-500">
                    <X className="w-4 h-4" />
                  </button>
                )}
                {f.status === 'uploading' && <Loader2 className="w-4 h-4 text-forest animate-spin" />}
                {f.status === 'done' && <CheckCircle className="w-4 h-4 text-forest" />}
              </div>
            </div>
          ))}

          {hasWaiting && (
            <button onClick={uploadAll} className="btn-primary w-full justify-center">
              <Upload className="w-4 h-4" />
              Upload {files.filter(f => f.status === 'waiting').length} File
            </button>
          )}
        </div>
      )}
    </div>
  )
}
