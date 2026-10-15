import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import AdminSidebar from '@/components/admin/AdminSidebar'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) redirect('/login')

    // Pengecekan Admin dipusatkan di Layout
    const { data: profile } = await supabase
        .from('profiles')
        .select('role, full_name')
        .eq('id', user.id)
        .single()

    if (profile?.role !== 'admin') {
        redirect('/dashboard')
    }

    return (
        <div className="flex h-[100dvh] bg-stone-50 overflow-hidden font-sans text-stone-900 w-full relative">
            <AdminSidebar user={user} profile={profile} />
            <main className="flex-1 overflow-y-auto">
                {children}
            </main>
        </div>
    )
}