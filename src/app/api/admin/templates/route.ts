import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function PUT(request: Request) {
    try {
        const { id, price_basic, price_premium, price_vip, is_active, thumbnail_url, category } = await request.json()

        const { error } = await supabaseAdmin
            .from('templates')
            .update({ price_basic, price_premium, price_vip, is_active, thumbnail_url, category }) // Masukkan ke dalam update
            .eq('id', id)

        if (error) throw error
        return NextResponse.json({ success: true })
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}