'use client'

import { useGuestbook } from '@/hooks/useGuestbook'
import { toast } from 'react-hot-toast'

export default function Guestbook({ invitationId, themeColor = 'var(--color-primary)', isPreview = false }: { invitationId: string, themeColor?: string, isPreview?: boolean }) {
    const { formData, setFormData, status, comments, handleSubmit } = useGuestbook(invitationId)

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (isPreview) {
            toast.error('Mode pratinjau: Ucapan tidak akan dikirim.')
            return
        }
        handleSubmit(e)
    }

    return (
        <div className="w-full bg-[color:var(--color-secondary)] pt-16 pb-24 px-6 relative z-10 border-t border-[color:var(--color-accent)]">
            <div className="max-w-md mx-auto">

                {/* HEADER (Editorial Style) */}
                <div className="text-center mb-10">
                    <p className="text-[10px] tracking-[0.3em] uppercase mb-2 text-[color:var(--color-primary)]/70 font-bold">
                        Wishes
                    </p>
                    <h3 className="font-serif text-3xl text-[color:var(--color-primary)] uppercase tracking-widest" style={{ fontFamily: 'var(--font-playfair)' }}>
                        Guestbook
                    </h3>
                    <div className="w-8 h-[1px] bg-[color:var(--color-primary)]/50 mx-auto mt-4"></div>
                </div>

                {status === 'success' && (
                    <div className="bg-white border border-[color:var(--color-accent)] text-[color:var(--color-primary)] p-4 rounded-none text-xs mb-8 text-center font-medium shadow-sm uppercase tracking-wider">
                        Terima kasih atas ucapan Anda.
                    </div>
                )}

                {/* FORM (Clean & Minimalist) */}
                <form onSubmit={handleFormSubmit} className="space-y-5 mb-16">
                    <input
                        required type="text" placeholder="NAMA LENGKAP" value={formData.name || ''}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full bg-white border border-[color:var(--color-accent)] text-[color:var(--color-textDark)] rounded-none p-3.5 text-xs outline-none focus:border-[color:var(--color-primary)] placeholder:text-[color:var(--color-textDark)]/40 transition-all uppercase tracking-widest"
                    />

                    <textarea
                        required rows={4} placeholder="TULIS PESAN & DOA..." value={formData.message || ''}
                        onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                        className="w-full bg-white border border-[color:var(--color-accent)] text-[color:var(--color-textDark)] rounded-none p-3.5 text-xs outline-none focus:border-[color:var(--color-primary)] resize-none placeholder:text-[color:var(--color-textDark)]/40 transition-all tracking-wide"
                    />

                    <div className="pt-4 border-t border-[color:var(--color-accent)]">
                        <p className="text-[10px] font-bold text-[color:var(--color-primary)] mb-3 uppercase tracking-widest text-center">Konfirmasi Kehadiran</p>
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                onClick={() => setFormData(prev => ({ ...prev, attendance: 'hadir', guest_count: 1 }))}
                                className={`flex items-center justify-center gap-2 py-3 px-4 rounded-none border text-[10px] font-bold uppercase tracking-widest transition-all ${formData.attendance === 'hadir' ? 'border-[color:var(--color-primary)] bg-[color:var(--color-primary)] text-white' : 'border-[color:var(--color-accent)] bg-white text-[color:var(--color-textDark)] hover:bg-gray-50'}`}
                            >
                                Hadir
                            </button>

                            <button
                                type="button"
                                onClick={() => setFormData(prev => ({ ...prev, attendance: 'tidak_hadir', guest_count: 0 }))}
                                className={`flex items-center justify-center gap-2 py-3 px-4 rounded-none border text-[10px] font-bold uppercase tracking-widest transition-all ${formData.attendance === 'tidak_hadir' ? 'border-[color:var(--color-primary)] bg-white text-[color:var(--color-primary)]' : 'border-[color:var(--color-accent)] bg-white text-[color:var(--color-textDark)]/60 hover:bg-gray-50'}`}
                            >
                                Tidak Hadir
                            </button>
                        </div>

                        {formData.attendance === 'hadir' && (
                            <div className="mt-5 animate-in fade-in slide-in-from-top-2 duration-300">
                                <select
                                    value={formData.guest_count || 1}
                                    onChange={(e) => setFormData(prev => ({ ...prev, guest_count: parseInt(e.target.value) }))}
                                    className="w-full bg-white border border-[color:var(--color-accent)] text-[color:var(--color-textDark)] rounded-none p-3.5 text-xs outline-none focus:border-[color:var(--color-primary)] transition-all uppercase tracking-widest cursor-pointer"
                                >
                                    <option value={1}>1 ORANG</option>
                                    <option value={2}>2 ORANG</option>
                                    <option value={3}>3 ORANG</option>
                                    <option value={4}>4 ORANG</option>
                                    <option value={5}>5 ORANG</option>
                                </select>
                            </div>
                        )}
                    </div>

                    <button
                        type="submit" disabled={status === 'loading'}
                        className="w-full bg-[color:var(--color-primary)] text-[color:var(--color-secondary)] font-bold py-4 rounded-none text-xs hover:opacity-90 disabled:opacity-70 transition-opacity mt-6 uppercase tracking-widest"
                    >
                        {status === 'loading' ? 'Mengirim...' : 'Kirim Pesan'}
                    </button>
                </form>

                {/* DAFTAR UCAPAN (Editorial List) */}
                <div className="space-y-6 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar border-t border-[color:var(--color-accent)] pt-8">
                    {comments.length === 0 ? (
                        <p className="text-center text-[10px] uppercase tracking-widest opacity-60 py-8 font-bold text-[color:var(--color-textDark)]">Belum ada pesan.</p>
                    ) : (
                        comments.map((comment) => (
                            <div key={comment.id} className="pb-6 border-b border-[color:var(--color-accent)]/50 last:border-0">
                                <div className="flex justify-between items-start mb-2">
                                    <h5 className="font-bold text-xs uppercase tracking-widest text-[color:var(--color-primary)]">{comment.name}</h5>
                                    <span className="text-[9px] text-[color:var(--color-textDark)]/50 tracking-wider">
                                        {comment.created_at ? new Date(comment.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : ''}
                                    </span>
                                </div>
                                <p className="text-[11px] text-[color:var(--color-textDark)]/80 leading-relaxed italic font-serif">"{comment.message}"</p>

                                {comment.admin_reply && (
                                    <div className="mt-3 pl-4 border-l border-[color:var(--color-primary)]">
                                        <p className="text-[9px] font-bold text-[color:var(--color-primary)] uppercase tracking-widest mb-1">
                                            Balasan Mempelai
                                        </p>
                                        <p className="text-[11px] text-[color:var(--color-textDark)]/90">"{comment.admin_reply}"</p>
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    )
}