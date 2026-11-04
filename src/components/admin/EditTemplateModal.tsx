'use client'

import { useState, useEffect } from 'react'
import { X, Upload } from 'lucide-react'
import ImageCropper from '@/components/dashboard/ImageCropper' // Sesuaikan path-nya jika beda

export default function EditTemplateModal({ isOpen, onClose, template, onSave }: any) {
    const [basic, setBasic] = useState(0)
    const [premium, setPremium] = useState(0)
    const [vip, setVip] = useState(0)
    const [isActive, setIsActive] = useState(true)
    const [thumbnailUrl, setThumbnailUrl] = useState('')
    const [oldThumbnailUrl, setOldThumbnailUrl] = useState('')
    const [loading, setLoading] = useState(false)
    const [category, setCategory] = useState('Tema Undangan')
    const [isCustomCategory, setIsCustomCategory] = useState(false)

    // State untuk upload & cropper
    const [uploading, setUploading] = useState(false)
    const [cropConfig, setCropConfig] = useState<{ src: string, aspect: number } | null>(null)


    useEffect(() => {
        if (template) {
            setBasic(template.price_basic)
            setPremium(template.price_premium)
            setVip(template.price_vip)
            setIsActive(template.is_active ?? true)
            setThumbnailUrl(template.thumbnail_url || '')
            setOldThumbnailUrl(template.thumbnail_url || '')
            setCategory(template.category || 'Tema Undangan')
        }
    }, [template])

    if (!isOpen) return null

    // 1. Tangkap gambar yang dipilih lalu buka Cropper
    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        const imageUrl = URL.createObjectURL(file)
        // Set rasio 3:4 (0.75) sesuai dengan desain katalog
        setCropConfig({ src: imageUrl, aspect: 3 / 4 })

        // Reset input biar bisa milih file yang sama lagi kalau dicancel
        e.target.value = ''
    }

    // 2. Tangkap hasil potong (Blob) lalu upload ke API lu
    const handleCropSave = async (blob: Blob) => {
        setCropConfig(null)
        setUploading(true)

        const formData = new FormData()
        // 1. Rename awal dari sisi client
        const fileName = `template-${template.id}-${Date.now()}.webp`
        formData.append('file', blob, fileName)

        // 2. Kasih tau API buat bikin/masukin ke folder "thumbnails"
        formData.append('folder', 'thumbnails')

        try {
            const res = await fetch('/api/upload', { method: 'POST', body: formData })
            const data = await res.json()

            if (data.url) setThumbnailUrl(data.url)
            else if (data.fileUrl) setThumbnailUrl(data.fileUrl)
        } catch (error) {
            console.error('Upload gagal:', error)
        } finally {
            setUploading(false)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        // 👉 3. CEK DAN HAPUS FILE LAMA DI R2 JIKA BERUBAH
        if (oldThumbnailUrl && oldThumbnailUrl !== thumbnailUrl) {
            try {
                await fetch('/api/upload', {
                    method: 'DELETE',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ url: oldThumbnailUrl })
                })
            } catch (err) {
                console.error("Gagal hapus thumbnail lama", err)
            }
        }

        // Lanjut save ke database Supabase
        await onSave({
            id: template.id,
            price_basic: basic,
            price_premium: premium,
            price_vip: vip,
            is_active: isActive,
            thumbnail_url: thumbnailUrl,
            category: category
        })
        setLoading(false)
        onClose()
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="bg-white rounded-xl shadow-lg w-full max-w-md overflow-hidden max-h-[90vh] flex flex-col">
                <div className="flex justify-between items-center p-4 border-b border-stone-200 shrink-0">
                    <h3 className="font-bold text-stone-800">Edit Template: {template?.name}</h3>
                    <button onClick={onClose} className="text-stone-400 hover:text-stone-600"><X className="w-5 h-5" /></button>
                </div>
                <form onSubmit={handleSubmit} className="p-4 space-y-4 overflow-y-auto">

                    {/* UPLOAD THUMBNAIL */}
                    <div>
                        <label className="block text-xs font-bold text-stone-700 mb-2">Thumbnail Template (Rasio 3:4)</label>
                        <div className="flex gap-4 items-center">
                            {thumbnailUrl ? (
                                <img src={thumbnailUrl} alt="Thumbnail" className="w-16 h-20 object-cover rounded-md border border-stone-200" />
                            ) : (
                                <div className="w-16 h-20 bg-stone-100 border border-stone-200 border-dashed rounded-md flex items-center justify-center">
                                    <span className="text-[10px] text-stone-400">Kosong</span>
                                </div>
                            )}
                            <label className="flex items-center gap-2 px-3 py-2 bg-stone-50 border border-stone-200 rounded-lg cursor-pointer hover:bg-stone-100 transition-colors">
                                <Upload className="w-4 h-4 text-stone-600" />
                                <span className="text-xs font-bold text-stone-700">{uploading ? 'Mengunggah...' : 'Upload Gambar'}</span>
                                {/* Panggil handleFileSelect di sini */}
                                <input type="file" accept="image/*" className="hidden" onChange={handleFileSelect} disabled={uploading} />
                            </label>
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-stone-700 mb-1">Kategori Desain</label>
                        {isCustomCategory ? (
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    placeholder="Ketik kategori baru..."
                                    className="w-full px-3 py-2 border border-stone-200 rounded-md text-sm outline-none focus:border-stone-400"
                                    autoFocus
                                />
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsCustomCategory(false)
                                        setCategory('Elegan') // Reset ke opsi pertama jika batal
                                    }}
                                    className="px-3 py-2 bg-stone-100 text-stone-600 rounded-md text-xs font-bold hover:bg-stone-200"
                                >
                                    Batal
                                </button>
                            </div>
                        ) : (
                            <select
                                value={category}
                                onChange={(e) => {
                                    if (e.target.value === 'NEW') {
                                        setIsCustomCategory(true)
                                        setCategory('')
                                    } else {
                                        setCategory(e.target.value)
                                    }
                                }}
                                className="w-full px-3 py-2 border border-stone-200 rounded-md text-sm outline-none focus:border-stone-400 bg-white cursor-pointer"
                            >
                                <option value="Elegan">Elegan</option>
                                <option value="Modern">Modern</option>
                                <option value="Cinematic">Cinematic</option>
                                <option value="Floral">Floral</option>
                                <option value="Elegan tanpa foto">Elegan tanpa foto</option>
                                <option value="Modern tanpa foto">Modern tanpa foto</option>
                                <option value="Floral tanpa foto">Floral tanpa foto</option>
                                <option value="NEW" className="font-bold text-amber-600">+ Buat Kategori Baru...</option>
                            </select>
                        )}
                    </div>
                    <div className="flex items-center justify-between p-3 bg-stone-50 border border-stone-200 rounded-lg">
                        <div>
                            <p className="text-sm font-bold text-stone-800">Status Template</p>
                            <p className="text-[10px] text-stone-500">Sembunyikan dari klien jika dimatikan</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
                            <div className="w-9 h-5 bg-stone-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-stone-800"></div>
                        </label>
                    </div>

                    <div><label className="block text-xs font-bold text-stone-700 mb-1">Harga Basic (Rp)</label><input type="number" value={basic} onChange={(e) => setBasic(Number(e.target.value))} className="w-full px-3 py-2 border border-stone-200 rounded-md text-sm outline-none focus:border-stone-400" required /></div>
                    <div><label className="block text-xs font-bold text-stone-700 mb-1">Harga Premium (Rp)</label><input type="number" value={premium} onChange={(e) => setPremium(Number(e.target.value))} className="w-full px-3 py-2 border border-stone-200 rounded-md text-sm outline-none focus:border-stone-400" required /></div>
                    <div><label className="block text-xs font-bold text-stone-700 mb-1">Harga VIP (Rp)</label><input type="number" value={vip} onChange={(e) => setVip(Number(e.target.value))} className="w-full px-3 py-2 border border-stone-200 rounded-md text-sm outline-none focus:border-stone-400" required /></div>

                    <div className="pt-2 flex justify-end gap-2 shrink-0">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-bold text-stone-600 bg-stone-100 rounded-lg hover:bg-stone-200">Batal</button>
                        <button type="submit" disabled={loading} className="px-4 py-2 text-sm font-bold text-white bg-stone-800 rounded-lg hover:bg-stone-900 disabled:opacity-50">
                            {loading ? 'Menyimpan...' : 'Simpan'}
                        </button>
                    </div>
                </form>
            </div>

            {/* MUNCULKAN CROPPER JIKA ADA FILE DIPILIH */}
            {cropConfig && (
                <ImageCropper
                    imageSrc={cropConfig.src}
                    aspect={cropConfig.aspect}
                    onCancel={() => setCropConfig(null)}
                    onSave={handleCropSave}
                />
            )}
        </div>
    )
}