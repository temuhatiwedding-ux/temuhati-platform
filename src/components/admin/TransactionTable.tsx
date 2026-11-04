'use client'

import { useState, useMemo } from 'react'
import { Search, ChevronLeft, ChevronRight, CheckCircle, Clock, XCircle, ExternalLink } from 'lucide-react'

function formatRupiah(amount: number) {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount || 0)
}

function formatRelativeTime(dateString: string) {
    if (!dateString) return '-'
    const date = new Date(dateString)
    const now = new Date()
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)

    if (diffInSeconds < 60) return 'Baru saja'
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} mnt lalu`
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} jam lalu`

    return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: '2-digit', hour: '2-digit', minute: '2-digit' })
}

export default function TransactionTable({ transactions }: { transactions: any[] }) {
    const [searchQuery, setSearchQuery] = useState('')
    const [statusFilter, setStatusFilter] = useState('ALL')
    const [itemsPerPage, setItemsPerPage] = useState(10)
    const [currentPage, setCurrentPage] = useState(1)

    const filteredData = useMemo(() => {
        if (!transactions) return []
        return transactions.filter(trx => {
            const searchStr = searchQuery.toLowerCase()
            const matchesSearch =
                trx.order_id?.toLowerCase().includes(searchStr) ||
                trx.slug?.toLowerCase().includes(searchStr) ||
                trx.profiles?.email?.toLowerCase().includes(searchStr) ||
                trx.profiles?.full_name?.toLowerCase().includes(searchStr)

            const trxStatus = (trx.status || '').toUpperCase()
            const matchesStatus = statusFilter === 'ALL' || trxStatus === statusFilter

            return matchesSearch && matchesStatus
        })
    }, [transactions, searchQuery, statusFilter])

    const totalPages = Math.ceil(filteredData.length / itemsPerPage)
    const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
    useMemo(() => setCurrentPage(1), [searchQuery, statusFilter, itemsPerPage])

    return (
        <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden flex flex-col">

            <div className="p-3 border-b border-stone-200 flex flex-col sm:flex-row gap-3 items-center justify-between bg-stone-50/50">
                <div className="relative w-full sm:w-72">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                    <input
                        type="text"
                        placeholder="Cari Order ID, slug, email..."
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
                    <option value="SUCCESS">Success</option>
                    <option value="PENDING">Pending</option>
                    <option value="FAILED">Failed</option>
                </select>
            </div>

            <div className="overflow-x-auto min-h-[300px]">
                <table className="w-full text-left text-xs text-stone-600 whitespace-nowrap">
                    <thead className="bg-stone-50 text-stone-900 border-b border-stone-200">
                        <tr>
                            <th className="px-4 py-3 font-semibold">Order ID & Waktu</th>
                            <th className="px-4 py-3 font-semibold">Klien & URL</th>
                            <th className="px-4 py-3 font-semibold">Paket & Metode</th>
                            <th className="px-4 py-3 font-semibold">Nominal & Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                        {paginatedData.length === 0 ? (
                            <tr><td colSpan={4} className="text-center py-8 text-stone-400 font-medium">Data transaksi kosong.</td></tr>
                        ) : paginatedData.map((trx: any) => {
                            const status = (trx.status || '').toUpperCase()
                            return (
                                <tr key={trx.id} className="hover:bg-stone-50 transition-colors bg-white">
                                    <td className="px-4 py-2.5">
                                        <div className="font-mono text-[11px] font-bold text-stone-700 mb-0.5">{trx.order_id}</div>
                                        <div className="text-stone-400" title={new Date(trx.created_at).toLocaleString('id-ID')}>
                                            {formatRelativeTime(trx.created_at)}
                                        </div>
                                    </td>
                                    <td className="px-4 py-2.5">
                                        <div className="font-bold text-stone-800 text-sm">{trx.profiles?.full_name || 'Tanpa Nama'}</div>
                                        <div className="flex items-center gap-1 mt-0.5 text-blue-600 hover:underline">
                                            <a href={`/${trx.slug}`} target="_blank" rel="noreferrer" className="text-[10px]">/{trx.slug}</a>
                                            <ExternalLink className="w-2.5 h-2.5" />
                                        </div>
                                    </td>
                                    <td className="px-4 py-2.5">
                                        <div className="font-semibold text-stone-800 uppercase text-[10px]">{trx.package_type}</div>
                                        <div className="text-[10px] text-stone-400 uppercase mt-0.5">{trx.payment_channel || 'MANUAL'}</div>
                                    </td>
                                    <td className="px-4 py-2.5">
                                        <div className="font-bold text-stone-800 mb-1">{formatRupiah(trx.amount)}</div>
                                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[9px] font-bold ${status === 'SUCCESS' ? 'bg-green-100 text-green-700' :
                                            status === 'PENDING' ? 'bg-amber-100 text-amber-700' :
                                                'bg-red-100 text-red-700'
                                            }`}>
                                            {status === 'SUCCESS' && <CheckCircle className="w-2.5 h-2.5" />}
                                            {status === 'PENDING' && <Clock className="w-2.5 h-2.5" />}
                                            {(status === 'FAILED' || status === 'EXPIRED') && <XCircle className="w-2.5 h-2.5" />}
                                            {status}
                                        </span>
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>

            <div className="p-3 border-t border-stone-200 flex flex-col sm:flex-row justify-between items-center bg-stone-50 gap-3 text-xs">
                <div className="flex items-center gap-2 text-stone-500">
                    <span>Tampilkan</span>
                    <select value={itemsPerPage} onChange={(e) => setItemsPerPage(Number(e.target.value))} className="bg-white border border-stone-200 rounded px-1.5 py-1 outline-none focus:border-stone-400">
                        <option value={10}>10</option>
                        <option value={50}>50</option>
                    </select>
                </div>
                <div className="flex items-center gap-1">
                    <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1} className="p-1 rounded bg-white border border-stone-200 text-stone-500 disabled:opacity-50 hover:bg-stone-100"><ChevronLeft className="w-4 h-4" /></button>
                    <span className="px-3 font-medium text-stone-600">Hal {currentPage} / {totalPages || 1}</span>
                    <button onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages || totalPages === 0} className="p-1 rounded bg-white border border-stone-200 text-stone-500 disabled:opacity-50 hover:bg-stone-100"><ChevronRight className="w-4 h-4" /></button>
                </div>
            </div>
        </div>
    )
}