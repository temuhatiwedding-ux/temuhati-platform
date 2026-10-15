'use client'

import { X } from 'lucide-react'
import { useState } from 'react'
import { updateClientAction } from '@/app/(dashboard)/admin/actions'

export default function EditClientModal({
    editData,
    templates,
    onClose
}: {
    editData: any;
    templates: any[];
    onClose: () => void;
}) {
    const [hasQr, setHasQr] = useState(editData?.has_qr_addon || false)
    const [hasSelfie, setHasSelfie] = useState(editData?.has_selfie_addon || false)
    if (!editData) return null
    const handleSelfieChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const isChecked = e.target.checked
        setHasSelfie(isChecked)
        if (isChecked) setHasQr(true) // Otomatis nyalakan QR jika VIP nyala
    }

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-stone-900/40 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                <div className="flex justify-between items-center px-6 py-4 border-b border-stone-200">
                    <h3 className="font-bold text-stone-800">Edit Data Klien</h3>
                    <button onClick={onClose} className="text-stone-400 hover:text-stone-600">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form
                    action={async (formData) => {
                        await updateClientAction(formData)
                        onClose()
                    }}
                    className="p-6 space-y-4"
                >
                    <input type="hidden" name="id" value={editData.id} />

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-stone-500 mb-1">Nama Pria</label>
                            <input type="text" name="groom_name" defaultValue={editData.groom_name} className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-stone-400" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-stone-500 mb-1">Nama Wanita</label>
                            <input type="text" name="bride_name" defaultValue={editData.bride_name} className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-stone-400" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-stone-500 mb-1">Slug URL</label>
                        <div className="flex items-center">
                            <span className="bg-stone-100 border border-r-0 border-stone-200 rounded-l-lg px-3 py-2 text-sm text-stone-500">/</span>
                            <input type="text" name="slug" defaultValue={editData.slug} className="w-full border border-stone-200 rounded-r-lg px-3 py-2 text-sm outline-none focus:border-stone-400" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-stone-500 mb-1">Urutan Tampilan</label>
                            <select name="name_order" defaultValue={editData.name_order || 'pria-wanita'} className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-stone-400 bg-white">
                                <option value="pria-wanita">Pria - Wanita</option>
                                <option value="wanita-pria">Wanita - Pria</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-stone-500 mb-1">Template</label>
                            <select name="template_id" defaultValue={editData.template_id} className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-stone-400 bg-white">
                                {templates && templates.length > 0 ? (
                                    templates.map((tpl: any) => (
                                        <option key={tpl.id} value={tpl.id}>
                                            {tpl.name || tpl.id}
                                        </option>
                                    ))
                                ) : (
                                    <option value={editData.template_id}>{editData.template_id}</option>
                                )}
                            </select>
                        </div>
                    </div>

                    {/* FITUR 4: MANUAL ADD-ON TOGGLES */}
                    <div className="p-4 bg-stone-50 border border-stone-200 rounded-lg space-y-3">
                        <label className="block text-xs font-bold text-stone-800 mb-2 uppercase tracking-wider">Akses Fitur Premium</label>

                        <label className="flex items-center gap-3 cursor-pointer">
                            <input
                                type="checkbox"
                                name="has_qr_addon"
                                checked={hasQr} // 👉 Gunakan state
                                onChange={(e) => setHasQr(e.target.checked)}
                                className="w-4 h-4 text-brand rounded border-stone-300 focus:ring-brand"
                            />
                            <div className="flex flex-col">
                                <span className="text-sm font-bold text-stone-700">QR Code Guestbook</span>
                                <span className="text-[10px] text-stone-500">Aktifkan fitur buku tamu digital</span>
                            </div>
                        </label>

                        <label className="flex items-center gap-3 cursor-pointer">
                            <input
                                type="checkbox"
                                name="has_selfie_addon"
                                checked={hasSelfie} // 👉 Gunakan state
                                onChange={handleSelfieChange} // 👉 Panggil fungsi handle
                                className="w-4 h-4 text-brand rounded border-stone-300 focus:ring-brand"
                            />
                            <div className="flex flex-col">
                                <span className="text-sm font-bold text-stone-700">Selfie Filter & AI</span>
                                <span className="text-[10px] text-stone-500">Aktifkan kamera AR untuk tamu</span>
                            </div>
                        </label>
                    </div>

                    <div className="pt-4 flex justify-end gap-3">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-bold text-stone-600 hover:bg-stone-100 rounded-lg transition-colors">
                            Batal
                        </button>
                        <button type="submit" className="px-4 py-2 text-sm font-bold text-white bg-stone-800 hover:bg-stone-900 rounded-lg transition-colors shadow-sm">
                            Simpan Perubahan
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}