'use client'

import Link from 'next/link'
import { useState, useMemo, useEffect, useRef } from 'react'
import { MoreVertical, Edit3, CheckCircle, Ban, Trash2, LogIn, Search, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'
import EditClientModal from './EditClientModal'
import PaymentModal from './PaymentModal'
import SuspendModal from './SuspendModal'
import DeleteModal from './DeleteModal'

// Helper Waktu Relatif
function formatRelativeTime(dateString: string) {
    if (!dateString) return '-'
    const date = new Date(dateString)
    const now = new Date()
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)

    if (diffInSeconds < 60) return 'Baru saja'
    const diffInMinutes = Math.floor(diffInSeconds / 60)
    if (diffInMinutes < 60) return `${diffInMinutes} mnt lalu`
    const diffInHours = Math.floor(diffInMinutes / 60)
    if (diffInHours < 24) return `${diffInHours} jam lalu`
    const diffInDays = Math.floor(diffInHours / 24)
    if (diffInDays < 7) return `${diffInDays} hr lalu`

    return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: '2-digit' })
}

export default function ClientTable({ invitations, templates }: { invitations: any[], templates: any[] }) {
    // States Modals & Menu
    const [openMenuId, setOpenMenuId] = useState<string | null>(null)
    const [editData, setEditData] = useState<any>(null)
    const [selectedPaymentClient, setSelectedPaymentClient] = useState<any>(null)
    const [selectedSuspendClient, setSelectedSuspendClient] = useState<any>(null)
    const [selectedDeleteClient, setSelectedDeleteClient] = useState<any>(null)
    const menuRef = useRef<HTMLDivElement>(null)

    // States Search, Filter & Pagination
    const [searchQuery, setSearchQuery] = useState('')
    const [statusFilter, setStatusFilter] = useState('ALL')
    const [itemsPerPage, setItemsPerPage] = useState(10)
    const [currentPage, setCurrentPage] = useState(1)

    // Deteksi klik di luar menu
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setOpenMenuId(null)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    // Logika Filter & Search
    const filteredData = useMemo(() => {
        if (!invitations) return []
        return invitations.filter(inv => {
            const searchStr = searchQuery.toLowerCase()
            const matchesSearch =
                inv.bride_name?.toLowerCase().includes(searchStr) ||
                inv.groom_name?.toLowerCase().includes(searchStr) ||
                inv.slug?.toLowerCase().includes(searchStr) ||
                inv.id?.toLowerCase().includes(searchStr) ||
                inv.profiles?.email?.toLowerCase().includes(searchStr)
            inv.profiles?.phone_number?.includes(searchStr)

            const matchesStatus = statusFilter === 'ALL' || inv.status === statusFilter

            return matchesSearch && matchesStatus
        })
    }, [invitations, searchQuery, statusFilter])

    // Logika Pagination
    const totalPages = Math.ceil(filteredData.length / itemsPerPage)
    const paginatedData = filteredData.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    )

    useMemo(() => setCurrentPage(1), [searchQuery, statusFilter, itemsPerPage])

    return (
        <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-visible flex flex-col">

            {/* TOOLBAR */}
            <div className="p-3 border-b border-stone-200 flex flex-col sm:flex-row gap-3 items-center justify-between bg-stone-50/50">
                <div className="relative w-full sm:w-72">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                    <input
                        type="text"
                        placeholder="Cari nama, slug, ID, email..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-3 py-1.5 border border-stone-200 rounded-md focus:outline-none focus:border-stone-400 text-xs"
                    />
                </div>
                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="bg-white border border-stone-200 rounded-md px-3 py-1.5 text-xs outline-none focus:border-stone-400 w-full sm:w-auto"
                >
                    <option value="ALL">Semua Status</option>
                    <option value="PUBLISHED">Published</option>
                    <option value="DRAFT">Draft</option>
                    <option value="SUSPENDED">Suspended</option>
                </select>
            </div>

            {/* TABEL */}
            <div className="overflow-x-auto min-h-[300px]">
                <table className="w-full text-left text-xs text-stone-600 whitespace-nowrap">
                    <thead className="bg-stone-50 text-stone-900 border-b border-stone-200">
                        <tr>
                            <th className="px-4 py-3 font-semibold">Pasangan & ID</th>
                            <th className="px-4 py-3 font-semibold">Kontak</th>
                            <th className="px-4 py-3 font-semibold">URL & Tema</th>
                            <th className="px-4 py-3 font-semibold">Status & Paket</th>
                            <th className="px-4 py-3 font-semibold">Dibuat</th>
                            <th className="px-4 py-3 font-semibold text-center">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                        {paginatedData.length === 0 ? (
                            <tr><td colSpan={6} className="text-center py-8 text-stone-400 font-medium">Data tidak ditemukan.</td></tr>
                        ) : paginatedData.map((inv: any) => {
                            let packageName = 'Basic'
                            if (inv.has_selfie_addon) packageName = 'VIP'
                            else if (inv.has_qr_addon) packageName = 'Premium'

                            return (
                                <tr key={inv.id} className="hover:bg-stone-50 transition-colors bg-white relative">
                                    <td className="px-4 py-2.5">
                                        <div className="font-bold text-stone-800 text-sm mb-0.5">
                                            {(inv.groom_name || '?') + ' & ' + (inv.bride_name || '?')}
                                        </div>
                                        <div className="text-[10px] text-stone-400" title={inv.id}>
                                            ID: {inv.id.substring(0, 8)}...{inv.id.slice(-4)}
                                        </div>
                                    </td>
                                    <td className="px-4 py-2.5">
                                        <div className="text-stone-700">{inv.profiles?.email || '-'}</div>
                                        <div className="text-stone-400 text-[10px] mt-0.5">{inv.profiles?.phone_number || '-'}</div>
                                    </td>
                                    <td className="px-4 py-2.5">
                                        <div className="flex items-center gap-1.5 mb-0.5 text-blue-600 hover:underline">
                                            <a href={`/${inv.slug}`} target="_blank" rel="noreferrer" className="font-medium">/{inv.slug}</a>
                                            <ExternalLink className="w-3 h-3" />
                                        </div>
                                        <div className="text-[10px] text-stone-500 uppercase">
                                            Tema: {inv.template_id?.replace('-', ' ') || 'Default'}
                                        </div>
                                    </td>
                                    <td className="px-4 py-2.5">
                                        <div className="flex flex-col gap-1 items-start">
                                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${inv.status === 'PUBLISHED' ? 'bg-blue-100 text-blue-700' : inv.status === 'SUSPENDED' ? 'bg-red-100 text-red-700' : 'bg-stone-100 text-stone-600'}`}>
                                                {inv.status}
                                            </span>
                                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${inv.payment_status === 'PAID' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                                                {inv.payment_status} • {packageName}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-2.5 text-stone-500" title={new Date(inv.created_at).toLocaleString('id-ID')}>
                                        {formatRelativeTime(inv.created_at)}
                                    </td>
                                    <td className="px-4 py-2.5 text-center">
                                        <div className="relative inline-block" ref={openMenuId === inv.id ? menuRef : null}>
                                            <button
                                                onClick={() => setOpenMenuId(openMenuId === inv.id ? null : inv.id)}
                                                className="p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700 rounded-md transition-colors"
                                            >
                                                <MoreVertical className="w-4 h-4" />
                                            </button>

                                            {openMenuId === inv.id && (
                                                <div className="absolute right-8 top-0 z-50 w-48 bg-white border border-stone-200 shadow-xl rounded-xl overflow-hidden animate-in fade-in zoom-in-95 duration-100 py-1">
                                                    <Link href={`/dashboard?clientId=${inv.user_id}`} className="w-full flex items-center gap-3 px-4 py-2 text-xs font-medium text-stone-600 hover:bg-stone-50 transition-colors text-left">
                                                        <LogIn className="w-3.5 h-3.5 text-blue-500" /> Login as Client
                                                    </Link>
                                                    <button onClick={() => { setEditData(inv); setOpenMenuId(null); }} className="w-full flex items-center gap-3 px-4 py-2 text-xs font-medium text-stone-600 hover:bg-stone-50 transition-colors text-left">
                                                        <Edit3 className="w-3.5 h-3.5 text-stone-500" /> Edit Detail & Slug
                                                    </button>
                                                    <button onClick={() => { setSelectedPaymentClient(inv); setOpenMenuId(null); }} className="w-full flex items-center gap-3 px-4 py-2 text-xs font-medium text-stone-600 hover:bg-stone-50 transition-colors text-left">
                                                        <CheckCircle className="w-3.5 h-3.5 text-green-500" /> Force Paid
                                                    </button>
                                                    <div className="h-px bg-stone-100 my-1"></div>
                                                    <button onClick={() => { setSelectedSuspendClient(inv); setOpenMenuId(null); }} className="w-full flex items-center gap-3 px-4 py-2 text-xs font-medium text-amber-600 hover:bg-amber-50 transition-colors text-left">
                                                        <Ban className="w-3.5 h-3.5" /> {inv.status === 'SUSPENDED' ? 'Buka Suspend' : 'Suspend Link'}
                                                    </button>
                                                    <button onClick={() => { setSelectedDeleteClient(inv); setOpenMenuId(null); }} className="w-full flex items-center gap-3 px-4 py-2 text-xs font-medium text-red-600 hover:bg-red-50 transition-colors text-left">
                                                        <Trash2 className="w-3.5 h-3.5" /> Hapus Permanen
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>

            {/* PAGINATION */}
            <div className="p-3 border-t border-stone-200 flex flex-col sm:flex-row justify-between items-center bg-stone-50 gap-3 text-xs">
                <div className="flex items-center gap-2 text-stone-500">
                    <span>Tampilkan</span>
                    <select
                        value={itemsPerPage}
                        onChange={(e) => setItemsPerPage(Number(e.target.value))}
                        className="bg-white border border-stone-200 rounded px-1.5 py-1 outline-none focus:border-stone-400"
                    >
                        <option value={10}>10</option>
                        <option value={50}>50</option>
                        <option value={100}>100</option>
                    </select>
                    <span>dari {filteredData.length} data</span>
                </div>
                <div className="flex items-center gap-1">
                    <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1} className="p-1 rounded bg-white border border-stone-200 text-stone-500 disabled:opacity-50 hover:bg-stone-100">
                        <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="px-3 font-medium text-stone-600">Hal {currentPage} / {totalPages || 1}</span>
                    <button onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages || totalPages === 0} className="p-1 rounded bg-white border border-stone-200 text-stone-500 disabled:opacity-50 hover:bg-stone-100">
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <EditClientModal editData={editData} templates={templates} onClose={() => setEditData(null)} />
            <PaymentModal isOpen={!!selectedPaymentClient} invitation={selectedPaymentClient} onClose={() => setSelectedPaymentClient(null)} />
            <SuspendModal isOpen={!!selectedSuspendClient} invitation={selectedSuspendClient} onClose={() => setSelectedSuspendClient(null)} />
            <DeleteModal isOpen={!!selectedDeleteClient} invitation={selectedDeleteClient} onClose={() => setSelectedDeleteClient(null)} />
        </div>
    )
}