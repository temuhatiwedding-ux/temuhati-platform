'use client'

import { useState, useRef, useEffect } from 'react'
import { createClient } from '@/utils/supabase/client'
import { Volume2, VolumeX, MapPin, ArrowRight, Copy } from 'lucide-react'
import { InvitationData } from '@/types/invitation'
import Guestbook from './Guestbook'
import { useSearchParams } from 'next/navigation'
import { InstagramIcon } from '@/components/ui/InstagramIcon';

const getYouTubeEmbedUrl = (url: string) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|^youtube.com\/live\/)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : null;
};

export default function Modern01({ data }: { data: InvitationData }) {

    const searchParams = useSearchParams()
    const guestName = searchParams.get('to') || 'Bapak/Ibu/Saudara/i'
    const guestId = searchParams.get('id')

    const [isOpened, setIsOpened] = useState(false)
    const [isExiting, setIsExiting] = useState(false)
    const [heroIndex, setHeroIndex] = useState(0)
    const [isMounted, setIsMounted] = useState(false)
    const [isPlaying, setIsPlaying] = useState(true)
    const [showGift, setShowGift] = useState(false)
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
    const [visiblePhotos, setVisiblePhotos] = useState<Record<string, boolean>>({});

    const audioRef = useRef<HTMLAudioElement>(null)
    const supabase = createClient()

    // --- REF & STATE UNTUK ANIMASI ---
    const galleryHeaderRef = useRef<HTMLDivElement>(null);
    const galleryVideoRef = useRef<HTMLDivElement>(null);
    const galleryPhotosRef = useRef<HTMLDivElement>(null);

    const [showGalleryHeader, setShowGalleryHeader] = useState(false);
    const [showGalleryVideo, setShowGalleryVideo] = useState(false);
    const [showGalleryPhotos, setShowGalleryPhotos] = useState(false);

    const countdownRef = useRef<HTMLDivElement>(null);
    const groomRef = useRef<HTMLDivElement>(null);
    const brideRef = useRef<HTMLDivElement>(null);

    const [showCountdown, setShowCountdown] = useState(false);
    const [showGroom, setShowGroom] = useState(false);
    const [showBride, setShowBride] = useState(false);

    const eventHeaderRef = useRef<HTMLDivElement>(null);
    const akadCardRef = useRef<HTMLDivElement>(null);
    const resepsiCardRef = useRef<HTMLDivElement>(null);

    const [showEventHeader, setShowEventHeader] = useState(false);
    const [showAkadCard, setShowAkadCard] = useState(false);
    const [showResepsiCard, setShowResepsiCard] = useState(false);

    const loveStoryImgRef = useRef<HTMLDivElement>(null);
    const loveStoryTextRef = useRef<HTMLDivElement>(null);

    const [showLoveStoryImg, setShowLoveStoryImg] = useState(false);
    const [showLoveStoryText, setShowLoveStoryText] = useState(false);

    const giftHeaderRef = useRef<HTMLDivElement>(null);
    const [showGiftHeader, setShowGiftHeader] = useState(false);
    const [isGiftOpen, setIsGiftOpen] = useState(false);
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const closingTextRef = useRef<HTMLDivElement>(null);
    const [showClosingText, setShowClosingText] = useState(false);

    const handleCopy = (text: string, id: string) => {
        navigator.clipboard.writeText(text);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    useEffect(() => {
        const observerOptions = { threshold: 0.2 };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    if (entry.target.id === 'countdown-sec') setShowCountdown(true);
                    if (entry.target.id === 'groom-sec') setShowGroom(true);
                    if (entry.target.id === 'bride-sec') setShowBride(true);
                    if (entry.target.id === 'event-header') setShowEventHeader(true);
                    if (entry.target.id === 'akad-card') setShowAkadCard(true);
                    if (entry.target.id === 'resepsi-card') setShowResepsiCard(true);
                    if (entry.target.id === 'lovestory-img') setShowLoveStoryImg(true);
                    if (entry.target.id === 'lovestory-text') setShowLoveStoryText(true);
                    if (entry.target.id === 'gallery-header') setShowGalleryHeader(true);
                    if (entry.target.id === 'gallery-video') setShowGalleryVideo(true);
                    if (entry.target.id === 'gallery-photos') setShowGalleryPhotos(true);
                    if (entry.target.id === 'gift-header') setShowGiftHeader(true);
                    if (entry.target.id === 'closing-text') setShowClosingText(true);

                    const photoIdx = entry.target.getAttribute('data-photo-index');
                    if (photoIdx) {
                        setVisiblePhotos(prev => ({ ...prev, [photoIdx]: true }));
                    }
                }
            });
        }, observerOptions);

        if (countdownRef.current) observer.observe(countdownRef.current);
        if (groomRef.current) observer.observe(groomRef.current);
        if (brideRef.current) observer.observe(brideRef.current);
        if (eventHeaderRef.current) observer.observe(eventHeaderRef.current);
        if (akadCardRef.current) observer.observe(akadCardRef.current);
        if (resepsiCardRef.current) observer.observe(resepsiCardRef.current);
        if (loveStoryImgRef.current) observer.observe(loveStoryImgRef.current);
        if (loveStoryTextRef.current) observer.observe(loveStoryTextRef.current);
        if (galleryHeaderRef.current) observer.observe(galleryHeaderRef.current);
        if (galleryVideoRef.current) observer.observe(galleryVideoRef.current);
        if (galleryPhotosRef.current) observer.observe(galleryPhotosRef.current);
        if (giftHeaderRef.current) observer.observe(giftHeaderRef.current);
        if (closingTextRef.current) observer.observe(closingTextRef.current);

        const photoElements = document.querySelectorAll('[data-photo-index]');
        photoElements.forEach(el => observer.observe(el));

        return () => observer.disconnect();
    }, [data?.content_data?.sections?.gallery?.videoUrl, data?.content_data?.sections?.gallery?.photos]);

    useEffect(() => {
        setIsMounted(true)
    }, [])

    const shortCode = searchParams.get('c')

    useEffect(() => {
        const markAsOpened = async () => {
            if (shortCode) {
                await supabase.from('guest_list').update({ is_opened: true }).eq('short_code', shortCode)
            }
        }
        markAsOpened()
    }, [shortCode])

    const content = data.content_data || {}
    const defaultMusic = `${process.env.NEXT_PUBLIC_R2_URL}/master-music/laksana-surgaku.mp3`
    const musicUrl = content.musicUrl || defaultMusic

    const colors = content?.theme_colors || {
        primary: '#333333',
        secondary: '#FAFAFA',
        accent: '#E0E0E0',
        text: '#ffffff',
        textDark: '#1A1A1A'
    };

    const bride = content.bride_details || { fullName: 'Nama Wanita', order: 'Pertama', fatherName: 'Bapak', motherName: 'Ibu', ig: '#' }
    const groom = content.groom_details || { fullName: 'Nama Pria', order: 'Pertama', fatherName: 'Bapak', motherName: 'Ibu', ig: '#' }
    const events: any = content.events || {
        akad: { day: 'SABTU', date: '12 OKTOBER 2026', time: '08.00 WIB', location: 'Lokasi Akad', mapUrl: '#' },
        resepsi: { day: 'SABTU', date: '12 OKTOBER 2026', time: '10.00 WIB', location: 'Lokasi Resepsi', mapUrl: '#' }
    }
    const love_story = content.love_story || { enabled: true, stories: [] }
    const sections: any = content.sections || {}

    const savedPhotos = sections.gallery?.photos || []
    const gallery = savedPhotos.length > 0 ? savedPhotos : [
        `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/modern-02/galeri-1.jpg`,
        `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/modern-02/galeri-2.jpg`,
        `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/modern-02/galeri-3.jpg`,
        `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/modern-02/galeri-4.jpg`,
        `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/modern-02/galeri-5.jpg`,
    ]

    const themeColor = colors.primary
    const coverImage = content.coverPhoto || `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/modern-02/cover.jpg`
    const groomPhoto = content.groomPhoto || `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/modern-02/mempelai-pria.jpg`
    const bridePhoto = content.bridePhoto || `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/modern-02/mempelai-wanita.jpg`

    const gifts: any = content.gift?.banks || [
        { name: 'BCA', account: '1234567890', holder: 'Ardi Pratama' },
        { name: 'MANDIRI', account: '0987654321', holder: 'Rania Safitri' }
    ]

    const toggleMusic = () => {
        if (audioRef.current) {
            isPlaying ? audioRef.current.pause() : audioRef.current.play()
            setIsPlaying(!isPlaying)
        }
    }

    const handleOpen = () => {
        setIsExiting(true)
        setTimeout(() => setIsOpened(true), 800)
    }

    useEffect(() => {
        if (isOpened) {
            const timer = setInterval(() => {
                setHeroIndex((prev) => prev + 1)
            }, 5000)
            return () => clearInterval(timer)
        }
    }, [isOpened])

    const heroPhotos = content.heroPhotos && content.heroPhotos.length > 0
        ? content.heroPhotos
        : [coverImage, gallery.length > 0 ? gallery[0] : groomPhoto]

    useEffect(() => {
        const getTargetDate = () => {
            if (!events?.akad?.date) return new Date().getTime()
            let dateStr = events.akad.date.toLowerCase().replace(/^(senin|selasa|rabu|kamis|jumat|sabtu|minggu)[,\s]*/i, '')
            const bulanMap: Record<string, string> = { 'januari': 'Jan', 'februari': 'Feb', 'maret': 'Mar', 'april': 'Apr', 'mei': 'May', 'juni': 'Jun', 'juli': 'Jul', 'agustus': 'Aug', 'september': 'Sep', 'oktober': 'Oct', 'november': 'Nov', 'desember': 'Dec' }
            Object.keys(bulanMap).forEach(key => { dateStr = dateStr.replace(key, bulanMap[key]) })
            let timeStr = events?.akad?.time ? events.akad.time.split('-')[0].trim().replace(/[^0-9:]/g, '').substring(0, 5) : '08:00'
            if (!timeStr) timeStr = '08:00'
            const finalDate = new Date(`${dateStr} ${timeStr}`).getTime()
            return isNaN(finalDate) ? new Date().getTime() : finalDate
        }

        const targetDate = getTargetDate()
        const interval = setInterval(() => {
            const distance = targetDate - new Date().getTime()
            if (distance < 0) {
                clearInterval(interval)
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
                return
            }
            setTimeLeft({
                days: Math.floor(distance / (1000 * 60 * 60 * 24)),
                hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
                seconds: Math.floor((distance % (1000 * 60)) / 1000)
            })
        }, 1000)
        return () => clearInterval(interval)
    }, [events?.akad?.date, events?.akad?.time])

    const groomInitial = data.groom_name ? data.groom_name.charAt(0).toUpperCase() : 'H';
    const brideInitial = data.bride_name ? data.bride_name.charAt(0).toUpperCase() : 'A';

    const formatEventDate = (dateString: string | undefined, manualDay: string | undefined) => {
        if (!dateString) return { day: manualDay || '-', date: '-', monthYear: '-' };
        const dateObj = new Date(dateString);
        const autoDays = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
        const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

        return {
            day: manualDay || autoDays[dateObj.getDay()],
            date: dateObj.getDate().toString().padStart(2, '0'),
            monthYear: `${months[dateObj.getMonth()]} ${dateObj.getFullYear()}`
        };
    };

    const akadDate = formatEventDate(events?.akad?.date, events?.akad?.day);
    const resepsiDate = formatEventDate(events?.resepsi?.date, events?.resepsi?.day);

    const isBrideFirst = data.name_order === 'wanita-pria'
    const name1 = isBrideFirst ? data.bride_name : data.groom_name
    const name2 = isBrideFirst ? data.groom_name : data.bride_name
    const initial1 = isBrideFirst ? brideInitial : groomInitial
    const initial2 = isBrideFirst ? groomInitial : brideInitial

    const person1 = isBrideFirst ? {
        id: "bride-sec", ref: brideRef, show: showBride,
        photo: content?.bridePhoto || `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/modern-02/mempelai-wanita.jpg`,
        name: content?.bride_details?.fullName || data.bride_name || 'Adiba Putri Syakila',
        type: 'Putri', order: content?.bride_details?.order || 'Pertama',
        father: content?.bride_details?.fatherName || 'Anas Rifai', mother: content?.bride_details?.motherName || 'Kholifah',
        ig: content?.bride_details?.ig
    } : {
        id: "groom-sec", ref: groomRef, show: showGroom,
        photo: content?.groomPhoto || `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/modern-02/mempelai-pria.jpg`,
        name: content?.groom_details?.fullName || data.groom_name || 'Habib Yulianto',
        type: 'Putra', order: content?.groom_details?.order || 'Kedua',
        father: content?.groom_details?.fatherName || 'M. Dawam', mother: content?.groom_details?.motherName || 'Dewi Sudarwati',
        ig: content?.groom_details?.ig
    };

    const person2 = isBrideFirst ? {
        id: "groom-sec", ref: groomRef, show: showGroom,
        photo: content?.groomPhoto || `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/modern-02/mempelai-pria.jpg`,
        name: content?.groom_details?.fullName || data.groom_name || 'Habib Yulianto',
        type: 'Putra', order: content?.groom_details?.order || 'Kedua',
        father: content?.groom_details?.fatherName || 'M. Dawam', mother: content?.groom_details?.motherName || 'Dewi Sudarwati',
        ig: content?.groom_details?.ig
    } : {
        id: "bride-sec", ref: brideRef, show: showBride,
        photo: content?.bridePhoto || `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/modern-02/mempelai-wanita.jpg`,
        name: content?.bride_details?.fullName || data.bride_name || 'Adiba Putri Syakila',
        type: 'Putri', order: content?.bride_details?.order || 'Pertama',
        father: content?.bride_details?.fatherName || 'Anas Rifai', mother: content?.bride_details?.motherName || 'Kholifah',
        ig: content?.bride_details?.ig
    };

    return (
        <div
            className={`w-full max-w-[430px] mx-auto relative bg-[color:var(--color-secondary)] shadow-2xl text-[color:var(--color-textDark)] font-sans selection:bg-slate-500 selection:text-[var(--color-text)] ${!isOpened ? 'h-[100dvh] overflow-hidden' : 'min-h-screen'}`}
            style={{
                '--color-primary': colors.primary,
                '--color-secondary': colors.secondary,
                '--color-accent': colors.accent,
                '--color-text': colors.text,
                '--color-text-dark': colors.textDark
            } as React.CSSProperties}
        >

            {/* --- 1. COVER SECTION (FROSTED GLASS EDITORIAL) --- */}
            {!isOpened && (
                <div
                    // 👇 Ubah dari justify-center jadi justify-end dan kasih pb-12
                    className={`absolute top-0 left-0 w-full h-[100dvh] z-[100] flex flex-col items-center justify-end pb-12 md:pb-16 overflow-hidden transition-transform duration-[800ms] ease-in-out ${isExiting ? '-translate-y-full' : 'translate-y-0'}`}
                >
                    <img src={coverImage} alt="Cover" className="absolute inset-0 w-full h-full object-cover" />

                    {/* 👇 Ubah background hitam solid jadi gradient (bawah gelap, atas transparan) biar foto atas tetap jelas */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    {/* Glassmorphism Box */}
                    <div className="relative z-10 w-[90%] md:w-[85%] bg-white/10 backdrop-blur-md border border-white/30 rounded-2xl p-8 text-center flex flex-col items-center shadow-2xl">
                        <p className="text-[9px] uppercase tracking-[0.3em] font-bold text-white/80 mb-4 cover-animate">The Wedding Of</p>
                        <h1 className="text-3xl text-white mb-6 cover-animate cover-delay-150 font-light" style={{ fontFamily: 'var(--font-playfair)' }}>
                            <span className="block uppercase tracking-widest">{name1}</span>
                            <span className="block italic font-serif text-sm my-2 text-white/70">&</span>
                            <span className="block uppercase tracking-widest">{name2}</span>
                        </h1>

                        <div className="w-12 h-[1px] bg-white/40 mb-6 cover-animate cover-delay-300"></div>

                        <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-white/80 mb-2 cover-animate cover-delay-300">Kepada Yth.</p>
                        <p className="text-sm font-bold text-white mb-8 capitalize cover-animate cover-delay-300">{guestName}</p>

                        <button
                            onClick={handleOpen}
                            className="bg-white text-[color:var(--color-primary)] font-bold text-xs uppercase tracking-widest py-3 px-8 rounded-full hover:bg-white/90 transition-all cover-animate cover-delay-500 shadow-lg"
                        >
                            Buka Undangan
                        </button>
                    </div>
                </div>
            )}

            {/* --- 2. MAIN CONTENT --- */}
            <div className="relative w-full h-[100dvh] flex flex-col bg-[color:var(--color-secondary)]">
                {musicUrl && isOpened && (
                    <>
                        <audio ref={audioRef} autoPlay loop className="hidden" onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)}>
                            <source src={musicUrl} type="audio/mpeg" />
                        </audio>
                        <button onClick={toggleMusic} className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-white/90 backdrop-blur-md border border-[color:var(--color-accent)] text-[color:var(--color-primary)] rounded-full shadow-xl hover:scale-95 transition-transform flex items-center justify-center">
                            {isPlaying ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
                        </button>
                    </>
                )}

                {/* --- HERO SECTION (CLEAN & OVERLAPPING) --- */}
                <div className="relative w-full h-[75%] shrink-0 overflow-hidden">
                    <div
                        className="absolute top-0 right-0 w-full h-full flex flex-row-reverse transition-transform duration-[4000ms] ease-out"
                        style={{ transform: `translateX(${heroIndex * 100}%)` }}
                    >
                        {Array.from({ length: 60 }).map((_, idx) => (
                            <img key={idx} src={heroPhotos[idx % heroPhotos.length]} alt={`Slide ${idx}`} className="w-full h-full shrink-0 object-cover object-top" />
                        ))}
                    </div>
                    {/* Gradient tipis aja, gak pakai SVG ombak */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--color-secondary)] via-transparent to-transparent"></div>
                </div>

                {/* Teks Hero Overlapping */}
                <div className="relative z-30 -mt-24 mx-6 bg-white border border-[color:var(--color-accent)] p-8 rounded-2xl shadow-xl text-center flex flex-col items-center">
                    <p className={`text-[9px] uppercase tracking-[0.3em] text-[color:var(--color-primary)]/70 mb-3 ${(isOpened || isExiting) ? 'dramatic-reveal' : 'opacity-0'}`} style={{ animationDelay: '400ms' }}>
                        The Wedding of
                    </p>
                    <h2 className={`text-2xl text-[color:var(--color-primary)] mb-4 uppercase tracking-wider ${(isOpened || isExiting) ? 'dramatic-reveal' : 'opacity-0'}`} style={{ fontFamily: 'var(--font-playfair)', animationDelay: '800ms' }}>
                        {name1} <span className="text-sm mx-1 italic text-[color:var(--color-primary)]/50">&</span> {name2}
                    </h2>
                    <div className={`w-8 h-[1px] bg-[color:var(--color-accent)] mb-4 ${(isOpened || isExiting) ? 'dramatic-reveal' : 'opacity-0'}`} style={{ animationDelay: '1000ms' }}></div>
                    <p className={`text-[10px] font-bold tracking-[0.2em] text-[color:var(--color-textDark)] ${(isOpened || isExiting) ? 'dramatic-reveal' : 'opacity-0'}`} style={{ animationDelay: '1200ms' }}>
                        {events?.akad?.date ? events.akad.date.replace(/-/g, ' . ') : 'TANGGAL BELUM DIATUR'}
                    </p>
                </div>
            </div>

            {/* --- SECTION GABUNGAN: COUNTDOWN & COUPLE --- */}
            <div className="w-full py-20 px-6 bg-[color:var(--color-secondary)] relative z-20">

                {/* Countdown Grid (Editorial Style) */}
                <div id="countdown-sec" ref={countdownRef} className="mb-20">
                    <div className="text-center mb-8">
                        <p className={`text-[10px] uppercase tracking-[0.3em] text-[color:var(--color-primary)]/70 ${(isOpened || isExiting) && showCountdown ? 'dramatic-reveal' : 'opacity-0'}`} style={{ animationDelay: '100ms' }}>
                            Menuju Hari Bahagia
                        </p>
                    </div>

                    <div className="grid grid-cols-4 gap-3 max-w-[320px] mx-auto">
                        {[
                            { label: 'Hari', value: timeLeft.days, delay: '200ms' },
                            { label: 'Jam', value: timeLeft.hours, delay: '300ms' },
                            { label: 'Menit', value: timeLeft.minutes, delay: '400ms' },
                            { label: 'Detik', value: timeLeft.seconds, delay: '500ms' },
                        ].map((item, index) => (
                            <div key={index} className={`flex flex-col items-center justify-center bg-white border border-[color:var(--color-accent)] rounded-xl py-4 shadow-sm ${(isOpened || isExiting) && showCountdown ? 'dramatic-reveal' : 'opacity-0'}`} style={{ animationDelay: item.delay }}>
                                <span className="text-xl font-serif text-[color:var(--color-primary)]">{item.value}</span>
                                <span className="text-[8px] tracking-[0.2em] uppercase mt-1 text-[color:var(--color-textDark)]/60">{item.label}</span>
                            </div>
                        ))}
                    </div>

                    {/* Kutipan Minimalis */}
                    <div className={`mt-12 text-center text-[11px] leading-loose max-w-[300px] mx-auto text-[color:var(--color-textDark)]/80 ${(isOpened || isExiting) && showCountdown ? 'dramatic-reveal' : 'opacity-0'}`} style={{ animationDelay: '700ms' }}>
                        <p className="whitespace-pre-wrap font-serif italic text-sm">
                            "{content?.quote || 'Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri...'}"
                        </p>
                        <p className="mt-4 font-bold tracking-widest text-[9px] uppercase">
                            {content?.quote_source || 'Qs. Ar-Rum : 21'}
                        </p>
                    </div>
                </div>

                {/* Mempelai (Stacked Vertical Clean) */}
                <div className="space-y-20 mt-12">
                    {/* Mempelai 1 */}
                    <div id={person1.id} ref={person1.ref} className={`flex flex-col items-center text-center ${person1.show ? 'dramatic-reveal' : 'opacity-0'}`} style={{ animationDelay: '100ms' }}>

                        {/* Frame Editorial Mempelai 1 (Garis Geser ke Kanan) */}
                        <div className="relative w-[200px] aspect-[3/4] mb-8">
                            {/* Kotak border yang digeser */}
                            <div className="absolute top-4 -right-4 w-full h-full border border-[color:var(--color-primary)]/40 z-0"></div>
                            {/* Kotak foto utama yang tegas/tajam */}
                            <div className="relative z-10 w-full h-full shadow-xl overflow-hidden bg-white">
                                <img src={person1.photo} alt="Mempelai 1" className="w-full h-full object-cover" />
                            </div>
                        </div>

                        <h3 className="text-2xl text-[color:var(--color-primary)] mb-2 uppercase tracking-widest" style={{ fontFamily: 'var(--font-playfair)' }}>
                            {person1.name}
                        </h3>
                        <p className="text-[10px] text-[color:var(--color-textDark)]/70 uppercase tracking-widest leading-relaxed mb-4">
                            {person1.type} {person1.order} <br /> Bapak {person1.father} & Ibu {person1.mother}
                        </p>
                        {person1.ig && (
                            <a href={`https://instagram.com/${person1.ig.replace('@', '')}`} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center w-8 h-8 rounded-none bg-white border border-[color:var(--color-accent)] text-[color:var(--color-primary)] hover:bg-[color:var(--color-primary)] hover:text-white transition-colors shadow-sm">
                                <InstagramIcon className="w-4 h-4" />
                            </a>
                        )}
                    </div>

                    {/* Pembatas & (Kotak Minimalis) */}
                    <div className={`flex justify-center ${showGroom || showBride ? 'dramatic-reveal' : 'opacity-0'}`} style={{ animationDelay: '400ms' }}>
                        <div className="w-[1px] h-16 bg-[color:var(--color-accent)] relative">
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white border border-[color:var(--color-accent)] w-8 h-8 flex items-center justify-center text-xs font-serif text-[color:var(--color-primary)] italic">
                                &
                            </div>
                        </div>
                    </div>

                    {/* Mempelai 2 */}
                    <div id={person2.id} ref={person2.ref} className={`flex flex-col items-center text-center ${person2.show ? 'dramatic-reveal' : 'opacity-0'}`} style={{ animationDelay: '100ms' }}>

                        {/* Frame Editorial Mempelai 2 (Garis Geser ke Kiri) */}
                        <div className="relative w-[200px] aspect-[3/4] mb-8">
                            {/* Kotak border yang digeser */}
                            <div className="absolute top-4 -left-4 w-full h-full border border-[color:var(--color-primary)]/40 z-0"></div>
                            {/* Kotak foto utama yang tegas/tajam */}
                            <div className="relative z-10 w-full h-full shadow-xl overflow-hidden bg-white">
                                <img src={person2.photo} alt="Mempelai 2" className="w-full h-full object-cover" />
                            </div>
                        </div>

                        <h3 className="text-2xl text-[color:var(--color-primary)] mb-2 uppercase tracking-widest" style={{ fontFamily: 'var(--font-playfair)' }}>
                            {person2.name}
                        </h3>
                        <p className="text-[10px] text-[color:var(--color-textDark)]/70 uppercase tracking-widest leading-relaxed mb-4">
                            {person2.type} {person2.order} <br /> Bapak {person2.father} & Ibu {person2.mother}
                        </p>
                        {person2.ig && (
                            <a href={`https://instagram.com/${person2.ig.replace('@', '')}`} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center w-8 h-8 rounded-none bg-white border border-[color:var(--color-accent)] text-[color:var(--color-primary)] hover:bg-[color:var(--color-primary)] hover:text-white transition-colors shadow-sm">
                                <InstagramIcon className="w-4 h-4" />
                            </a>
                        )}
                    </div>
                </div>
            </div>

            {/* --- EVENT SECTION (EDITORIAL PHOTO CARDS) --- */}
            <div className="w-full bg-[color:var(--color-primary)] py-20 px-6 relative z-10 text-[color:var(--color-text)]">
                <div id="event-header" ref={eventHeaderRef} className={`text-center mb-16 transition-all duration-[2500ms] ease-out ${showEventHeader ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
                    <h2 className="text-[10px] tracking-[0.4em] uppercase font-bold text-white/70 mb-2">Save The Date</h2>
                    <p className="text-4xl font-serif font-light text-white" style={{ fontFamily: 'var(--font-playfair)' }}>Wedding Event</p>
                </div>

                <div className="space-y-12">
                    {/* KARTU 1: AKAD NIKAH */}
                    <div id="akad-card" ref={akadCardRef} className={`w-full max-w-[340px] mx-auto bg-white rounded-none shadow-2xl overflow-hidden transition-all duration-[2500ms] ease-out ${showAkadCard ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
                        <div className="w-full h-[220px] overflow-hidden bg-stone-100">
                            <img
                                src={content?.akadPhoto || `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/modern-02/galeri-1.jpg`}
                                alt="Akad Nikah"
                                className={`w-full h-full object-cover transition-transform duration-[5000ms] ease-out ${showAkadCard ? 'scale-100' : 'scale-110'}`}
                                onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/modern-02/galeri-1.jpg`; }}
                            />
                        </div>

                        <div className="p-6 text-[color:var(--color-text-dark)]">
                            <div className="flex justify-between items-start mb-5">
                                <div>
                                    <h3 className="text-xl font-serif text-[color:var(--color-primary)] tracking-widest uppercase mb-1" style={{ fontFamily: 'var(--font-playfair)' }}>Akad Nikah</h3>
                                    <p className="text-[10px] opacity-60 tracking-widest uppercase font-medium">Pukul : {events?.akad?.time || '08.00 WIB'}</p>
                                </div>
                                <div className="text-right">
                                    <div className="text-[10px] text-[color:var(--color-primary)] font-bold tracking-widest uppercase mb-1">{akadDate.day}</div>
                                    <div className="text-3xl font-serif text-[color:var(--color-primary)] leading-none">{akadDate.date}</div>
                                    <div className="text-[9px] opacity-70 tracking-widest uppercase mt-1">{akadDate.monthYear}</div>
                                </div>
                            </div>

                            <div className="w-full h-[1px] bg-[color:var(--color-accent)] mb-5"></div>

                            <div className="text-[11px] opacity-90 leading-relaxed mb-6">
                                <span className="font-bold block mb-1 text-[color:var(--color-primary)] uppercase tracking-widest text-[9px]">Tempat :</span>
                                <span className="whitespace-pre-line">{events?.akad?.location || 'Kediaman Mempelai'}</span>
                            </div>

                            {events?.akad?.mapUrl && (
                                <a href={events.akad.mapUrl} target="_blank" rel="noreferrer" className="inline-flex w-full items-center justify-center gap-2 border border-[color:var(--color-primary)] text-[color:var(--color-primary)] py-3 rounded-none text-[10px] font-bold uppercase tracking-widest hover:bg-[color:var(--color-primary)] hover:text-white transition-colors shadow-sm">
                                    <MapPin className="w-3 h-3" /> Lihat Lokasi
                                </a>
                            )}
                        </div>
                    </div>

                    {/* KARTU 2: RESEPSI */}
                    <div id="resepsi-card" ref={resepsiCardRef} className={`w-full max-w-[340px] mx-auto bg-white rounded-none shadow-2xl overflow-hidden transition-all duration-[2500ms] ease-out ${showResepsiCard ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
                        <div className="w-full h-[220px] overflow-hidden bg-stone-100">
                            <img
                                src={content?.resepsiPhoto || `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/modern-02/galeri-2.jpg`}
                                alt="Resepsi"
                                className={`w-full h-full object-cover transition-transform duration-[5000ms] ease-out ${showResepsiCard ? 'scale-100' : 'scale-110'}`}
                                onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/modern-02/galeri-2.jpg`; }}
                            />
                        </div>

                        <div className="p-6 text-[color:var(--color-text-dark)]">
                            <div className="flex justify-between items-start mb-5">
                                <div>
                                    <h3 className="text-xl font-serif text-[color:var(--color-primary)] tracking-widest uppercase mb-1" style={{ fontFamily: 'var(--font-playfair)' }}>Resepsi</h3>
                                    <p className="text-[10px] opacity-60 tracking-widest uppercase font-medium">Pukul : {events?.resepsi?.time || '10.00 WIB'}</p>
                                </div>
                                <div className="text-right">
                                    <div className="text-[10px] text-[color:var(--color-primary)] font-bold tracking-widest uppercase mb-1">{resepsiDate.day}</div>
                                    <div className="text-3xl font-serif text-[color:var(--color-primary)] leading-none">{resepsiDate.date}</div>
                                    <div className="text-[9px] opacity-70 tracking-widest uppercase mt-1">{resepsiDate.monthYear}</div>
                                </div>
                            </div>

                            <div className="w-full h-[1px] bg-[color:var(--color-accent)] mb-5"></div>

                            <div className="text-[11px] opacity-90 leading-relaxed mb-6">
                                <span className="font-bold block mb-1 text-[color:var(--color-primary)] uppercase tracking-widest text-[9px]">Tempat :</span>
                                <span className="whitespace-pre-line">{events?.resepsi?.location || 'Kediaman Mempelai'}</span>
                            </div>

                            {events?.resepsi?.mapUrl && (
                                <a href={events.resepsi.mapUrl} target="_blank" rel="noreferrer" className="inline-flex w-full items-center justify-center gap-2 border border-[color:var(--color-primary)] text-[color:var(--color-primary)] py-3 rounded-none text-[10px] font-bold uppercase tracking-widest hover:bg-[color:var(--color-primary)] hover:text-white transition-colors shadow-sm">
                                    <MapPin className="w-3 h-3" /> Lihat Lokasi
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* --- LIVE STREAMING --- */}
            {content?.live_stream?.enabled !== false && (
                <div className="relative w-full py-20 px-6 flex flex-col items-center justify-center bg-[color:var(--color-secondary)]">
                    <div className="text-center mb-10 text-[color:var(--color-textDark)]">
                        <h2 className="text-3xl font-serif mb-4 tracking-widest uppercase" style={{ fontFamily: 'var(--font-playfair)' }}>Live Stream</h2>
                        <p className="text-xs max-w-md mx-auto leading-relaxed text-[color:var(--color-textDark)]/70">
                            Menyaksikan ikatan suci kami secara virtual.
                        </p>
                    </div>

                    <div className="w-full max-w-sm rounded-2xl overflow-hidden shadow-xl aspect-video relative bg-slate-100 border border-[color:var(--color-accent)] flex items-center justify-center">
                        {getYouTubeEmbedUrl(content?.live_stream?.url || 'https://youtu.be/TEy7NE8Ui50') ? (
                            <iframe className="absolute top-0 left-0 w-full h-full" src={getYouTubeEmbedUrl(content?.live_stream?.url || 'https://youtu.be/TEy7NE8Ui50') || ''} title="YouTube Live Stream" frameBorder="0" allowFullScreen></iframe>
                        ) : (
                            <p className="text-xs text-[color:var(--color-textDark)]/50">Link Video tidak valid.</p>
                        )}
                    </div>
                </div>
            )}

            {/* --- LOVE STORY --- */}
            {/* --- LOVE STORY --- */}
            {content?.love_story?.enabled !== false && (
                <div className="w-full bg-white py-20 px-6 flex flex-col items-center">

                    {/* EDITORIAL PHOTO */}
                    <div id="lovestory-img" ref={loveStoryImgRef} className={`relative w-full max-w-[300px] mb-16 transition-all duration-[2500ms] ease-out ${showLoveStoryImg ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}>
                        {/* Frame Editorial (Garis Geser) */}
                        <div className="absolute top-4 -right-4 w-full h-full border border-[color:var(--color-primary)]/40 z-0"></div>
                        <div className="relative z-10 w-full aspect-[4/5] rounded-none overflow-hidden shadow-xl bg-stone-100">
                            <img src={content?.loveStoryPhoto || `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/modern-02/galeri-2.jpg`} alt="Love Story" className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/30"></div>
                            <div className="absolute bottom-8 left-0 w-full text-center text-white">
                                <p className="text-[10px] tracking-[0.3em] uppercase mb-1 font-bold">Our</p>
                                <h2 className="text-3xl font-serif tracking-widest uppercase" style={{ fontFamily: 'var(--font-playfair)' }}>Love Story</h2>
                            </div>
                        </div>
                    </div>

                    {/* STORY TIMELINE */}
                    <div id="lovestory-text" ref={loveStoryTextRef} className={`w-full max-w-sm mx-auto space-y-10 relative transition-all duration-[2500ms] ease-out delay-150 ${showLoveStoryText ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
                        {/* Garis vertikal timeline */}
                        <div className="absolute left-[15px] top-2 bottom-2 w-[1px] bg-[color:var(--color-accent)] z-0"></div>

                        {(content?.love_story?.stories && content.love_story.stories.length > 0 && content.love_story.stories[0].year !== '') ? (
                            content.love_story.stories.map((story: any, index: number) => (
                                <div key={index} className="relative z-10 pl-10">
                                    {/* Titik timeline dibikin kotak (rounded-none) biar editorial */}
                                    <div className="absolute left-[11px] top-1.5 w-[9px] h-[9px] rounded-none bg-[color:var(--color-primary)]"></div>
                                    <h3 className="text-lg font-serif text-[color:var(--color-primary)] mb-2 tracking-widest uppercase">{story.year}</h3>
                                    {/* 👇 class whitespace-pre-line ditambahkan di sini biar enter kebaca */}
                                    <p className="text-[11px] text-[color:var(--color-text-dark)] opacity-70 leading-relaxed whitespace-pre-line">{story.text}</p>
                                </div>
                            ))
                        ) : (
                            <>
                                <div className="relative z-10 pl-10">
                                    <div className="absolute left-[11px] top-1.5 w-[9px] h-[9px] rounded-none bg-[color:var(--color-primary)]"></div>
                                    <h3 className="text-lg font-serif text-[color:var(--color-primary)] mb-2 tracking-widest uppercase">Awal Cerita</h3>
                                    {/* 👇 Dan di sini (fallback) */}
                                    <p className="text-[11px] text-[color:var(--color-text-dark)] opacity-70 leading-relaxed whitespace-pre-line">Berawal dari pertemuan sederhana, kami saling mengenal dan berbagi cerita.</p>
                                </div>
                                <div className="relative z-10 pl-10">
                                    <div className="absolute left-[11px] top-1.5 w-[9px] h-[9px] rounded-none bg-[color:var(--color-primary)]"></div>
                                    <h3 className="text-lg font-serif text-[color:var(--color-primary)] mb-2 tracking-widest uppercase">Lamaran</h3>
                                    <p className="text-[11px] text-[color:var(--color-text-dark)] opacity-70 leading-relaxed whitespace-pre-line">Dengan restu keluarga, kami memutuskan melangkah ke tahap yang serius.</p>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
            {/* --- GALLERY (CLEAN GRID) --- */}
            {content?.sections?.gallery?.enabled !== false && (
                <div className="w-full bg-[color:var(--color-secondary)] py-20 px-6 flex flex-col items-center">
                    <div id="gallery-header" ref={galleryHeaderRef} className={`text-center mb-12 transition-all duration-[2500ms] ease-out ${showGalleryHeader ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
                        <h2 className="text-3xl font-serif tracking-widest uppercase text-[color:var(--color-primary)] mb-3" style={{ fontFamily: 'var(--font-playfair)' }}>Gallery</h2>
                        <div className="w-12 h-[1px] bg-[color:var(--color-primary)]/40 mx-auto"></div>
                    </div>

                    {content?.sections?.gallery?.videoUrl && (
                        <div id="gallery-video" ref={galleryVideoRef} className={`w-full max-w-sm mb-6 transition-all duration-[2500ms] ease-out delay-300 ${showGalleryVideo ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
                            <div className="w-full rounded-2xl overflow-hidden shadow-sm border border-[color:var(--color-accent)] aspect-video relative bg-slate-100">
                                {getYouTubeEmbedUrl(content.sections.gallery.videoUrl) && (
                                    <iframe className="absolute top-0 left-0 w-full h-full" src={getYouTubeEmbedUrl(content.sections.gallery.videoUrl) || ''} frameBorder="0" allowFullScreen></iframe>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Strict 2-column Grid */}
                    <div id="gallery-photos" className="w-full max-w-sm columns-2 gap-3 space-y-3">
                        {gallery.map((photoUrl: string, index: number) => (
                            <div key={index} data-photo-index={`gal-${index}`} className={`break-inside-avoid rounded-xl overflow-hidden shadow-sm border border-[color:var(--color-accent)] transition-all duration-[2000ms] ease-out ${visiblePhotos[`gal-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                                <img src={photoUrl} alt={`Gallery ${index}`} className="w-full h-auto object-cover" />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* --- GIFT SECTION --- */}
            {content?.gift?.enabled !== false && (
                <div id="gift-section" className="w-full bg-[color:var(--color-primary)] py-20 px-6 text-white text-center">
                    <div id="gift-header" ref={giftHeaderRef} className={`transition-all duration-[2500ms] ease-out ${showGiftHeader ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
                        <h2 className="text-3xl font-serif tracking-widest uppercase mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>Wedding Gift</h2>
                        <p className="text-[11px] text-white/70 leading-relaxed mb-8 max-w-xs mx-auto">Doa restu Anda sangat berarti. Jika berkenan memberi kado, Anda dapat mengirimkannya secara digital.</p>

                        <button onClick={() => setIsGiftOpen(!isGiftOpen)} className="bg-white text-[color:var(--color-primary)] font-bold text-[10px] tracking-[0.2em] uppercase px-8 py-3 rounded-full shadow-lg hover:opacity-90 transition-all flex items-center justify-center gap-3 mx-auto">
                            {isGiftOpen ? 'Tutup' : 'Kirim Hadiah'}
                        </button>
                    </div>

                    <div className={`w-full max-w-sm mx-auto overflow-hidden transition-all duration-700 ease-in-out flex flex-col gap-4 ${isGiftOpen ? 'max-h-[1500px] opacity-100 mt-10' : 'max-h-0 opacity-0 mt-0'}`}>
                        {content?.gift?.banks?.map((bank: any, index: number) => (
                            <div key={index} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-left relative">
                                <h3 className="font-bold text-lg text-white uppercase tracking-wider mb-4">{bank.name}</h3>
                                <p className="text-2xl font-mono text-white mb-2">{bank.account}</p>
                                <div className="flex justify-between items-end">
                                    <p className="text-xs text-white/70 uppercase tracking-widest">{bank.holder}</p>
                                    <button onClick={() => handleCopy(bank.account, `bank-${index}`)} className="bg-white text-[color:var(--color-primary)] px-4 py-2 rounded-lg text-[10px] font-bold tracking-wider uppercase transition-all shadow-sm">
                                        {copiedId === `bank-${index}` ? '✓ Tersalin' : 'Copy'}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* --- GUESTBOOK --- */}
            <div className="bg-[color:var(--color-secondary)] pt-10">
                <Guestbook invitationId={data?.invitation_id || ''} themeColor={themeColor || '#333'} isPreview={data?.isPreview ?? !data?.invitation_id} />
            </div>
            {/* --- CLOSING SECTION --- */}
            <div className="w-full flex flex-col items-center bg-[color:var(--color-secondary)] pb-20">
                {/* 👇 Ubah aspect-square jadi min-h-[500px] py-16 h-auto biar otomatis melar */}
                <div className="relative w-full min-h-[500px] py-16 h-auto max-w-md mx-auto overflow-hidden flex flex-col justify-center items-center shadow-2xl">

                    {/* Background Slideshow dari Foto Hero (Editorial Style) */}
                    <div className="absolute inset-0 w-full h-full z-0">
                        {heroPhotos.map((photoUrl: string, index: number) => (
                            <img
                                key={`closing-${index}`}
                                src={photoUrl}
                                alt={`Closing Slide ${index}`}
                                className={`absolute inset-0 w-full h-full object-cover transition-all duration-[2000ms] ease-in-out ${index === (heroIndex % heroPhotos.length)
                                    ? 'opacity-100 translate-y-0 scale-100'
                                    : 'opacity-0 translate-y-16 scale-105'
                                    }`}
                            />
                        ))}
                        {/* Overlay gelap biar teks kebaca */}
                        <div className="absolute inset-0 bg-black/50"></div>
                    </div>

                    {/* Konten Teks Closing */}
                    <div id="closing-text" ref={closingTextRef} className={`relative z-10 text-center px-8 text-white transition-all duration-[2000ms] ease-out ${showClosingText ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}>
                        <p className="text-[10px] tracking-[0.3em] uppercase mb-4 text-white/80 font-bold">Terima Kasih</p>

                        <p className="text-[11px] leading-relaxed mb-8 max-w-[280px] mx-auto text-white/90 whitespace-pre-line">
                            {content?.closing_text || 'Merupakan suatu kehormatan dan kebahagiaan bagi kami, apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu. Atas kehadiran dan doa restunya, kami mengucapkan terima kasih.'}
                        </p>

                        <h3 className="text-3xl font-serif tracking-widest uppercase" style={{ fontFamily: 'var(--font-playfair)' }}>
                            {name1} <span className="text-lg italic mx-1 text-white/60">&</span> {name2}
                        </h3>
                    </div>
                </div>

                {/* Footer Kecil di Bawah */}
                <div className="mt-8 text-center">
                    <p className="text-[9px] text-[color:var(--color-textDark)]/60 font-medium tracking-[0.2em] uppercase mb-3">Made with <span className="text-red-500">❤️</span> by temuhatiinvite</p>
                </div>
            </div>

            {data.isPreview && isOpened && (
                <button onClick={() => { setIsExiting(false); setIsOpened(false); }} className="fixed bottom-24 right-4 z-[9999] bg-stone-900/90 text-white px-4 py-2 rounded-full text-[10px] font-bold tracking-wider uppercase shadow-xl border border-stone-700">
                    ⟲ Kembali ke Cover
                </button>
            )}
        </div>
    )
}