'use client'

import { X } from 'lucide-react'
import { toggleSuspendAction } from '@/app/(dashboard)/admin/actions'

export default function SuspendModal({
    isOpen,
    invitation,
    onClose
}: {
    isOpen: boolean;
    invitation: any;
    onClose: () => void;
}) {
    if (!isOpen || !invitation) return null

    const isSuspended = invitation.status === 'SUSPENDED'

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-stone-900/40 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                <div className="flex justify-between items-center px-6 py-4 border-b border-stone-200">
                    <h3 className="font-bold text-stone-800">
                        {isSuspended ? 'Buka Suspend' : 'Suspend Undangan'}
                    </h3>
                    <button onClick={onClose} className="text-stone-400 hover:text-stone-600">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form
                    action={async (formData) => {
                        await toggleSuspendAction(formData)
                        onClose()
                    }}
                    className="p-6 space-y-4"
                >
                    <input type="hidden" name="invitation_id" value={invitation.id} />
                    <input type="hidden" name="current_status" value={invitation.status} />

                    <div>
                        <p className="text-sm text-stone-600 mb-4">
                            {isSuspended
                                ? 'Undangan ini sedang diblokir. Masukkan catatan (opsional) lalu klik Aktifkan Kembali untuk membuka akses publik.'
                                : 'Akses publik ke undangan ini akan ditutup. Wajib memasukkan alasan suspend.'}
                        </p>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-stone-500 mb-1">
                            {isSuspended ? 'Catatan Pengaktifan (Opsional)' : 'Alasan Suspend (Wajib)'}
                        </label>
                        <textarea
                            name="suspend_reason"
                            required={!isSuspended}
                            placeholder={isSuspended ? "Cth: Klien sudah konfirmasi..." : "Cth: Melanggar aturan, Refund dana, Masa aktif expired..."}
                            className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm outline-none min-h-[80px] focus:border-stone-400"
                            defaultValue={isSuspended ? '' : (invitation.suspend_reason || '')}
                        ></textarea>
                    </div>

                    <div className="pt-4 flex justify-end gap-3">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-bold text-stone-600 bg-stone-100 hover:bg-stone-200 rounded-lg transition-colors">Batal</button>
                        <button type="submit" className={`px-4 py-2 text-sm font-bold text-white rounded-lg transition-colors ${isSuspended ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}`}>
                            {isSuspended ? 'Aktifkan Kembali' : 'Suspend Sekarang'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}