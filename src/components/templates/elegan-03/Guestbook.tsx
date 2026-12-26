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
        <div className="py-24 px-6 bg-[color:var(--color-secondary)] relative overflow-hidden">
            {/* Background Ornamen (Soft Blur) */}
            <div className="absolute top-10 left-0 w-72 h-72 bg-[color:var(--color-primary)]/10 rounded-full blur-3xl -translate-x-1/2"></div>

            <div ref={gbRef} className={`max-w-lg mx-auto relative z-10 ${showGb ? 'dramatic-reveal' : 'opacity-0'}`}>

                {/* HEADER FLOATING */}
                <div className="text-center mb-12">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--color-text-dark)]/50 mb-2">Wishes</p>
                    <h3 className="text-4xl font-serif text-[color:var(--color-text-dark)] mb-8" style={{ fontFamily: 'var(--font-playfair)' }}>Buku Tamu</h3>

                    {/* Stats Counter (Pill Style) */}
                    <div className="flex justify-center gap-4">
                        <div className="bg-white px-6 py-4 rounded-3xl shadow-md border border-[color:var(--color-primary)]/10 flex flex-col items-center min-w-[100px]">
                            <span className="text-2xl font-serif text-[color:var(--color-text-dark)] mb-1">{countHadir}</span>
                            <span className="text-[8px] uppercase tracking-[0.2em] opacity-50 font-bold text-[color:var(--color-text-dark)]">Hadir</span>
                        </div>
                        <div className="bg-white px-6 py-4 rounded-3xl shadow-md border border-[color:var(--color-primary)]/10 flex flex-col items-center min-w-[100px]">
                            <span className="text-2xl font-serif text-[color:var(--color-text-dark)] mb-1">{countTidakHadir}</span>
                            <span className="text-[8px] uppercase tracking-[0.2em] opacity-50 font-bold text-[color:var(--color-text-dark)]">Tidak Hadir</span>
                        </div>
                    </div>
                </div>

                {status === 'success' && (
                    <div className="bg-[color:var(--color-primary)]/10 border border-[color:var(--color-primary)]/20 text-[color:var(--color-text-dark)] p-4 rounded-2xl text-xs mb-8 text-center uppercase tracking-widest font-bold">
                        Terima kasih atas ucapan Anda.
                    </div>
                )}

                {/* FORM FLOATING CARD */}
                <div className="bg-white rounded-[2.5rem] p-6 shadow-xl border border-[color:var(--color-primary)]/10 mb-12">
                    <form onSubmit={handleFormSubmit} className="space-y-4">
                        <input
                            required type="text" placeholder="Nama Lengkap" value={formData.name || ''}
                            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                            className="w-full bg-[color:var(--color-secondary)]/50 border-none text-[color:var(--color-text-dark)] px-5 py-4 rounded-2xl text-xs outline-none focus:ring-2 focus:ring-[color:var(--color-primary)]/30 placeholder:text-[color:var(--color-text-dark)]/40 transition-shadow"
                        />
                        <textarea
                            required rows={3} placeholder="Tulis pesan & doa restu..." value={formData.message || ''}
                            onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                            className="w-full bg-[color:var(--color-secondary)]/50 border-none text-[color:var(--color-text-dark)] px-5 py-4 rounded-2xl text-xs outline-none focus:ring-2 focus:ring-[color:var(--color-primary)]/30 resize-none placeholder:text-[color:var(--color-text-dark)]/40 transition-shadow"
                        />

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                                className="w-full bg-[color:var(--color-secondary)]/50 border-none text-[color:var(--color-text-dark)] px-5 py-4 rounded-2xl text-xs outline-none focus:ring-2 focus:ring-[color:var(--color-primary)]/30 transition-shadow cursor-pointer font-medium"
                            >
                                <option value="hadir">Akan Hadir</option>
                                <option value="tidak_hadir">Tidak Hadir</option>
                                <option value="ragu">Ragu-ragu</option>
                            </select>

                            {formData.attendance === 'hadir' && (
                                <select
                                    value={formData.guest_count || 1}
                                    onChange={(e) => setFormData(prev => ({ ...prev, guest_count: parseInt(e.target.value) }))}
                                    className="w-full bg-[color:var(--color-secondary)]/50 border-none text-[color:var(--color-text-dark)] px-5 py-4 rounded-2xl text-xs outline-none focus:ring-2 focus:ring-[color:var(--color-primary)]/30 transition-shadow cursor-pointer font-medium animate-in fade-in"
                                >
                                    <option value={1}>1 Orang</option>
                                    <option value={2}>2 Orang</option>
                                    <option value={3}>3 Orang</option>
                                    <option value={4}>4 Orang</option>
                                    <option value={5}>5 Orang</option>
                                </select>
                            )}
                        </div>

                        <button
                            type="submit" disabled={status === 'loading'}
                            className="w-full bg-[color:var(--color-primary)] text-white font-bold py-4 rounded-full text-[10px] uppercase tracking-[0.2em] shadow-lg hover:opacity-90 disabled:opacity-50 transition-all mt-4"
                        >
                            {status === 'loading' ? 'Mengirim...' : 'Kirim Ucapan'}
                        </button>
                    </form>
                </div>

                {/* COMMENTS LIST (Floating Soft Cards) */}
                <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                    {comments.length === 0 ? (
                        <p className="text-center text-[10px] uppercase tracking-widest opacity-50 py-8 text-[color:var(--color-text-dark)]">Belum ada ucapan.</p>
                    ) : (
                        comments.map((comment) => (
                            <div key={comment.id} className="bg-white p-6 rounded-3xl shadow-sm border border-[color:var(--color-primary)]/5">
                                <div className="flex items-start justify-between mb-3">
                                    <h5 className="font-serif text-lg text-[color:var(--color-text-dark)] font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>
                                        {comment.name}
                                    </h5>

                                    <div className="flex gap-1.5 flex-wrap justify-end">
                                        <span className={`text-[8px] px-2 py-1 rounded-md uppercase tracking-wider font-bold ${comment.attendance === 'hadir' ? 'bg-[color:var(--color-primary)]/10 text-[color:var(--color-primary)]' : 'bg-black/5 text-[color:var(--color-text-dark)]/50'}`}>
                                            {comment.attendance === 'hadir' ? 'Hadir' : comment.attendance === 'tidak_hadir' ? 'Tidak Hadir' : 'Ragu'}
                                        </span>
                                        {comment.attendance === 'hadir' && comment.guest_count && (
                                            <span className="text-[8px] px-2 py-1 rounded-md uppercase tracking-wider font-bold bg-[color:var(--color-secondary)] text-[color:var(--color-text-dark)]">
                                                {comment.guest_count} Org
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <p className="text-xs leading-relaxed opacity-80 mb-2 text-[color:var(--color-text-dark)]">{comment.message}</p>

                                {comment.admin_reply && (
                                    <div className="mt-4 bg-[color:var(--color-secondary)]/50 p-3 rounded-2xl border-l-2 border-[color:var(--color-primary)]">
                                        <p className="text-[8px] uppercase tracking-[0.2em] font-bold text-[color:var(--color-primary)] mb-1">Balasan Mempelai</p>
                                        <p className="text-[11px] font-serif italic text-[color:var(--color-text-dark)] leading-relaxed">"{comment.admin_reply}"</p>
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