'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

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