import { useState, useEffect } from 'react'
import { createClient } from '@/utils/supabase/client'
import imageCompression from 'browser-image-compression'
import { toast } from 'react-hot-toast'

export function useInvitationEditor({ user, initialData }: { user: any, initialData?: any }) {
    const supabase = createClient()

    // 1. SEMUA STATE UTAMA
    const [formData, setFormData] = useState<any>({
        template_id: initialData?.template_id || '',
        payment_status: initialData?.payment_status || 'UNPAID',
        has_qr_addon: initialData?.has_qr_addon || false,
        has_selfie_addon: initialData?.has_selfie_addon || false,
        heroPhotos: initialData?.content_data?.heroPhotos || [],
        theme_colors: initialData?.content_data?.theme_colors || undefined,
        brideName: initialData?.bride_name || '',
        groomName: initialData?.groom_name || '',
        coverPhoto: initialData?.content_data?.coverPhoto || '',
        bgPhoto: initialData?.content_data?.bgPhoto || '',
        bridePhoto: initialData?.content_data?.bridePhoto || '',
        groomPhoto: initialData?.content_data?.groomPhoto || '',
        akadPhoto: initialData?.content_data?.akadPhoto || '',
        loveStoryPhoto: initialData?.content_data?.loveStoryPhoto || '',
        resepsiPhoto: initialData?.content_data?.resepsiPhoto || '',
        musicUrl: initialData?.content_data?.musicUrl || '',
        quote: initialData?.content_data?.quote || '',
        quote_source: initialData?.content_data?.quote_source || '',
        bride_details: initialData?.content_data?.bride_details || { fullName: '', order: '', parents: '', ig: '' },
        groom_details: initialData?.content_data?.groom_details || { fullName: '', order: '', parents: '', ig: '' },
        events: initialData?.content_data?.events || {
            akad: { day: '', date: '', time: '', location: '', mapUrl: '' },
            resepsi: { day: '', date: '', time: '', location: '', mapUrl: '' }
        },
        gift: initialData?.content_data?.gift || { enabled: true, banks: [{ name: '', account: '', holder: '' }] },
        love_story: initialData?.content_data?.love_story || { enabled: true, stories: [{ year: '', text: '' }] },
        live_stream: initialData?.content_data?.live_stream || { enabled: false, url: '' },
        closing_text: initialData?.content_data?.closing_text || '',
        closingPhoto: initialData?.content_data?.closingPhoto || '',
        sections: initialData?.content_data?.sections || { gallery: { enabled: true, videoUrl: '', photos: [] } },
    })

    const [isCustomColor, setIsCustomColor] = useState(false)
    const [cropConfig, setCropConfig] = useState<{ src: string, field: string, aspect: number, index?: number } | null>(null)
    const [saveStatus, setSaveStatus] = useState('Tersimpan')
    const [invitationSlug, setInvitationSlug] = useState('')
    const [invitationStatus, setInvitationStatus] = useState('DRAFT')
    const [paymentStatus, setPaymentStatus] = useState(initialData?.payment_status || 'UNPAID')

    // STATE KOMENTAR
    const [comments, setComments] = useState<any[]>([])
    const [isLoadingComments, setIsLoadingComments] = useState(false)

    // 2. EFFECT: SET INITIAL DATA
    useEffect(() => {
        if (initialData) {
            setFormData((prev: any) => ({
                ...prev,
                ...initialData.content_data,
                template_id: initialData.template_id || 'rustic-01',
                payment_status: initialData.payment_status || 'UNPAID',
                has_qr_addon: initialData.has_qr_addon || false,
                has_selfie_addon: initialData.has_selfie_addon || false,
                brideName: initialData.bride_name || '',
                groomName: initialData.groom_name || '',
            }))
        }
    }, [initialData])

    // 3. EFFECT: AUTO-SAVE LOGIC
    useEffect(() => {
        const saveData = async () => {
            setSaveStatus('Menyimpan...')

            const { data: existing } = await supabase
                .from('invitations')
                .select('id, slug, status')
                .eq('user_id', user.id)
                .maybeSingle()

            const payload = {
                template_id: formData.template_id,
                bride_name: formData.brideName,
                groom_name: formData.groomName,
                content_data: {
                    theme_colors: formData.theme_colors || null,
                    coverPhoto: formData.coverPhoto,
                    bgPhoto: formData.bgPhoto,
                    heroPhotos: formData.heroPhotos,
                    bridePhoto: formData.bridePhoto,
                    groomPhoto: formData.groomPhoto,
                    akadPhoto: formData.akadPhoto,
                    resepsiPhoto: formData.resepsiPhoto,
                    closingPhoto: formData.closingPhoto,
                    loveStoryPhoto: formData.loveStoryPhoto,
                    musicUrl: formData.musicUrl,
                    quote: formData.quote,
                    quote_source: formData.quote_source,
                    bride_details: formData.bride_details,
                    groom_details: formData.groom_details,
                    events: formData.events,
                    gift: formData.gift,
                    love_story: formData.love_story,
                    live_stream: formData.live_stream,
                    closing_text: formData.closing_text,
                    sections: formData.sections
                }
            }

            if (existing) {
                await supabase.from('invitations').update(payload).eq('id', existing.id)
                setInvitationSlug(existing.slug)
                setInvitationStatus(existing.status)
            } else {
                const newSlug = `invite-${user.id.substring(0, 8)}-${Date.now()}`
                await supabase.from('invitations').insert({
                    user_id: user.id,
                    slug: newSlug,
                    status: 'DRAFT',
                    ...payload
                })
                setInvitationSlug(newSlug)
                setInvitationStatus('DRAFT')
            }
            setSaveStatus('Tersimpan')
        }

        const timer = setTimeout(() => saveData(), 1000)
        return () => clearTimeout(timer)
    }, [formData, user.id, supabase])

    // 4. EFFECT: FETCH COMMENTS
    const fetchComments = async () => {
        setIsLoadingComments(true)
        const { data } = await supabase
            .from('comments')
            .select('*')
            .eq('invitation_id', initialData?.id)
            .order('created_at', { ascending: false })

        if (data) setComments(data)
        setIsLoadingComments(false)
    }

    useEffect(() => {
        if (user?.id) fetchComments()
    }, [user?.id])

    // 5. HELPER FUNCTIONS UNTUK UPDATE STATE
    const updateNested = (category: string, field: string, value: any) => {
        setFormData((prev: any) => ({
            ...prev,
            [category]: { ...prev[category], [field]: value }
        }))
    }

    const updateEvent = (event: 'akad' | 'resepsi', field: string, value: string) => {
        setFormData((prev: any) => ({
            ...prev,
            events: { ...prev.events, [event]: { ...prev.events[event], [field]: value } }
        }))
    }

    const addStory = () => {
        setFormData((prev: any) => ({ ...prev, love_story: { ...prev.love_story, stories: [...prev.love_story.stories, { year: '', text: '' }] } }))
    }

    const updateStory = (index: number, field: string, value: string) => {
        setFormData((prev: any) => {
            const newStories = [...prev.love_story.stories]
            newStories[index] = { ...newStories[index], [field]: value }
            return { ...prev, love_story: { ...prev.love_story, stories: newStories } }
        })
    }

    const removeGalleryPhoto = (index: number) => {
        setFormData((prev: any) => {
            const currentPhotos = prev.sections.gallery.photos || []
            const newPhotos = currentPhotos.filter((_: string, i: number) => i !== index)
            return { ...prev, sections: { ...prev.sections, gallery: { ...prev.sections.gallery, photos: newPhotos } } }
        })
    }

    const copyLink = () => {
        const fullUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'https://temuhatiinvite.com'}/${invitationSlug}`;
        navigator.clipboard.writeText(fullUrl);
        toast.success('Link berhasil disalin!');
    }

    // 6. UPLOAD & CROP HANDLERS
    const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>, field: string, index?: number) => {
        const file = e.target.files?.[0]
        if (!file) return

        let aspect = 3 / 4
        if (field === 'bgPhoto') aspect = 9 / 16
        if (field === 'heroPhotos') aspect = 3 / 4
        if (field === 'bridePhoto' || field === 'groomPhoto') aspect = 4 / 5
        if (field === 'closingPhoto') aspect = 1 / 1
        if (field === 'loveStoryPhoto') aspect = 3 / 4

        const reader = new FileReader()
        reader.onload = () => {
            setCropConfig({ src: reader.result as string, field, aspect, index })
        }
        reader.readAsDataURL(file)
        e.target.value = ''
    }

    const handleGallerySelect = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
        const file = e.target.files?.[0]
        if (!file) return
        const reader = new FileReader()
        reader.onload = () => {
            setCropConfig({ src: reader.result as string, field: 'gallery', aspect: 3 / 4, index })
        }
        reader.readAsDataURL(file)
        e.target.value = ''
    }

    const handleCropSave = async (croppedBlob: Blob) => {
        if (!cropConfig) return
        const field = cropConfig.field
        setCropConfig(null)
        const toastId = toast.loading('Mengupload gambar...')

        try {
            const isGallery = field === 'gallery'
            const isHero = field === 'heroPhotos'
            const fileSuffix = isGallery ? `gallery-${user.id}-${cropConfig.index}` :
                isHero ? `hero-${user.id}-${cropConfig.index}` :
                    `${field}-${user.id}`

            const file = new File([croppedBlob], `${fileSuffix}.jpg`, { type: 'image/jpeg' })
            const compressedFile = await imageCompression(file, { maxSizeMB: 0.5, maxWidthOrHeight: 1280, useWebWorker: true, fileType: 'image/webp' })

            const uploadData = new FormData()
            uploadData.append('file', compressedFile, `${fileSuffix}.webp`)
            if (isGallery || isHero) uploadData.append('folder', field)

            const response = await fetch('/api/upload', { method: 'POST', body: uploadData })
            const data = await response.json()

            if (data.url) {
                const urlWithCacheBuster = `${data.url}?t=${Date.now()}`
                if (isGallery && cropConfig.index !== undefined) {
                    setFormData((prev: any) => {
                        const newPhotos = [...(prev.sections.gallery.photos || [])]
                        newPhotos[cropConfig.index as number] = urlWithCacheBuster
                        return { ...prev, sections: { ...prev.sections, gallery: { ...prev.sections.gallery, photos: newPhotos } } }
                    })
                } else if (isHero && cropConfig.index !== undefined) {
                    setFormData((prev: any) => {
                        const newPhotos = [...(prev.heroPhotos || [])]
                        newPhotos[cropConfig.index as number] = urlWithCacheBuster
                        return { ...prev, heroPhotos: newPhotos }
                    })
                } else {
                    setFormData((prev: any) => ({ ...prev, [field]: urlWithCacheBuster }))
                }
                toast.success('Upload berhasil!', { id: toastId })
            }
        } catch (error) {
            toast.error('Gagal mengupload gambar', { id: toastId })
        }
    }

    const handleUploadMusic = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return
        if (file.size > 10 * 1024 * 1024) {
            toast.error('Ukuran lagu maksimal 10MB.')
            return
        }
        const toastId = toast.loading('Mengupload musik...')
        try {
            const ext = file.name.split('.').pop()
            const formData = new FormData()
            formData.append('file', file, `music-${user.id}.${ext}`)
            formData.append('folder', 'music')

            const response = await fetch('/api/upload', { method: 'POST', body: formData })
            const data = await response.json()
            if (data.url) {
                setFormData((prev: any) => ({ ...prev, musicUrl: `${data.url}?t=${Date.now()}` }))
                toast.success('Upload musik berhasil!', { id: toastId })
            }
        } catch (error) {
            toast.error('Gagal mengupload musik', { id: toastId })
        }
    }

    const handleReplySubmit = async (commentId: string, replyText: string) => {
        try {
            const { error } = await supabase.from('comments').update({ admin_reply: replyText }).eq('id', commentId)
            if (error) throw error
            setComments(prev => prev.map(c => c.id === commentId ? { ...c, admin_reply: replyText } : c))
            toast.success('Balasan berhasil dikirim!')
        } catch (error) {
            toast.error('Gagal mengirim balasan')
        }
    }

    // Return semua variabel dan fungsi yang dibutuhkan UI
    return {
        formData, setFormData,
        isCustomColor, setIsCustomColor,
        cropConfig, setCropConfig,
        saveStatus,
        invitationSlug,
        invitationStatus,
        paymentStatus,
        comments,
        isLoadingComments,
        updateNested, updateEvent, addStory, updateStory, removeGalleryPhoto, copyLink,
        handleImageSelect, handleGallerySelect, handleCropSave, handleUploadMusic, handleReplySubmit
    }
}