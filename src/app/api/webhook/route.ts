import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(request: Request) {
    try {
        const data = await request.json()

        // Ambil data dari payload kiriman simulasi / midtrans
        const { order_id, transaction_status, slug, package_type } = data

        if (transaction_status === 'capture' || transaction_status === 'settlement') {

            const pkgType: string = package_type || "basic"
            const hasQr = pkgType === 'premium' || pkgType === 'vip'
            const hasSelfie = pkgType === 'vip'

            // 1. Update status transaksi jadi settlement (lunas)
            await supabase.from('transactions')
                .update({ status: 'success', payment_channel: 'MIDTRANS' }) // ✅ Kasih tau juga channelnya
                .eq('order_id', order_id)
            // 2. Update undangan & aktifkan Add-on
            await supabase.from('invitations').update({
                status: 'PUBLISHED',
                payment_status: 'PAID',
                has_qr_addon: hasQr,
                has_guestbook_addon: hasQr,
                has_selfie_addon: hasSelfie
            }).eq('slug', slug)
        }

        return NextResponse.json({ status: 'success' })
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}