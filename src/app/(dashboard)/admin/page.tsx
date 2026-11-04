import { createClient } from '@/utils/supabase/server'
import { createClient as createAdminClient } from '@supabase/supabase-js' // 👉 Import tambahan
import ClientTable from '@/components/admin/ClientTable'

export const dynamic = 'force-dynamic'

export default async function AdminDashboardPage() {
    // Client standar (kalau lu mau cek auth/session nanti)
    const supabase = await createClient()

    // 👇 1. Bikin Client Dewa (Admin) untuk menembus RLS
    const supabaseAdmin = createAdminClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    // 👇 2. Tarik data undangan & profil pakai supabaseAdmin
    const { data: invitations } = await supabaseAdmin
        .from('invitations')
        .select(`
            *,
            profiles ( email, phone_number ) 
        `)
        .order('created_at', { ascending: false })

    // Tarik data template (Bisa pakai yang admin juga)
    const { data: templates } = await supabaseAdmin
        .from('templates')
        .select('id, name')

    // Hitung statistik dasar
    const totalClients = invitations?.length || 0
    const activeInvites = invitations?.filter(inv => inv.status === 'PUBLISHED').length || 0

    return (
        <div className="p-4 md:p-8 max-w-[1600px] mx-auto min-h-screen">

            {/* HEADER COMPACT & SLEEK */}
            <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <h1 className="text-xl font-bold text-stone-800 tracking-tight">Klien & Undangan</h1>
                    <p className="text-xs text-stone-500 mt-1">Kelola data klien, status tautan, dan akses undangan.</p>
                </div>

                {/* STATISTIK MINI */}
                <div className="flex items-center gap-2">
                    <div className="bg-white border border-stone-200 px-3 py-1.5 rounded-md flex items-center gap-2 shadow-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                        <span className="text-[11px] text-stone-500 font-medium uppercase tracking-wider">
                            Total Klien: <strong className="text-stone-800 text-xs ml-1">{totalClients}</strong>
                        </span>
                    </div>
                    <div className="bg-white border border-stone-200 px-3 py-1.5 rounded-md flex items-center gap-2 shadow-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                        <span className="text-[11px] text-stone-500 font-medium uppercase tracking-wider">
                            Aktif: <strong className="text-stone-800 text-xs ml-1">{activeInvites}</strong>
                        </span>
                    </div>
                </div>
            </div>

            {/* TABEL CLIENT */}
            <ClientTable
                invitations={invitations || []}
                templates={templates || []}
            />

        </div>
    )
}