import { createClient as createAdminClient } from '@supabase/supabase-js'
import TransactionTable from '@/components/admin/TransactionTable'

export const dynamic = 'force-dynamic'

export default async function TransactionsPage() {
    const supabaseAdmin = createAdminClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    // Tarik data transaksi, join dengan info profil pembayar
    const { data: transactions } = await supabaseAdmin
        .from('transactions')
        .select(`
            *,
            profiles ( email, phone_number, full_name )
        `)
        .order('created_at', { ascending: false })

    // Hitung pendapatan (Asumsi status berhasil adalah 'SUCCESS' atau 'PAID')
    const totalRevenue = transactions
        ?.filter(t => {
            const status = (t.status || '').toUpperCase()
            // Kita tampung juga 'SETTLEMENT' jaga-jaga kalau ada data lama
            return status === 'SUCCESS' || status === 'PAID' || status === 'SETTLEMENT'
        })
        .reduce((sum, t) => sum + (Number(t.amount) || 0), 0) || 0

    // Format Rupiah
    const formattedRevenue = new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0
    }).format(totalRevenue)

    return (
        <div className="p-4 md:p-8 max-w-[1600px] mx-auto min-h-screen">

            {/* HEADER COMPACT */}
            <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <h1 className="text-xl font-bold text-stone-800 tracking-tight">Riwayat Transaksi</h1>
                    <p className="text-xs text-stone-500 mt-1">Pantau pembayaran, konfirmasi manual, dan total pendapatan.</p>
                </div>

                {/* STATISTIK PENDAPATAN */}
                <div className="flex items-center gap-2">
                    <div className="bg-white border border-stone-200 px-4 py-2 rounded-md flex items-center gap-2 shadow-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                        <span className="text-xs text-stone-500 font-medium uppercase tracking-wider">
                            Total Pendapatan: <strong className="text-stone-800 text-sm ml-1">{formattedRevenue}</strong>
                        </span>
                    </div>
                </div>
            </div>

            {/* TABEL TRANSAKSI (Menyusul) */}
            <TransactionTable transactions={transactions || []} />

        </div>
    )
}