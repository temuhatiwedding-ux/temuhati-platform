import { createClient as createAdminClient } from '@supabase/supabase-js'
import TemplateTable from '@/components/admin/TemplateTable'

export const dynamic = 'force-dynamic'

export default async function TemplatesPage() {
    const supabaseAdmin = createAdminClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    const { data: templates } = await supabaseAdmin
        .from('templates')
        .select('*')
        .order('created_at', { ascending: false })

    return (
        <div className="p-4 md:p-8 max-w-[1600px] mx-auto min-h-screen">
            <div className="mb-6">
                <h1 className="text-xl font-bold text-stone-800 tracking-tight">Manajemen Template</h1>
                <p className="text-xs text-stone-500 mt-1">Kelola harga paket untuk setiap template.</p>
            </div>

            <TemplateTable templates={templates || []} />
        </div>
    )
}