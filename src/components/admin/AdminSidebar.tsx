'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Users, Wallet, Palette, LogOut, ArrowLeft } from 'lucide-react'

export default function AdminSidebar({ user, profile }: { user: any, profile: any }) {
    const pathname = usePathname()

    const menus = [
        { name: 'Klien & Undangan', href: '/admin', icon: Users },
        { name: 'Transaksi', href: '/admin/transaksi', icon: Wallet },
        { name: 'Template & Paket', href: '/admin/templates', icon: Palette },
    ]

    return (
        <aside className="w-64 bg-white border-r border-stone-200 flex flex-col h-full flex-shrink-0 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
            {/* Header / Logo Admin */}
            <div className="p-6 border-b border-stone-200">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center shadow-sm shadow-red-200">
                        <span className="text-white font-bold text-sm">A</span>
                    </div>
                    <span className="font-bold text-stone-800 text-lg tracking-tight">Admin Panel</span>
                </div>
            </div>

            {/* Navigasi Menu */}
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                {menus.map((menu) => {
                    const isActive = pathname === menu.href
                    const Icon = menu.icon
                    return (
                        <Link
                            key={menu.name}
                            href={menu.href}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${isActive ? 'bg-red-50 text-red-600 border border-red-100 shadow-sm' : 'text-stone-600 hover:bg-stone-50 hover:text-stone-900 border border-transparent'}`}
                        >
                            <Icon className="w-5 h-5" /> {menu.name}
                        </Link>
                    )
                })}
            </nav>

            {/* Profil & Tombol Keluar */}
            <div className="p-4 border-t border-stone-200 mt-auto space-y-3">
                <div className="px-4 py-2 mb-2">
                    <p className="text-xs font-bold text-stone-800 truncate">{profile?.full_name || 'Admin'}</p>
                    <p className="text-[10px] text-stone-500 uppercase tracking-wider mt-0.5">{profile?.role}</p>
                </div>

                <Link
                    href="/dashboard"
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-stone-600 hover:bg-stone-100 transition-colors border border-transparent"
                >
                    <ArrowLeft className="w-4 h-4" /> Mode Client
                </Link>

                <form action="/auth/logout" method="post">
                    <button type="submit" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-red-600 bg-red-50 hover:bg-red-100 border border-red-100/50 transition-all">
                        <LogOut className="w-4 h-4" /> Keluar
                    </button>
                </form>
            </div>
        </aside>
    )
}