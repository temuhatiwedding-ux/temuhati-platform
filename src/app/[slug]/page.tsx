export const dynamic = 'force-dynamic' // <--- INI OBATNYA BIAR GAK KENA CACHE

import { notFound } from 'next/navigation'
import { createClient } from '@supabase/supabase-js'
import TemplateRenderer from '@/components/templates/TemplateRenderer'
import { Metadata } from 'next'
import { Lock, Ban } from 'lucide-react'

// Inisialisasi Supabase satu kali di luar fungsi
const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

type Props = {
    params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params
    // Tambahkan name_order di query select
    const { data } = await supabase.from('invitations').select('groom_name, bride_name, content_data, name_order').eq('slug', slug).single()

    if (!data) return { title: 'Undangan Pernikahan' }

    // Tentukan urutan nama untuk judul tab browser
    const isBrideFirst = data.name_order === 'wanita-pria'
    const name1 = isBrideFirst ? data.bride_name : data.groom_name
    const name2 = isBrideFirst ? data.groom_name : data.bride_name

    const title = `The Wedding of ${name1} & ${name2}`
    const coverImage = data.content_data?.coverPhoto || data.content_data?.bgPhoto || `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/default-cover.jpg`

    return {
        title: title,
        description: 'Tanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami.',
        openGraph: { title, description: 'Tanpa mengurangi rasa hormat...', images: [coverImage], type: 'website' },
    }
}
export default async function InvitationPage({ params }: Props) {
    const { slug } = await params

    const { data: invitation } = await supabase
        .from('invitations')
        .select('*')
        .eq('slug', slug)
        .single()

    if (!invitation) {
        notFound()
    }

    // 2. CEK STATUS (Udah gw bikin kebal huruf besar/kecil)
    const currentStatus = invitation.status?.toUpperCase()
    const currentPayment = invitation.payment_status?.toUpperCase()

    const isDraft = currentStatus === 'DRAFT' || currentPayment === 'UNPAID'
    const isSuspended = currentStatus === 'SUSPENDED'

    // ==========================================
    // OPSI "KASIH KERAS": BLOKIR TOTAL AKSES
    // ==========================================
    if (isDraft) {
        return (
            <div className="min-h-[100dvh] bg-[#FBFBF9] flex items-center justify-center p-4">
                <div className="bg-white border border-[#D1E0D7] rounded-[2rem] p-8 max-w-sm w-full text-center shadow-xl">
                    <div className="w-16 h-16 bg-[#F8D7DA]/50 border border-[#F5C2C7] rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-sm">
                        <Lock className="w-7 h-7 text-[#842029]" />
                    </div>
                    <h2 className="text-xl font-bold text-[#3A4B40] mb-2 tracking-tight">Undangan Terkunci</h2>
                    <p className="text-sm text-[#3A4B40]/70 mb-8 font-medium leading-relaxed">
                        Maaf, tautan undangan ini belum dapat diakses publik karena masih dalam status <strong>DRAFT</strong> atau belum menyelesaikan pembayaran.
                    </p>
                    <a
                        href="/"
                        className="inline-block w-full bg-[#3A4B40] text-white py-3.5 rounded-xl text-sm font-bold hover:bg-[#2C3931] transition-colors shadow-sm"
                    >
                        Kembali ke Beranda
                    </a>
                </div>
            </div>
        )
    }
    if (isSuspended) {
        return (
            <div className="min-h-[100dvh] bg-stone-100 flex items-center justify-center p-4">
                <div className="bg-white rounded-[2rem] p-8 max-w-sm w-full text-center shadow-xl border border-stone-200">
                    <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
                        <Ban className="w-8 h-8 text-red-600" />
                    </div>
                    <h2 className="text-xl font-bold text-stone-800 mb-2">Link Dinonaktifkan</h2>
                    <p className="text-sm text-stone-500 mb-8 leading-relaxed">
                        Maaf, tautan undangan ini telah ditangguhkan oleh administrator karena melanggar ketentuan layanan atau adanya masalah pembayaran.
                    </p>
                </div>
            </div>
        )
    }

    // ==========================================
    // RENDER NORMAL KALAU UDAH LUNAS (PUBLISHED & PAID)
    // ==========================================
    const invitationData = {
        // 👇 Ini obat dari Error 500 kemaren, ganti user_id jadi id
        invitation_id: invitation.id,

        template_id: invitation.template_id || 'rustic-01',
        bride_name: invitation.bride_name,
        groom_name: invitation.groom_name,

        // 👇 Tambahkan urutan nama biar sesuai dengan database
        name_order: invitation.name_order || 'pria-wanita',

        content_data: invitation.content_data || {}
    }

    return (
        <div className="min-h-[100dvh] bg-stone-200 flex flex-col items-center relative">
            <div className="w-full md:max-w-[430px] min-h-[100dvh] bg-white shadow-2xl relative overflow-x-hidden flex flex-col">
                <div className="flex-grow">
                    <TemplateRenderer data={invitationData} />
                </div>
            </div>
        </div>
    )
}