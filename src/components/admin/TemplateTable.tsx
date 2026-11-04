'use client'

import { useState, useMemo, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import EditTemplateModal from './EditTemplateModal'
import { Search, Filter, ChevronLeft, ChevronRight } from 'lucide-react'

function formatRupiah(amount: number) {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount || 0)
}

export default function TemplateTable({ templates }: { templates: any[] }) {
    const router = useRouter()
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedTemplate, setSelectedTemplate] = useState<any>(null)

    // State untuk Search & Filter
    const [searchQuery, setSearchQuery] = useState('')
    const [statusFilter, setStatusFilter] = useState('ALL') // 'ALL', 'ACTIVE', 'INACTIVE'

    // State untuk Paginasi
    const [currentPage, setCurrentPage] = useState(1)
    const [pageSize, setPageSize] = useState(10)

    // Reset ke halaman 1 kalau pencarian, filter, atau jumlah per halaman diganti
    useEffect(() => {
        setCurrentPage(1)
    }, [searchQuery, statusFilter, pageSize])

    const handleEdit = (tpl: any) => {
        setSelectedTemplate(tpl)
        setIsModalOpen(true)
    }

    const handleSave = async (updatedData: any) => {
        await fetch('/api/admin/templates', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData)
        })
        router.refresh()
    }

    // Filter & Kunci Urutan
    const filteredAndSortedTemplates = useMemo(() => {
        return templates
            .filter((tpl) => {
                const matchSearch = tpl.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    tpl.id.toLowerCase().includes(searchQuery.toLowerCase())
                const matchStatus = statusFilter === 'ALL'
                    ? true
                    : statusFilter === 'ACTIVE'
                        ? tpl.is_active !== false
                        : tpl.is_active === false

                return matchSearch && matchStatus
            })
            .sort((a, b) => a.name.localeCompare(b.name))
    }, [templates, searchQuery, statusFilter])

    // Hitung total dan potong data sesuai paginasi
    const totalData = filteredAndSortedTemplates.length
    const totalPages = Math.ceil(totalData / pageSize) || 1
    const paginatedTemplates = filteredAndSortedTemplates.slice(
        (currentPage - 1) * pageSize,
        currentPage * pageSize
    )

    return (
        <div className="space-y-4">
            {/* FITUR PENCARIAN & FILTER */}
            <div className="flex flex-col sm:flex-row gap-3 justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-stone-200">
                <div className="relative w-full sm:w-80">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                    <input
                        type="text"
                        placeholder="Cari ID / Nama Template..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 text-sm border border-stone-200 rounded-lg outline-none focus:border-stone-400 focus:ring-[3px] focus:ring-stone-100 transition-all"
                    />
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                    <Filter className="w-4 h-4 text-stone-400 hidden sm:block" />
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="w-full sm:w-auto px-4 py-2 text-sm border border-stone-200 rounded-lg outline-none focus:border-stone-400 cursor-pointer font-medium text-stone-700 bg-white"
                    >
                        <option value="ALL">Semua Status</option>
                        <option value="ACTIVE">Aktif Saja</option>
                        <option value="INACTIVE">Nonaktif Saja</option>
                    </select>
                </div>
            </div>

            {/* TABEL DATA & PAGINASI */}
            <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden flex flex-col">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs text-stone-600 whitespace-nowrap">
                        <thead className="bg-stone-50 text-stone-900 border-b border-stone-200">
                            <tr>
                                <th className="px-4 py-3 font-semibold">ID & Nama Template</th>
                                {/* 👉 1. TAMBAH HEADER KATEGORI */}
                                <th className="px-4 py-3 font-semibold">Kategori</th>
                                <th className="px-4 py-3 font-semibold">Status</th>
                                <th className="px-4 py-3 font-semibold">Harga Basic</th>
                                <th className="px-4 py-3 font-semibold">Harga Premium</th>
                                <th className="px-4 py-3 font-semibold">Harga VIP</th>
                                <th className="px-4 py-3 font-semibold text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-100">
                            {paginatedTemplates.length === 0 ? (
                                <tr>
                                    {/* 👉 2. UBAH colSpan DARI 6 JADI 7 */}
                                    <td colSpan={7} className="text-center py-8 text-stone-400">
                                        Data tidak ditemukan.
                                    </td>
                                </tr>
                            ) : paginatedTemplates.map((tpl: any) => (
                                <tr key={tpl.id} className="hover:bg-stone-50 bg-white">
                                    <td className="px-4 py-3">
                                        <div className="font-bold text-stone-800 text-sm">{tpl.name}</div>
                                        <div className="text-stone-400 font-mono text-[10px] mt-0.5">{tpl.id}</div>
                                    </td>

                                    {/* 👉 3. TAMBAH ISI DATA KATEGORI */}
                                    <td className="px-4 py-3">
                                        <span className="inline-block px-2.5 py-1 text-[10px] font-bold rounded-md bg-stone-100 text-stone-600 border border-stone-200">
                                            {tpl.category || 'Tema Undangan'}
                                        </span>
                                    </td>

                                    <td className="px-4 py-3">
                                        <span className={`inline-block px-2 py-1 text-[10px] font-bold rounded ${tpl.is_active !== false ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                            {tpl.is_active !== false ? 'AKTIF' : 'NONAKTIF'}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 font-medium text-stone-700">{formatRupiah(tpl.price_basic)}</td>
                                    <td className="px-4 py-3 font-medium text-stone-700">{formatRupiah(tpl.price_premium)}</td>
                                    <td className="px-4 py-3 font-medium text-stone-700">{formatRupiah(tpl.price_vip)}</td>
                                    <td className="px-4 py-3 text-center">
                                        <button
                                            onClick={() => handleEdit(tpl)}
                                            className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded text-[10px] font-bold transition-colors"
                                        >
                                            Edit
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* PAGINATION FOOTER */}
                <div className="flex flex-col sm:flex-row justify-between items-center p-4 border-t border-stone-200 bg-stone-50 gap-4">
                    <div className="flex items-center gap-2 text-xs text-stone-600 font-medium">
                        <span>Tampilkan</span>
                        <select
                            value={pageSize}
                            onChange={(e) => setPageSize(Number(e.target.value))}
                            className="border border-stone-300 rounded-md px-2 py-1 outline-none focus:border-stone-400 bg-white cursor-pointer"
                        >
                            <option value={10}>10</option>
                            <option value={50}>50</option>
                            <option value={100}>100</option>
                        </select>
                        <span>dari {totalData} data</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <span className="text-xs text-stone-600 font-bold">
                            Hal {currentPage} / {totalPages}
                        </span>
                        <div className="flex items-center gap-1">
                            <button
                                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                disabled={currentPage === 1}
                                className="p-1.5 border border-stone-300 rounded-md hover:bg-stone-200 disabled:opacity-40 disabled:cursor-not-allowed bg-white text-stone-700 transition-colors"
                            >
                                <ChevronLeft className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                disabled={currentPage === totalPages}
                                className="p-1.5 border border-stone-300 rounded-md hover:bg-stone-200 disabled:opacity-40 disabled:cursor-not-allowed bg-white text-stone-700 transition-colors"
                            >
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <EditTemplateModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                template={selectedTemplate}
                onSave={handleSave}
            />
        </div>
    )
}