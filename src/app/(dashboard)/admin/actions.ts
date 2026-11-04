'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { S3Client, DeleteObjectsCommand } from "@aws-sdk/client-s3"

export async function updateClientAction(formData: FormData) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) return { error: 'Unauthorized' }

    const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()

    if (profile?.role !== 'admin') return { error: 'Unauthorized' }

    const id = formData.get('id') as string

    // Bangun payload secara dinamis
    const updatePayload: any = { updated_at: new Date().toISOString() }

    if (formData.has('slug')) updatePayload.slug = formData.get('slug')
    if (formData.has('groom_name')) updatePayload.groom_name = formData.get('groom_name')
    if (formData.has('bride_name')) updatePayload.bride_name = formData.get('bride_name')
    if (formData.has('template_id')) updatePayload.template_id = formData.get('template_id')
    if (formData.has('name_order')) updatePayload.name_order = formData.get('name_order')
    if (formData.has('status')) updatePayload.status = formData.get('status')
    if (formData.has('payment_status')) updatePayload.payment_status = formData.get('payment_status')
    const selfieActive = formData.get('has_selfie_addon') === 'on'
    updatePayload.has_qr_addon = selfieActive ? true : (formData.get('has_qr_addon') === 'on')
    updatePayload.has_selfie_addon = selfieActive

    const { error } = await supabase
        .from('invitations')
        .update(updatePayload)
        .eq('id', id)

    if (error) throw new Error('Gagal update data')

    revalidatePath('/admin')
}
export async function forcePaidAction(formData: FormData) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return { error: 'Unauthorized' }

    const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
    if (profile?.role !== 'admin') return { error: 'Unauthorized' }

    const invitation_id = formData.get('invitation_id') as string
    const slug = formData.get('slug') as string
    const client_user_id = formData.get('client_user_id') as string

    const package_type = formData.get('package_type') as string
    const payment_channel = formData.get('payment_channel') as string
    const amount = parseInt(formData.get('amount') as string) || 0
    const admin_notes = formData.get('admin_notes') as string

    // Generate Invoice ID unik untuk manual payment
    const order_id = `MANUAL-${Date.now()}`

    // 1. Rekam jejak audit di tabel transactions
    const { error: txError } = await supabase.from('transactions').insert({
        order_id,
        slug,
        user_id: client_user_id,
        package_type,
        amount,
        status: 'PAID',
        payment_channel,
        admin_notes,
        handled_by: user.id
    })

    if (txError) throw new Error(`Gagal mencatat transaksi: ${txError.message}`)

    // 2. Atur Addon berdasarkan pilihan paket
    const has_qr_addon = package_type === 'premium' || package_type === 'vip'
    const has_selfie_addon = package_type === 'vip'

    // 3. Eksekusi status Publikasi & Fitur
    const { error: invError } = await supabase.from('invitations').update({
        payment_status: 'PAID',
        status: 'PUBLISHED',
        has_qr_addon,
        has_selfie_addon,
        updated_at: new Date().toISOString()
    }).eq('id', invitation_id)

    if (invError) throw new Error(`Gagal update undangan: ${invError.message}`)

    revalidatePath('/admin')
}
export async function toggleSuspendAction(formData: FormData) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return { error: 'Unauthorized' }

    const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
    if (profile?.role !== 'admin') return { error: 'Unauthorized' }

    const invitation_id = formData.get('invitation_id') as string
    const current_status = formData.get('current_status') as string
    const suspend_reason = formData.get('suspend_reason') as string

    // Jika sedang di-suspend, kembalikan ke PUBLISHED. Jika tidak, jadikan SUSPENDED
    const new_status = current_status === 'SUSPENDED' ? 'PUBLISHED' : 'SUSPENDED'

    const updatePayload: any = {
        status: new_status,
        updated_at: new Date().toISOString()
    }

    // Hanya simpan alasan saat men-suspend. Kosongkan lagi kalau suspend dibuka.
    if (new_status === 'SUSPENDED') {
        updatePayload.suspend_reason = suspend_reason
    } else {
        updatePayload.suspend_reason = null
    }

    const { error } = await supabase.from('invitations').update(updatePayload).eq('id', invitation_id)

    if (error) throw new Error(error.message)

    revalidatePath('/admin')
}

export async function deleteInvitationAction(formData: FormData) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return { error: 'Unauthorized' }

    const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
    if (profile?.role !== 'admin') return { error: 'Unauthorized' }

    const invitation_id = formData.get('invitation_id') as string

    // 1. AMBIL DATA UNDANGAN SEBELUM DIHAPUS
    const { data: inv } = await supabase
        .from('invitations')
        .select('content_data')
        .eq('id', invitation_id)
        .single()

    if (inv?.content_data) {
        const content = inv.content_data as any;

        // 2. KUMPULKAN SEMUA URL FILE DARI CONTENT_DATA
        const urlsToCheck = [
            content.coverPhoto,
            content.bgPhoto,
            content.bridePhoto,
            content.groomPhoto,
            content.akadPhoto,
            content.resepsiPhoto,
            content.loveStoryPhoto,
            content.musicUrl,
            ...(content.sections?.gallery?.photos || []),
            ...(content.heroPhotos || [])
        ].filter(Boolean); // Filter null/undefined

        const r2BaseUrl = process.env.NEXT_PUBLIC_R2_URL || '';

        console.log("=== DEBUG R2 DELETE ===");
        console.log("Base URL:", r2BaseUrl);
        console.log("URL mentah dari DB:", urlsToCheck);

        const keysToDelete = urlsToCheck
            .map(url => {
                try {
                    if (url.includes(r2BaseUrl)) {
                        const parsedUrl = new URL(url);
                        let key = parsedUrl.pathname;
                        if (key.startsWith('/')) key = key.substring(1);
                        return decodeURIComponent(key);
                    }
                    return null;
                } catch {
                    return null;
                }
            })
            .filter(Boolean)
            .filter(key =>
                !key?.includes('dummy-photos/') &&
                !key?.includes('master-music/')
            );

        console.log("Key yang difilter dan siap dihapus:", keysToDelete);
        console.log("=======================");

        // 4. EKSEKUSI HAPUS MASSAL KE CLOUDFLARE R2
        if (keysToDelete.length > 0) {
            try {
                const s3 = new S3Client({
                    region: "auto",
                    endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
                    credentials: {
                        accessKeyId: process.env.R2_ACCESS_KEY_ID!,
                        secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
                    },
                    forcePathStyle: true
                });

                const response = await s3.send(new DeleteObjectsCommand({
                    Bucket: process.env.R2_BUCKET_NAME!,
                    Delete: {
                        Objects: keysToDelete.map(key => ({ Key: key as string })),
                        Quiet: false // Set false biar kalau ada file yang gagal dihapus R2 ngasih laporan
                    }
                }));

                console.log("Respon R2:", response.Deleted);
            } catch (err) {
                // Sekarang error-nya kita munculin di terminal server biar kelihatan!
                console.error("GAGAL MENGHAPUS DI R2:", err);
            }
        }
    }

    // 5. HAPUS PERMANEN DARI SUPABASE (Cascade akan jalan di sini)
    const { error } = await supabase.from('invitations').delete().eq('id', invitation_id)

    if (error) {
        throw new Error(`Gagal menghapus database: ${error.message}`)
    }

    revalidatePath('/admin')
}