'use client'

import { useRef, useState, useEffect } from 'react'
import { useGuestbook } from '@/hooks/useGuestbook'
import { toast } from 'react-hot-toast'

export default function Guestbook({ invitationId, isPreview = false }: { invitationId: string, isPreview?: boolean }) {
    const { formData, setFormData, status, comments, handleSubmit } = useGuestbook(invitationId)

    // --- SCROLL ANIMATION OBSERVER ---
    const gbRef = useRef<HTMLDivElement>(null)
    const [showGb, setShowGb] = useState(false)

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) setShowGb(true)
        }, { threshold: 0.15 })

        if (gbRef.current) observer.observe(gbRef.current)
        return () => observer.disconnect()
    }, [])

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (isPreview) {
            toast.error('Mode pratinjau: Ucapan tidak akan dikirim.')
            return
        }
        handleSubmit(e)
    }

    const countHadir = comments.filter(c => c.attendance === 'hadir').length
    const countTidakHadir = comments.filter(c => c.attendance === 'tidak_hadir').length

    return (
        <div className="py-24 px-8 bg-white text-[color:var(--color-text-dark)] border-t border-[color:var(--color-text-dark)]/10">
            <div ref={gbRef} className={`max-w-lg mx-auto ${showGb ? 'dramatic-reveal' : 'opacity-0'}`}>

                {/* EDITORIAL HEADER */}
                <div className="text-center mb-16">
                    <p className="text-[10px] uppercase tracking-[0.4em] text-[color:var(--color-text-dark)]/50 mb-4">Wishes</p>
                    <h3 className="text-5xl font-serif mb-8" style={{ fontFamily: 'var(--font-playfair)' }}>Guestbook</h3>

                    {/* Stats Counter Clean Line */}
                    <div className="flex justify-center items-center gap-8 border-y border-[color:var(--color-text-dark)]/10 py-6">
                        <div className="flex flex-col items-center">
                            <span className="text-3xl font-serif mb-1">{countHadir}</span>
                            <span className="text-[9px] uppercase tracking-[0.2em] opacity-50 font-bold">Hadir</span>
                        </div>
                        <div className="w-[1px] h-12 bg-[color:var(--color-text-dark)]/10"></div>
                        <div className="flex flex-col items-center">
                            <span className="text-3xl font-serif mb-1">{countTidakHadir}</span>
                            <span className="text-[9px] uppercase tracking-[0.2em] opacity-50 font-bold">Tidak Hadir</span>
                        </div>
                    </div>
                </div>

                {status === 'success' && (
                    <div className="border border-[color:var(--color-text-dark)] text-[color:var(--color-text-dark)] p-4 text-xs mb-10 text-center uppercase tracking-widest font-medium">
                        Terima kasih atas ucapan Anda.
                    </div>
                )}

                {/* FORM (Clean Lines, No Background Boxes) */}
                <form onSubmit={handleFormSubmit} className="space-y-8 mb-16">
                    <div>
                        <input
                            required type="text" placeholder="NAMA LENGKAP" value={formData.name || ''}
                            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                            className="w-full bg-transparent border-b border-[color:var(--color-text-dark)]/30 text-[color:var(--color-text-dark)] py-3 text-xs outline-none focus:border-[color:var(--color-text-dark)] placeholder:text-[color:var(--color-text-dark)]/40 transition-colors uppercase tracking-widest"
                        />
                    </div>
                    <div>
                        <textarea
                            required rows={3} placeholder="TULIS PESAN & DOA..." value={formData.message || ''}
                            onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                            className="w-full bg-transparent border-b border-[color:var(--color-text-dark)]/30 text-[color:var(--color-text-dark)] py-3 text-xs outline-none focus:border-[color:var(--color-text-dark)] resize-none placeholder:text-[color:var(--color-text-dark)]/40 transition-colors uppercase tracking-widest"
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 pt-4">
                        <select
                            value={formData.attendance || 'hadir'}
                            onChange={(e) => {
                                const newAttendance = e.target.value
                                setFormData(prev => ({
                                    ...prev,
                                    attendance: newAttendance,
                                    guest_count: newAttendance === 'hadir' ? (prev.guest_count || 1) : 1
                                }))
                            }}
                            className="w-full bg-transparent border-b border-[color:var(--color-text-dark)]/30 text-[color:var(--color-text-dark)] py-3 text-xs outline-none focus:border-[color:var(--color-text-dark)] transition-colors uppercase tracking-widest cursor-pointer"
                        >
                            <option value="hadir">HADIR</option>
                            <option value="tidak_hadir">TIDAK HADIR</option>
                            <option value="ragu">RAGU-RAGU</option>
                        </select>

                        {formData.attendance === 'hadir' && (
                            <select
                                value={formData.guest_count || 1}
                                onChange={(e) => setFormData(prev => ({ ...prev, guest_count: parseInt(e.target.value) }))}
                                className="w-full bg-transparent border-b border-[color:var(--color-text-dark)]/30 text-[color:var(--color-text-dark)] py-3 text-xs outline-none focus:border-[color:var(--color-text-dark)] transition-colors uppercase tracking-widest cursor-pointer animate-in fade-in"
                            >
                                <option value={1}>1 ORANG</option>
                                <option value={2}>2 ORANG</option>
                                <option value={3}>3 ORANG</option>
                                <option value={4}>4 ORANG</option>
                                <option value={5}>5 ORANG</option>
                            </select>
                        )}
                    </div>

                    <button
                        type="submit" disabled={status === 'loading'}
                        className="w-full border border-[color:var(--color-text-dark)] text-[color:var(--color-text-dark)] font-bold py-4 text-[10px] uppercase tracking-[0.3em] hover:bg-[color:var(--color-text-dark)] hover:text-white disabled:opacity-50 transition-colors mt-8"
                    >
                        {status === 'loading' ? 'MENGIRIM...' : 'KIRIM PESAN'}
                    </button>
                </form>

                {/* COMMENTS LIST (Editorial Style) */}
                <div className="space-y-8 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                    {comments.length === 0 ? (
                        <p className="text-center text-[10px] uppercase tracking-widest opacity-50 py-8">Belum ada pesan.</p>
                    ) : (
                        comments.map((comment) => (
                            <div key={comment.id} className="border-b border-[color:var(--color-text-dark)]/10 pb-8 last:border-0">
                                <div className="flex items-start justify-between mb-4">
                                    <h5 className="font-serif text-xl text-[color:var(--color-text-dark)]" style={{ fontFamily: 'var(--font-playfair)' }}>
                                        {comment.name}
                                    </h5>

                                    <div className="flex flex-col items-end gap-1">
                                        <span className="text-[8px] uppercase tracking-[0.2em] font-bold opacity-50">
                                            {comment.attendance === 'hadir' ? 'Hadir' : comment.attendance === 'tidak_hadir' ? 'Tidak Hadir' : 'Ragu'}
                                        </span>
                                        {comment.attendance === 'hadir' && comment.guest_count && (
                                            <span className="text-[8px] uppercase tracking-[0.2em] font-bold text-[color:var(--color-text-dark)]">
                                                {comment.guest_count} Orang
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <p className="text-xs leading-loose opacity-80 mb-4">{comment.message}</p>

                                {comment.admin_reply && (
                                    <div className="mt-4 pl-4 border-l border-[color:var(--color-text-dark)]/30">
                                        <p className="text-[8px] uppercase tracking-[0.2em] font-bold opacity-50 mb-2">Balasan Mempelai</p>
                                        <p className="text-xs font-serif italic text-[color:var(--color-text-dark)] leading-relaxed">"{comment.admin_reply}"</p>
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