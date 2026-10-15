import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(request: Request) {
    try {
        const { slug, packageType, userId } = await request.json()

        // 1. Ambil data undangan untuk tahu dia pakai template apa dan statusnya
        const { data: inv, error: invError } = await supabase
            .from('invitations')
            .select('template_id, payment_status, has_qr_addon, has_selfie_addon')
            .eq('slug', slug)
            .single()

        if (invError || !inv) throw new Error('Undangan tidak ditemukan')

        // 2. Ambil harga dari tabel templates berdasarkan template_id
        const { data: template, error: tplError } = await supabase
            .from('templates')
            .select('*')
            .eq('id', inv.template_id)
            .single()

        if (tplError || !template) throw new Error('Harga template tidak ditemukan')

        // 3. Hitung Value Paket yang sudah dimiliki (Current Package)
        let currentVal = 0
        if (inv.payment_status === 'PAID') {
            if (inv.has_selfie_addon) currentVal = template.price_vip
            else if (inv.has_qr_addon) currentVal = template.price_premium
            else currentVal = template.price_basic
        }

        // 4. Tentukan Harga Target Paket yang mau dibeli
        let targetVal = 0
        if (packageType === 'basic') targetVal = template.price_basic
        else if (packageType === 'premium') targetVal = template.price_premium
        else if (packageType === 'vip') targetVal = template.price_vip

        // 5. Hitung Selisih Harga (Upgrade)
        const finalPrice = targetVal - currentVal

        if (finalPrice <= 0) {
            return NextResponse.json({ error: 'Paket ini sudah dimiliki atau tidak valid untuk di-upgrade.' }, { status: 400 })
        }

        const orderId = `ORDER-${slug.toUpperCase()}-${Date.now()}`

        // 6. Insert transaksi dengan harga yang dihitung oleh SERVER (Super Aman 🔒)
        const { error: txError } = await supabase.from('transactions').insert({
            order_id: orderId,
            slug: slug,
            user_id: userId || null,
            package_type: packageType,
            amount: finalPrice,
            status: 'pending'
        })

        if (txError) throw txError

        // 7. Return URL Redirect
        const dummyToken = `dummy-token-${orderId}`
        const dummyRedirectUrl = `/payment-simulation?order_id=${orderId}&package=${packageType}&slug=${slug}`

        return NextResponse.json({ token: dummyToken, redirect_url: dummyRedirectUrl })

    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}