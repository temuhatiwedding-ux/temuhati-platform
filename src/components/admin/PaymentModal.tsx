'use client'

import { X } from 'lucide-react'
import { useState } from 'react'
import { forcePaidAction } from '@/app/(dashboard)/admin/actions'

export default function PaymentModal({
    isOpen,
    invitation,
    onClose
}: {
    isOpen: boolean;
    invitation: any;
    onClose: () => void;
}) {
    const [channel, setChannel] = useState('GIVEAWAY')

    if (!isOpen || !invitation) return null

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-stone-900/40 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                <div className="flex justify-between items-center px-6 py-4 border-b border-stone-200">
                    <h3 className="font-bold text-stone-800">Force Paid & Status</h3>
                    <button onClick={onClose} className="text-stone-400 hover:text-stone-600">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form
                    action={async (formData) => {
                        await forcePaidAction(formData)
                        onClose()
                    }}
                    className="p-6 space-y-4"
                >
                    <input type="hidden" name="invitation_id" value={invitation.id} />
                    <input type="hidden" name="slug" value={invitation.slug} />
                    <input type="hidden" name="client_user_id" value={invitation.user_id} />

                    <div>
                        <label className="block text-xs font-bold text-stone-500 mb-1">Paket</label>
                        <select name="package_type" className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm outline-none bg-white">
                            <option value="basic">Basic (Tanpa Addon)</option>
                            <option value="premium">Premium (Fitur QR)</option>
                            <option value="vip">VIP (QR + Selfie)</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-stone-500 mb-1">Jalur Pembayaran (Audit Bisnis)</label>
                        <select name="payment_channel" value={channel} onChange={(e) => setChannel(e.target.value)} className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm outline-none bg-white">
                            <option value="GIVEAWAY">Diskon 100% / Giveaway</option>
                            <option value="MANUAL_TRANSFER">Transfer Manual (Bypass Gateway)</option>
                            <option value="COMPENSATION">Kompensasi Error (Gratis)</option>
                            <option value="PARTNERSHIP">Relasi / Mitra WO</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-stone-500 mb-1">Nominal (Rp)</label>
                        <input type="number" name="amount" defaultValue={channel === 'MANUAL_TRANSFER' ? 149000 : 0} className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-stone-400" />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-stone-500 mb-1">Catatan Admin (Wajib)</label>
                        <textarea name="admin_notes" required placeholder="Cth: Bukti TF via BCA a.n Diki tgl 15 Okt..." className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm outline-none min-h-[80px] focus:border-stone-400"></textarea>
                    </div>

                    <div className="pt-4 flex justify-end gap-3">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-bold text-stone-600 bg-stone-100 hover:bg-stone-200 rounded-lg transition-colors">Batal</button>
                        <button type="submit" className="px-4 py-2 text-sm font-bold text-white bg-stone-800 hover:bg-stone-900 rounded-lg transition-colors">Proses Transaksi</button>
                    </div>
                </form>
            </div>
        </div>
    )
}