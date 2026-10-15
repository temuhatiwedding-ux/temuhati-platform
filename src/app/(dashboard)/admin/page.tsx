import { createClient } from '@/utils/supabase/server'
import { Users, CheckCircle, Wallet } from 'lucide-react'
import ClientTable from '@/components/admin/ClientTable'

export const dynamic = 'force-dynamic'

export default async function AdminDashboardPage() {
    const supabase = await createClient()

    // Tarik data undangan klien
    const { data: invitations } = await supabase
        .from('invitations')
        .select('*')
        .order('created_at', { ascending: false })

    // Tarik data transaksi
    const { data: transactions } = await supabase
        .from('transactions')
        .select('amount, status')
        .eq('status', 'SUCCESS')

    const { data: templates } = await supabase
        .from('templates')
        .select('id, name')

    const totalPendapatan = transactions?.reduce((sum, trx) => sum + (trx.amount || 0), 0) || 0
    const totalPublished = invitations?.filter((inv: any) => inv.status === 'PUBLISHED').length || 0

    return (
        <div className="p-8 max-w-7xl mx-auto">
            {/* --- HEADER --- */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-stone-900">Manajemen Klien & Undangan</h1>
                <p className="text-stone-500 mt-1">Pantau performa dan kelola data seluruh klien TemuHati.</p>
            </div>

            {/* --- WIDGET STATISTIK --- */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200 flex items-start gap-4">
                    <div className="bg-blue-50 text-blue-600 p-3 rounded-xl">
                        <Users className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-stone-500 mb-1">Total Klien</p>
                        <h3 className="text-2xl font-bold text-stone-900">{invitations?.length || 0}</h3>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200 flex items-start gap-4">
                    <div className="bg-green-50 text-green-600 p-3 rounded-xl">
                        <CheckCircle className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-stone-500 mb-1">Undangan Aktif</p>
                        <h3 className="text-2xl font-bold text-stone-900">{totalPublished}</h3>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200 flex items-start gap-4">
                    <div className="bg-amber-50 text-amber-600 p-3 rounded-xl">
                        <Wallet className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-stone-500 mb-1">Total Pendapatan</p>
                        <h3 className="text-2xl font-bold text-stone-900">
                            {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(totalPendapatan)}
                        </h3>
                    </div>
                </div>
            </div>

            {/* --- TABEL KOMPONEN --- */}
            <ClientTable
                invitations={invitations || []}
                templates={templates || []}
            />
        </div>
    )
}