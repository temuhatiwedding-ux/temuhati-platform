'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Users, Wallet, LogOut, LayoutTemplate } from 'lucide-react'

export default function AdminSidebar({ user, profile }: { user: any, profile: any }) {
    const pathname = usePathname()

    const menuItems = [
        { name: 'Klien & Undangan', href: '/admin', icon: Users },
        { name: 'Transaksi', href: '/admin/transactions', icon: Wallet },
        { name: 'Template', href: '/admin/templates', icon: LayoutTemplate },
    ]

    return (
        <aside className="w-64 bg-white border-r border-stone-200 h-full flex flex-col shrink-0">
            {/* LOGO */}
            <div className="h-16 flex items-center px-6 border-b border-stone-200 shrink-0">
                <div className="flex items-center gap-2.5">
                    <img src="/icon.svg" alt="Logo" className="w-7 h-7 object-contain" />
                    <span className="text-lg font-bold text-stone-800 tracking-tight">Admin Panel</span>
                </div>
            </div>

            {/* MENU ITEMS */}
            <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
                {menuItems.map((item) => {
                    const isActive = pathname === item.href
                    const Icon = item.icon

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive
                                ? 'bg-stone-100 text-stone-900'
                                : 'text-stone-500 hover:bg-stone-50 hover:text-stone-800'
                                }`}
                        >
                            <Icon className={`w-4 h-4 ${isActive ? 'text-stone-800' : 'text-stone-400'}`} />
                            {item.name}
                        </Link>
                    )
                })}
            </nav>

            {/* PROFILE & LOGOUT */}
            <div className="p-4 border-t border-stone-200 shrink-0">
                <div className="px-3 mb-3">
                    <p className="text-xs font-semibold text-stone-800 truncate">{profile?.full_name || 'Admin'}</p>
                    <p className="text-[10px] text-stone-500 truncate">{user?.email}</p>
                </div>
                {/* Sesuaikan action form ini dengan route logout lu */}
                <form action="/auth/logout" method="post">
                    <button type="submit" className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-sm font-medium text-stone-500 hover:bg-red-50 hover:text-red-600 transition-colors">
                        <LogOut className="w-4 h-4" />
                        Keluar
                    </button>
                </form>
            </div>
        </aside>
    )
}