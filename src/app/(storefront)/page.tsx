import Link from 'next/link'
import { createClient } from '@/utils/supabase/server'
import StorefrontClient from './StorefrontClient'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'TemuHati - Buat Undangan Digital Sendiri',
  description: 'Titik Temu Hatimu, Berawal dari Sini.',
}

export default async function StorefrontPage() {
  const supabase = await createClient()

  const { data: activeTemplates } = await supabase
    .from('templates')
    .select('id, name, thumbnail_url, category')
    .eq('is_active', true)
    .order('name', { ascending: true })

  const mappedTemplates = activeTemplates?.map(tpl => {
    // Tarik kategori, kalau kosong kasih default 'Elegan'
    let kategori = tpl.category || 'Elegan'

    // Bersihin sisa-sisa data lama
    if (kategori === 'Elegan & Minimalis') kategori = 'Elegan'
    if (kategori === 'Modern & Clean') kategori = 'Modern'
    if (kategori === 'Rustic & Hangat') kategori = 'Rustic'
    if (kategori === 'Floral & Romantic') kategori = 'Floral'

    return {
      id: tpl.id,
      nama: tpl.name.replace(/^Tema\s+/i, ''),
      kategori: kategori,
      img: tpl.thumbnail_url || '/mockup-1.jpg'
    }
  }) || []

  return (
    <StorefrontClient templates={mappedTemplates} />
  )
}