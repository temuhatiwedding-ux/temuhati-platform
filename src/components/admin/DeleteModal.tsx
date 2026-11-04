'use client'

import { X, AlertTriangle } from 'lucide-react'
import { deleteInvitationAction } from '@/app/(dashboard)/admin/actions'

export default function DeleteModal({
    isOpen,
    invitation,
    onClose
}: {
    isOpen: boolean;
    invitation: any;
    onClose: () => void;
}) {
    if (!isOpen || !invitation) return null

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-stone-900/60 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                <div className="flex justify-between items-center px-6 py-4 border-b border-red-100 bg-red-50">
                    <h3 className="font-bold text-red-700 flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5" />
                        Hapus Permanen
                    </h3>
                    <button onClick={onClose} className="text-red-400 hover:text-red-600">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form
                    action={async (formData) => {
                        await deleteInvitationAction(formData)
                        onClose()
                    }}
                    className="p-6 space-y-4"
                >
                    <input type="hidden" name="invitation_id" value={invitation.id} />

                    <div className="text-center py-4">
                        <p className="text-sm text-stone-600 mb-2">
                            Apakah Anda yakin ingin menghapus undangan atas nama:
                        </p>
                        <p className="font-bold text-lg text-stone-800 mb-4">
                            {invitation.groom_name} & {invitation.bride_name}
                        </p>
                        <p className="text-xs text-red-600 bg-red-50 p-3 rounded-lg border border-red-100">
                            <strong>PERINGATAN:</strong> Tindakan ini tidak dapat dibatalkan. Seluruh data undangan, buku tamu, dan histori akan dihapus permanen dari database.
                        </p>
                    </div>

                    <div className="pt-4 flex justify-end gap-3">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-bold text-stone-600 bg-stone-100 hover:bg-stone-200 rounded-lg transition-colors">Batal</button>
                        <button type="submit" className="px-4 py-2 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors">
                            Ya, Hapus Permanen
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}