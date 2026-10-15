'use client'

import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import { MoreVertical, Edit3, CheckCircle, Ban, Trash2, LogIn } from 'lucide-react'
import EditClientModal from './EditClientModal'

export default function ClientTable({ invitations, templates }: { invitations: any[], templates: any[] }) {
    const [openMenuId, setOpenMenuId] = useState<string | null>(null)
    const [editData, setEditData] = useState<any>(null)
    const menuRef = useRef<HTMLDivElement>(null)

    // Deteksi klik di luar dropdown untuk menutup menu
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setOpenMenuId(null)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-visible">
            <div className="px-6 py-5 border-b border-stone-200 flex justify-between items-center bg-white rounded-t-2xl">
                <h2 className="text-lg font-bold text-stone-800">Daftar Undangan Klien</h2>
            </div>

            <div className="overflow-visible min-h-[300px]">
                <table className="w-full text-left text-sm text-stone-600">
                    <thead className="bg-stone-50 border-b border-stone-200">
                        <tr>
                            <th className="px-6 py-4 font-semibold text-stone-900">Pasangan & ID</th>
                            <th className="px-6 py-4 font-semibold text-stone-900">URL URL</th>
                            <th className="px-6 py-4 font-semibold text-stone-900">Paket & Tema</th>
                            <th className="px-6 py-4 font-semibold text-stone-900">Status</th>
                            <th className="px-6 py-4 font-semibold text-stone-900 text-center">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                        {invitations?.map((inv: any) => {
                            let packageName = 'Basic'
                            if (inv.has_selfie_addon) packageName = 'VIP'
                            else if (inv.has_qr_addon) packageName = 'Premium'

                            return (
                                <tr key={inv.id} className="hover:bg-stone-50/80 transition-colors bg-white relative">
                                    <td className="px-6 py-4">
                                        <div className="font-bold text-stone-900">
                                            {(inv.groom_name || 'Groom') + ' & ' + (inv.bride_name || 'Bride')}
                                        </div>
                                        <div className="text-xs font-medium text-stone-400 mt-1">
                                            {inv.user_id.substring(0, 8)}...
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <Link href={`/${inv.slug}`} target="_blank" className="text-blue-600 hover:text-blue-800 font-medium">
                                            /{inv.slug}
                                        </Link>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="font-bold text-stone-800">{packageName}</div>
                                        <div className="text-xs font-medium text-stone-500 mt-1 capitalize">
                                            {inv.template_id?.replace('-', ' ')}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-block px-2.5 py-1 text-[10px] rounded-md font-bold tracking-wider uppercase mb-1
                                            ${inv.payment_status === 'PAID' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                                            {inv.payment_status}
                                        </span>
                                        <br />
                                        <span className={`inline-block px-2.5 py-1 text-[10px] rounded-md font-bold tracking-wider uppercase
                                            ${inv.status === 'PUBLISHED' ? 'bg-blue-100 text-blue-700' :
                                                inv.status === 'SUSPENDED' ? 'bg-red-100 text-red-700' : 'bg-stone-100 text-stone-600'}`}>
                                            {inv.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <div className="relative inline-block text-left" ref={openMenuId === inv.id ? menuRef : null}>
                                            <button
                                                onClick={() => setOpenMenuId(openMenuId === inv.id ? null : inv.id)}
                                                className="p-2 text-stone-400 hover:bg-stone-100 hover:text-stone-700 rounded-lg transition-colors"
                                            >
                                                <MoreVertical className="w-5 h-5" />
                                            </button>

                                            {/* DROPDOWN MENU */}
                                            {openMenuId === inv.id && (
                                                <div className="absolute right-8 top-0 z-50 w-48 bg-white border border-stone-200 shadow-xl rounded-xl overflow-hidden animate-in fade-in zoom-in-95 duration-100">

                                                    {/* GANTI <button> LOGIN AS CLIENT MENJADI <Link> INI */}
                                                    <Link
                                                        href={`/dashboard?clientId=${inv.user_id}`}
                                                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-stone-600 hover:bg-stone-50 transition-colors text-left"
                                                    >
                                                        <LogIn className="w-4 h-4 text-blue-500" />
                                                        Login as Client
                                                    </Link>
                                                    <button
                                                        onClick={() => {
                                                            setEditData(inv)
                                                            setOpenMenuId(null)
                                                        }}
                                                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-stone-600 hover:bg-stone-50 transition-colors text-left"
                                                    >
                                                        <Edit3 className="w-4 h-4 text-stone-500" />
                                                        Edit Detail & Slug
                                                    </button>

                                                    <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-stone-600 hover:bg-stone-50 transition-colors text-left">
                                                        <CheckCircle className="w-4 h-4 text-green-500" />
                                                        Force Paid
                                                    </button>

                                                    <div className="h-px bg-stone-200 my-1"></div>

                                                    <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors text-left">
                                                        <Ban className="w-4 h-4 text-red-500" />
                                                        Suspend Link
                                                    </button>

                                                    <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors text-left">
                                                        <Trash2 className="w-4 h-4 text-red-500" />
                                                        Hapus Permanen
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
            <EditClientModal
                editData={editData}
                templates={templates}
                onClose={() => setEditData(null)}
            />
        </div>
    )
}