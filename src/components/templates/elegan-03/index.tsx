'use client'

import { useState, useRef, useEffect } from 'react'
import { createClient } from '@/utils/supabase/client'
import { Volume2, VolumeX, Quote } from 'lucide-react'
import { InvitationData } from '@/types/invitation'
import Guestbook from './Guestbook'
import { useSearchParams } from 'next/navigation'

const getYouTubeEmbedUrl = (url: string) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|^youtube.com\/live\/)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : null;
};

const InstagramIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
)

export default function Elegan03({ data }: { data: InvitationData }) {
    const searchParams = useSearchParams()
    const guestName = searchParams.get('to') || 'Bapak/Ibu/Saudara/i'
    const guestId = searchParams.get('id')

    // --- STATE ANIMASI & AUDIO ---
    const [isOpened, setIsOpened] = useState(false)
    const [isExiting, setIsExiting] = useState(false)
    const [isPlaying, setIsPlaying] = useState(false)
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
    const [showGift, setShowGift] = useState(false)
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const audioRef = useRef<HTMLAudioElement>(null)
    const supabase = createClient()

    // --- SCROLL ANIMATION OBSERVERS ---
    const quoteRef = useRef<HTMLDivElement>(null);
    const groomRef = useRef<HTMLDivElement>(null);
    const brideRef = useRef<HTMLDivElement>(null);
    const introRef = useRef<HTMLDivElement>(null);
    const eventHeaderRef = useRef<HTMLDivElement>(null);
    const countdownRef = useRef<HTMLDivElement>(null);
    const akadCardRef = useRef<HTMLDivElement>(null);
    const resepsiCardRef = useRef<HTMLDivElement>(null);
    const loveStoryHeaderRef = useRef<HTMLDivElement>(null);
    const galleryHeaderRef = useRef<HTMLDivElement>(null);
    const [visiblePhotos, setVisiblePhotos] = useState<Record<string, boolean>>({});
    const [showEventHeader, setShowEventHeader] = useState(false);
    const [showCountdown, setShowCountdown] = useState(false);
    const [showAkadCard, setShowAkadCard] = useState(false);
    const [showResepsiCard, setShowResepsiCard] = useState(false);
    const closingRef = useRef<HTMLDivElement>(null);
    const [showClosing, setShowClosing] = useState(false);
    const [showGalleryHeader, setShowGalleryHeader] = useState(false);
    const giftHeaderRef = useRef<HTMLDivElement>(null);
    const [showGiftHeader, setShowGiftHeader] = useState(false);
    const [showLoveStoryHeader, setShowLoveStoryHeader] = useState(false);
    const [showQuote, setShowQuote] = useState(false);
    const [showGroom, setShowGroom] = useState(false);
    const [showBride, setShowBride] = useState(false);
    const [showIntro, setShowIntro] = useState(false);

    const handleCopy = (text: string, id: string) => {
        navigator.clipboard.writeText(text);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    useEffect(() => {
        const observerOptions = { threshold: 0.15 };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    if (entry.target.id === 'quote-sec') setShowQuote(true);
                    if (entry.target.id === 'groom-sec') setShowGroom(true);
                    if (entry.target.id === 'bride-sec') setShowBride(true);
                    if (entry.target.id === 'intro-sec') setShowIntro(true);
                    if (entry.target.id === 'event-header') setShowEventHeader(true);
                    if (entry.target.id === 'countdown-sec') setShowCountdown(true);
                    if (entry.target.id === 'akad-card') setShowAkadCard(true);
                    if (entry.target.id === 'resepsi-card') setShowResepsiCard(true);
                    if (entry.target.id === 'lovestory-header') setShowLoveStoryHeader(true);
                    if (entry.target.id === 'gallery-header') setShowGalleryHeader(true);
                    const photoIdx = entry.target.getAttribute('data-photo-index');
                    if (photoIdx) setVisiblePhotos(prev => ({ ...prev, [photoIdx]: true }));
                    if (entry.target.id === 'gift-header') setShowGiftHeader(true);
                    if (entry.target.id === 'closing-sec') setShowClosing(true);
                }
            });
        }, observerOptions);

        if (quoteRef.current) observer.observe(quoteRef.current);
        if (groomRef.current) observer.observe(groomRef.current);
        if (brideRef.current) observer.observe(brideRef.current);
        if (introRef.current) observer.observe(introRef.current);
        if (eventHeaderRef.current) observer.observe(eventHeaderRef.current);
        if (countdownRef.current) observer.observe(countdownRef.current);
        if (akadCardRef.current) observer.observe(akadCardRef.current);
        if (resepsiCardRef.current) observer.observe(resepsiCardRef.current);
        if (loveStoryHeaderRef.current) observer.observe(loveStoryHeaderRef.current);
        if (galleryHeaderRef.current) observer.observe(galleryHeaderRef.current);
        const photoElements = document.querySelectorAll('[data-photo-index]');
        photoElements.forEach(el => observer.observe(el));
        if (giftHeaderRef.current) observer.observe(giftHeaderRef.current);
        if (closingRef.current) observer.observe(closingRef.current);
        return () => observer.disconnect();
    }, []);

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
    const isBrideFirst = data.name_order === 'wanita-pria'
    const name1 = isBrideFirst ? data.bride_name : data.groom_name
    const name2 = isBrideFirst ? data.groom_name : data.bride_name

    // --- WARNA DINAMIS ---
    const colors = content?.theme_colors || {
        primary: '#8A9A92', // Muted sage / dusty green
        secondary: '#F4F5F4', // Light gray/green paper
        accent: '#D0D8D3',
        text: '#ffffff',
        textDark: '#2C3531'
    };

    const defaultMusic = `${process.env.NEXT_PUBLIC_R2_URL}/master-music/laksana-surgaku.mp3`
    const musicUrl = content.musicUrl || defaultMusic

    const bride = content.bride_details || { fullName: 'Nama Wanita', order: 'Pertama', fatherName: 'Bapak', motherName: 'Ibu', ig: '#' }
    const groom = content.groom_details || { fullName: 'Nama Pria', order: 'Pertama', fatherName: 'Bapak', motherName: 'Ibu', ig: '#' }
    const events: any = content.events || {
        akad: { day: 'SABTU', date: '12 OKTOBER 2026', time: '08.00 WIB', location: 'Lokasi Akad', mapUrl: '#' },
        resepsi: { day: 'SABTU', date: '12 OKTOBER 2026', time: '10.00 WIB', location: 'Lokasi Resepsi', mapUrl: '#' }
    }
    const love_story = content.love_story || { enabled: true, stories: [] }
    const sections: any = content.sections || {}
    const galleryEnabled = sections.gallery?.enabled ?? true
    const savedPhotos = sections.gallery?.photos || []

    // Fallback Video URL
    const galleryVideo = sections.gallery?.videoUrl || sections.gallery?.video || (content as any).galleryVideo || (content as any).videoUrl;

    const gallery = savedPhotos.length > 0 ? savedPhotos : [
        `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/elegan-03/galeri-1.jpg`,
        `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/elegan-03/galeri-2.jpg`,
        `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/elegan-03/galeri-3.jpg`,
        `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/elegan-03/galeri-4.jpg`,
        `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/elegan-03/galeri-5.jpg`,
        `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/elegan-03/galeri-6.jpg`
    ]

    const defaultCover = `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/elegan-03/cover.jpg`
    const coverImage = content.coverPhoto || defaultCover

    const defaultGroom = `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/elegan-03/mempelai-pria.jpg`
    const groomPhoto = content.groomPhoto || defaultGroom

    const defaultBride = `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/elegan-03/mempelai-wanita.jpg`
    const bridePhoto = content.bridePhoto || defaultBride

    const defaultClosing = `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/elegan-03/galeri-6.jpg`
    const closingPhoto = content.closingPhoto || defaultClosing

    const gifts: any = content.gift?.banks || [
        { name: 'BCA', account: '1234567890', holder: 'Ardi Pratama' }
    ]
    const liveStream = content.live_stream || { enabled: false, url: '' }

    const toggleMusic = () => {
        if (!audioRef.current) return
        if (audioRef.current.paused) {
            const playPromise = audioRef.current.play()
            if (playPromise !== undefined) playPromise.then(() => setIsPlaying(true)).catch(() => setIsPlaying(false))
        } else {
            audioRef.current.pause()
            setIsPlaying(false)
        }
    }

    const handleOpen = () => {
        setIsExiting(true)
        setTimeout(() => setIsOpened(true), 1000)
        if (audioRef.current) {
            audioRef.current.play().catch(err => console.log("Audio ditahan:", err))
            setIsPlaying(true)
        }
    }

    useEffect(() => {
        const getTargetDate = () => {
            if (!events?.akad?.date) return new Date().getTime()
            let dateStr = events.akad.date.toLowerCase()
            dateStr = dateStr.replace(/^(senin|selasa|rabu|kamis|jumat|sabtu|minggu)[,\s]*/i, '')
            const bulanMap: Record<string, string> = {
                'januari': 'Jan', 'februari': 'Feb', 'maret': 'Mar', 'april': 'Apr',
                'mei': 'May', 'juni': 'Jun', 'juli': 'Jul', 'agustus': 'Aug', 'september': 'Sep', 'oktober': 'Oct', 'november': 'Nov', 'desember': 'Dec'
            }
            Object.keys(bulanMap).forEach(key => { dateStr = dateStr.replace(key, bulanMap[key]) })
            let timeStr = events?.akad?.time ? events.akad.time.split('-')[0].trim() : '08:00'
            timeStr = timeStr.replace(/[^0-9:]/g, '').substring(0, 5)
            if (!timeStr) timeStr = '08:00'
            const finalDate = new Date(`${dateStr} ${timeStr}`).getTime()
            return isNaN(finalDate) ? new Date().getTime() : finalDate
        }

        const targetDate = getTargetDate()
        const interval = setInterval(() => {
            const now = new Date().getTime()
            const distance = targetDate - now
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

    const formatTanggal = (dateStr: string) => {
        if (!dateStr) return '';
        if (dateStr.match(/^\d{4}-\d{2}-\d{2}$/)) {
            return new Date(dateStr).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
        }
        return dateStr;
    }

    return (
        <div
            className={`w-full max-w-[430px] mx-auto relative bg-[color:var(--color-secondary)] shadow-2xl font-sans selection:bg-[color:var(--color-primary)] selection:text-white ${!isOpened ? 'h-[100dvh] overflow-hidden' : 'min-h-screen'}`}
            style={{
                '--color-primary': colors.primary,
                '--color-secondary': colors.secondary,
                '--color-accent': colors.accent,
                '--color-text': colors.text,
                '--color-text-dark': colors.textDark
            } as React.CSSProperties}
        >
            {/* --- 1. COVER (FLOATING LAYER) --- */}
            {!isOpened && (
                <div className={`absolute inset-0 z-[100] bg-[color:var(--color-secondary)] overflow-hidden transition-all duration-[1000ms] ease-[cubic-bezier(0.87,0,0.13,1)] ${isExiting ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100'}`}>
                    {/* Organic Two-Tone Background */}
                    <div className="absolute top-0 inset-x-0 h-[55vh] bg-[color:var(--color-primary)]/10 rounded-b-[4rem]"></div>

                    <div className="absolute inset-0 flex flex-col items-center pt-20 px-8">
                        {/* Floating Soft Rounded Image */}
                        <div className="w-[75%] max-w-[260px] aspect-[3/4] rounded-[2.5rem] overflow-hidden shadow-2xl mb-12 cover-animate relative z-10 bg-white p-2">
                            <img src={coverImage} alt="Cover" className="w-full h-full object-cover rounded-[2rem]" />
                        </div>

                        <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--color-text-dark)]/60 mb-3 cover-animate cover-delay-150">The Wedding Of</p>
                        <h1 className="text-4xl font-serif text-[color:var(--color-text-dark)] leading-[1.1] cover-animate cover-delay-150 mb-8 text-center" style={{ fontFamily: 'var(--font-playfair)' }}>
                            {name1} & {name2}
                        </h1>

                        <div className="mt-auto pb-16 flex flex-col items-center w-full">
                            <p className="text-[10px] uppercase tracking-[0.2em] text-[color:var(--color-text-dark)]/50 mb-1 cover-animate cover-delay-300">Dear,</p>
                            <p className="text-sm font-bold text-[color:var(--color-text-dark)] mb-6 capitalize cover-animate cover-delay-300">{guestName}</p>

                            <button
                                onClick={handleOpen}
                                className="bg-[color:var(--color-primary)] text-white px-8 py-3 rounded-full text-[10px] uppercase tracking-[0.2em] font-medium shadow-lg hover:opacity-90 transition-all cover-animate cover-delay-500"
                            >
                                Buka Undangan
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* --- 2. MAIN CONTENT --- */}
            <div className="relative w-full min-h-[100dvh] flex flex-col bg-[color:var(--color-secondary)] text-[color:var(--color-text-dark)]">

                {musicUrl && (
                    <>
                        <audio ref={audioRef} loop className="hidden"><source src={musicUrl} type="audio/mpeg" /></audio>
                        <button onClick={toggleMusic} className="fixed bottom-8 right-6 z-50 p-3 bg-white/90 backdrop-blur-md text-[color:var(--color-primary)] rounded-full shadow-xl hover:scale-95 transition-all flex items-center justify-center border border-[color:var(--color-primary)]/20">
                            {isPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                        </button>
                    </>
                )}

                {/* Hero Opened (Floating Hero) */}
                <div className="relative w-full min-h-[90dvh] flex flex-col items-center pt-24 px-8 overflow-hidden bg-white rounded-b-[3rem] shadow-sm pb-16">
                    <p className={`text-[10px] uppercase tracking-[0.3em] text-[color:var(--color-text-dark)]/60 mb-6 transition-all duration-[1500ms] ease-out ${isOpened ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} delay-[800ms]`}>
                        We Are Getting Married
                    </p>
                    <h1 className={`text-5xl font-serif text-center text-[color:var(--color-text-dark)] mb-10 transition-all duration-[1500ms] ease-out ${isOpened ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} delay-[1000ms] leading-tight`} style={{ fontFamily: 'var(--font-playfair)' }}>
                        {name1} <br /> <span className="text-3xl italic text-[color:var(--color-text-dark)]/50">&</span> <br /> {name2}
                    </h1>

                    <div className={`w-full max-w-[280px] aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl p-2 bg-white transition-all duration-[1500ms] ease-out ${isOpened ? 'opacity-100 scale-100' : 'opacity-0 scale-95'} delay-[1200ms]`}>
                        <img src={coverImage} alt="Hero" className="w-full h-full object-cover rounded-[2rem] grayscale-[10%]" />
                    </div>
                </div>

                {/* Quote (Floating Overlap) */}
                <div id="quote-sec" ref={quoteRef} className="px-8 -mt-10 relative z-10 mb-24">
                    <div className={`bg-white rounded-[2rem] p-8 shadow-xl border border-[color:var(--color-primary)]/10 text-center flex flex-col items-center ${showQuote ? 'dramatic-reveal' : 'opacity-0'}`}>
                        <Quote className="w-8 h-8 text-[color:var(--color-primary)]/40 mb-4" />
                        <p className="text-sm font-serif italic text-[color:var(--color-text-dark)] leading-loose mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
                            "{content?.quote || 'Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri.'}"
                        </p>
                        <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-[color:var(--color-text-dark)]/50">
                            {content?.quote_source || 'Q.S. Ar-Rum: 21'}
                        </p>
                    </div>
                </div>

                {/* Couple Profile (Stacked Floating Cards) */}
                <div className="pb-24 px-6 overflow-hidden relative">
                    <div className="absolute top-0 inset-x-0 h-full bg-[color:var(--color-primary)]/5 rounded-t-[4rem]"></div>

                    <p id="intro-sec" ref={introRef} className={`relative z-10 text-[11px] uppercase tracking-widest text-[color:var(--color-text-dark)]/60 text-center max-w-[280px] mx-auto mb-16 pt-16 leading-loose ${showIntro ? 'dramatic-reveal' : 'opacity-0'}`}>
                        Dengan memohon rahmat & ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk hadir.
                    </p>

                    <div className="flex flex-col gap-16 w-full relative z-10">
                        {/* Groom Floating Card */}
                        <div id="groom-sec" ref={groomRef} className={`bg-white rounded-[2.5rem] p-6 shadow-xl flex flex-col items-center ${showGroom ? 'dramatic-reveal' : 'opacity-0'}`} style={{ animationDelay: '200ms' }}>
                            <div className="w-[85%] aspect-square rounded-[2rem] overflow-hidden -mt-16 mb-6 shadow-lg border-4 border-white">
                                <img src={isBrideFirst ? bridePhoto : groomPhoto} className="w-full h-full object-cover object-top grayscale-[10%]" alt="Groom" />
                            </div>

                            <p className="text-[9px] uppercase tracking-[0.3em] text-[color:var(--color-text-dark)]/50 mb-2">
                                {isBrideFirst ? 'The Bride' : 'The Groom'}
                            </p>
                            <h3 className="text-3xl font-serif text-[color:var(--color-text-dark)] mb-4 text-center" style={{ fontFamily: 'var(--font-playfair)' }}>
                                {isBrideFirst ? bride.fullName : groom.fullName}
                            </h3>
                            <p className="text-[11px] text-[color:var(--color-text-dark)]/70 mb-6 text-center px-4 leading-relaxed">
                                {isBrideFirst ? 'Putri' : 'Putra'} {isBrideFirst ? bride.order : groom.order} dari <br /> Bapak {isBrideFirst ? bride.fatherName || '-' : groom.fatherName || '-'} & Ibu {isBrideFirst ? bride.motherName || '-' : groom.motherName || '-'}
                            </p>

                            {(isBrideFirst ? bride.ig : groom.ig) && (
                                <a
                                    href={`https://instagram.com/${(isBrideFirst ? bride.ig : groom.ig).replace('@', '')}`}
                                    target="_blank" rel="noreferrer"
                                    className="bg-[color:var(--color-secondary)] text-[color:var(--color-text-dark)] px-6 py-2.5 rounded-full text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 hover:bg-[color:var(--color-primary)] hover:text-white transition-colors"
                                >
                                    <InstagramIcon className="w-3.5 h-3.5" />
                                    {(isBrideFirst ? bride.ig : groom.ig).replace('@', '')}
                                </a>
                            )}
                        </div>

                        {/* Bride Floating Card */}
                        <div id="bride-sec" ref={brideRef} className={`bg-white rounded-[2.5rem] p-6 shadow-xl flex flex-col items-center ${showBride ? 'dramatic-reveal' : 'opacity-0'}`} style={{ animationDelay: '400ms' }}>
                            <div className="w-[85%] aspect-square rounded-[2rem] overflow-hidden -mt-16 mb-6 shadow-lg border-4 border-white">
                                <img src={isBrideFirst ? groomPhoto : bridePhoto} className="w-full h-full object-cover object-top grayscale-[10%]" alt="Bride" />
                            </div>

                            <p className="text-[9px] uppercase tracking-[0.3em] text-[color:var(--color-text-dark)]/50 mb-2">
                                {isBrideFirst ? 'The Groom' : 'The Bride'}
                            </p>
                            <h3 className="text-3xl font-serif text-[color:var(--color-text-dark)] mb-4 text-center" style={{ fontFamily: 'var(--font-playfair)' }}>
                                {isBrideFirst ? groom.fullName : bride.fullName}
                            </h3>
                            <p className="text-[11px] text-[color:var(--color-text-dark)]/70 mb-6 text-center px-4 leading-relaxed">
                                {isBrideFirst ? 'Putra' : 'Putri'} {isBrideFirst ? groom.order : bride.order} dari <br /> Bapak {isBrideFirst ? groom.fatherName || '-' : bride.fatherName || '-'} & Ibu {isBrideFirst ? groom.motherName || '-' : bride.motherName || '-'}
                            </p>

                            {(isBrideFirst ? groom.ig : bride.ig) && (
                                <a
                                    href={`https://instagram.com/${(isBrideFirst ? groom.ig : bride.ig).replace('@', '')}`}
                                    target="_blank" rel="noreferrer"
                                    className="bg-[color:var(--color-secondary)] text-[color:var(--color-text-dark)] px-6 py-2.5 rounded-full text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 hover:bg-[color:var(--color-primary)] hover:text-white transition-colors"
                                >
                                    <InstagramIcon className="w-3.5 h-3.5" />
                                    {(isBrideFirst ? groom.ig : bride.ig).replace('@', '')}
                                </a>
                            )}
                        </div>
                    </div>
                </div>

                {/* Event Schedule (Two-Tone Overlap) */}
                <div className="relative pt-16 pb-24 px-6">
                    {/* Background Two-Tone: Atas Sekunder, Bawah Putih */}
                    <div className="absolute top-0 inset-x-0 h-[40%] bg-[color:var(--color-primary)]/5 rounded-b-[4rem]"></div>
                    <div className="absolute bottom-0 inset-x-0 h-[60%] bg-white"></div>

                    <div className="relative z-10 flex flex-col items-center">
                        <div id="event-header" ref={eventHeaderRef} className={`mb-12 text-center ${showEventHeader ? 'dramatic-reveal' : 'opacity-0'}`}>
                            <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--color-text-dark)]/50 mb-3">The Schedule</p>
                            <h2 className="text-4xl font-serif text-[color:var(--color-text-dark)]" style={{ fontFamily: 'var(--font-playfair)' }}>Wedding Events</h2>
                        </div>

                        {/* Floating Event Cards */}
                        <div className="w-full flex flex-col gap-8">
                            {/* Akad */}
                            <div id="akad-card" ref={akadCardRef} className={`bg-white rounded-[2rem] p-8 shadow-xl border border-[color:var(--color-primary)]/10 text-center flex flex-col items-center ${showAkadCard ? 'dramatic-reveal' : 'opacity-0'}`} style={{ animationDelay: '200ms' }}>
                                <h3 className="text-2xl font-serif italic mb-4 text-[color:var(--color-text-dark)]" style={{ fontFamily: 'var(--font-playfair)' }}>Akad Nikah</h3>
                                <div className="w-12 h-[1px] bg-[color:var(--color-primary)]/30 mb-5"></div>

                                <p className="text-[11px] uppercase tracking-widest font-bold text-[color:var(--color-text-dark)] mb-2">
                                    {events?.akad?.day}, {formatTanggal(events?.akad?.date)}
                                </p>
                                <p className="text-[11px] uppercase tracking-widest text-[color:var(--color-text-dark)]/70 mb-5">
                                    Pukul {events?.akad?.time || '08:00 WIB'}
                                </p>

                                <p className="text-xs text-[color:var(--color-text-dark)]/80 leading-relaxed whitespace-pre-line mb-6">
                                    {events?.akad?.location}
                                </p>

                                {events?.akad?.mapUrl && (
                                    <a href={events.akad.mapUrl} target="_blank" rel="noreferrer" className="bg-[color:var(--color-secondary)] text-[color:var(--color-text-dark)] px-6 py-2.5 rounded-full text-[9px] uppercase tracking-[0.2em] font-bold hover:bg-[color:var(--color-primary)] hover:text-white transition-colors">
                                        Lihat Lokasi
                                    </a>
                                )}
                            </div>

                            {/* Resepsi */}
                            <div id="resepsi-card" ref={resepsiCardRef} className={`bg-white rounded-[2rem] p-8 shadow-xl border border-[color:var(--color-primary)]/10 text-center flex flex-col items-center ${showResepsiCard ? 'dramatic-reveal' : 'opacity-0'}`} style={{ animationDelay: '400ms' }}>
                                <h3 className="text-2xl font-serif italic mb-4 text-[color:var(--color-text-dark)]" style={{ fontFamily: 'var(--font-playfair)' }}>Resepsi</h3>
                                <div className="w-12 h-[1px] bg-[color:var(--color-primary)]/30 mb-5"></div>

                                <p className="text-[11px] uppercase tracking-widest font-bold text-[color:var(--color-text-dark)] mb-2">
                                    {events?.resepsi?.day}, {formatTanggal(events?.resepsi?.date)}
                                </p>
                                <p className="text-[11px] uppercase tracking-widest text-[color:var(--color-text-dark)]/70 mb-5">
                                    Pukul {events?.resepsi?.time || '10:00 WIB'}
                                </p>

                                <p className="text-xs text-[color:var(--color-text-dark)]/80 leading-relaxed whitespace-pre-line mb-6">
                                    {events?.resepsi?.location}
                                </p>

                                {events?.resepsi?.mapUrl && (
                                    <a href={events.resepsi.mapUrl} target="_blank" rel="noreferrer" className="bg-[color:var(--color-secondary)] text-[color:var(--color-text-dark)] px-6 py-2.5 rounded-full text-[9px] uppercase tracking-[0.2em] font-bold hover:bg-[color:var(--color-primary)] hover:text-white transition-colors">
                                        Lihat Lokasi
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Countdown (Pill Style) */}
                <div className="py-16 bg-white text-center">
                    <div id="countdown-sec" ref={countdownRef} className={`flex justify-center items-center gap-3 px-6 ${showCountdown ? 'dramatic-reveal' : 'opacity-0'}`}>
                        {['Hari', 'Jam', 'Menit', 'Detik'].map((label, index) => {
                            const values = [timeLeft.days, timeLeft.hours, timeLeft.minutes, timeLeft.seconds];
                            return (
                                <div key={label} className="flex-1 bg-[color:var(--color-primary)]/5 rounded-2xl py-4 flex flex-col items-center border border-[color:var(--color-primary)]/10">
                                    <span className="text-2xl font-serif text-[color:var(--color-text-dark)] mb-1" style={{ fontFamily: 'var(--font-playfair)' }}>
                                        {String(values[index]).padStart(2, '0')}
                                    </span>
                                    <span className="text-[8px] uppercase tracking-widest text-[color:var(--color-text-dark)]/60 font-bold">
                                        {label}
                                    </span>
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* Love Story (Floating Timeline) */}
                {love_story.enabled && love_story.stories.length > 0 && (
                    <div className="py-24 px-8 bg-[color:var(--color-secondary)] relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[color:var(--color-primary)]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>

                        <p id="lovestory-header" ref={loveStoryHeaderRef} className={`relative z-10 text-[10px] uppercase tracking-[0.3em] text-[color:var(--color-text-dark)]/50 mb-12 text-center ${showLoveStoryHeader ? 'dramatic-reveal' : 'opacity-0'}`}>
                            Our Journey
                        </p>

                        <div className="relative z-10 flex flex-col gap-8">
                            {love_story.stories.map((story: any, index: number) => (
                                <div key={index} className={`bg-white rounded-3xl p-6 shadow-md border border-white relative ${showLoveStoryHeader ? 'dramatic-reveal' : 'opacity-0'}`} style={{ animationDelay: `${(index + 1) * 200}ms` }}>
                                    <div className="absolute -left-3 top-8 w-6 h-6 bg-[color:var(--color-primary)] rounded-full border-4 border-[color:var(--color-secondary)]"></div>
                                    <h4 className="font-serif text-xl mb-2 text-[color:var(--color-text-dark)] ml-2" style={{ fontFamily: 'var(--font-playfair)' }}>{story.year}</h4>
                                    <p className="text-xs text-[color:var(--color-text-dark)]/70 leading-relaxed whitespace-pre-line ml-2">{story.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Gallery (Soft Rounded Grid) */}
                {galleryEnabled && (gallery.length > 0 || galleryVideo) && (
                    <div className="py-24 px-6 bg-white overflow-hidden rounded-t-[3rem] -mt-8 relative z-20 shadow-[0_-10px_40px_rgba(0,0,0,0.02)]">
                        <div id="gallery-header" ref={galleryHeaderRef} className={`mb-12 flex flex-col items-center text-center ${showGalleryHeader ? 'dramatic-reveal' : 'opacity-0'}`}>
                            <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--color-text-dark)]/50 mb-2">Captured</p>
                            <h2 className="text-4xl font-serif text-[color:var(--color-text-dark)]" style={{ fontFamily: 'var(--font-playfair)' }}>Moments</h2>
                        </div>

                        {gallery.length > 0 && (
                            <div className="grid grid-cols-2 gap-3 mb-4">
                                {gallery.map((img: string, i: number) => {
                                    const isFull = (i % 3 === 0);
                                    return (
                                        <div key={i} data-photo-index={i} className={`overflow-hidden rounded-3xl ${isFull ? 'col-span-2 aspect-video' : 'col-span-1 aspect-square'} ${visiblePhotos[i] ? 'dramatic-reveal' : 'opacity-0'}`} style={{ animationDelay: `${(i % 3) * 200}ms` }}>
                                            <img src={img} alt={`Gallery ${i}`} className="w-full h-full object-cover grayscale-[15%] hover:grayscale-0 transition-all duration-700" />
                                        </div>
                                    )
                                })}
                            </div>
                        )}

                        {galleryVideo && getYouTubeEmbedUrl(galleryVideo) && (
                            <div className={`w-full aspect-video rounded-3xl overflow-hidden shadow-md mt-4 ${showGalleryHeader ? 'dramatic-reveal' : 'opacity-0'}`} style={{ animationDelay: '800ms' }}>
                                <iframe
                                    className="w-full h-full"
                                    src={getYouTubeEmbedUrl(galleryVideo) || ''}
                                    title="Gallery Video"
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                ></iframe>
                            </div>
                        )}
                    </div>
                )}

                {/* Gift (Floating Clean Card) */}
                <div className="py-24 px-6 bg-[color:var(--color-secondary)] text-center relative">
                    <div className="absolute top-0 left-0 w-64 h-64 bg-[color:var(--color-primary)]/10 rounded-full blur-3xl -translate-y-1/4 -translate-x-1/4"></div>

                    <div id="gift-header" ref={giftHeaderRef} className={`relative z-10 ${showGiftHeader ? 'dramatic-reveal' : 'opacity-0'}`}>
                        <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--color-text-dark)]/50 mb-2">Send Love</p>
                        <h2 className="text-4xl font-serif text-[color:var(--color-text-dark)] mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>Wedding Gift</h2>
                        <p className="text-xs leading-relaxed text-[color:var(--color-text-dark)]/70 mb-10 max-w-[280px] mx-auto">
                            Doa dan kehadiran Anda adalah hadiah terbaik. Namun bila Anda ingin memberikan tanda kasih, Anda dapat mengirimkannya melalui:
                        </p>

                        {!showGift ? (
                            <button onClick={() => setShowGift(true)} className="bg-white text-[color:var(--color-text-dark)] px-8 py-3.5 rounded-full text-[10px] uppercase tracking-widest font-bold shadow-lg hover:bg-[color:var(--color-primary)] hover:text-white transition-colors border border-[color:var(--color-primary)]/10">
                                Berikan Hadiah
                            </button>
                        ) : (
                            <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-8 duration-700 w-full max-w-[320px] mx-auto">

                                {gifts.map((gift: any, i: number) => (
                                    <div key={i} className="bg-white rounded-3xl p-8 shadow-xl flex flex-col items-center border border-[color:var(--color-primary)]/10">
                                        <p className="text-[11px] uppercase tracking-widest font-bold mb-4 opacity-60 text-[color:var(--color-primary)]">{gift.name}</p>
                                        <p className="text-2xl font-serif tracking-wider mb-2 text-[color:var(--color-text-dark)]">{gift.account}</p>
                                        <p className="text-[10px] uppercase tracking-widest opacity-80 mb-6 text-[color:var(--color-text-dark)]">A.N {gift.holder}</p>

                                        <button onClick={() => handleCopy(gift.account, `gift-${i}`)} className="bg-[color:var(--color-secondary)] text-[color:var(--color-text-dark)] px-6 py-2.5 rounded-full text-[9px] uppercase tracking-widest font-bold hover:bg-[color:var(--color-primary)] hover:text-white transition-colors">
                                            {copiedId === `gift-${i}` ? 'Berhasil Disalin!' : 'Salin Nomor'}
                                        </button>
                                    </div>
                                ))}

                                {/* Alamat Fisik */}
                                <div className="bg-white rounded-3xl p-8 shadow-xl border border-[color:var(--color-primary)]/10 text-left">
                                    <h4 className="font-serif text-lg mb-5 border-b border-[color:var(--color-primary)]/20 pb-3 text-center text-[color:var(--color-text-dark)]">Alamat Kado</h4>
                                    <div className="text-[11px] leading-relaxed space-y-4 text-[color:var(--color-text-dark)]">
                                        <div>
                                            <span className="opacity-50 block text-[9px] uppercase tracking-widest mb-0.5">Penerima</span>
                                            <span className="font-bold">{content?.gift?.physical?.recipientName || 'Nama Penerima'}</span>
                                        </div>
                                        <div>
                                            <span className="opacity-50 block text-[9px] uppercase tracking-widest mb-0.5">No. Telepon</span>
                                            <span className="font-bold">{content?.gift?.physical?.phone || '-'}</span>
                                        </div>
                                        <div>
                                            <span className="opacity-50 block text-[9px] uppercase tracking-widest mb-0.5">Alamat</span>
                                            <span className="font-bold whitespace-pre-line block">{content?.gift?.physical?.address || 'Alamat belum ditambahkan'}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* GUESTBOOK DIPANGGIL NANTI */}
                <Guestbook invitationId={data.invitation_id || ''} isPreview={data.isPreview ?? !data.invitation_id} />

                {/* Closing (Floating Photo) */}
                <div id="closing-sec" ref={closingRef} className="relative py-24 px-6 flex flex-col items-center bg-white rounded-t-[3rem] -mt-8 shadow-[0_-10px_40px_rgba(0,0,0,0.02)] z-20">
                    <div className={`w-[85%] max-w-[280px] aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl mb-12 ${showClosing ? 'dramatic-reveal' : 'opacity-0'}`}>
                        <img src={closingPhoto} alt="Closing" className="w-full h-full object-cover grayscale-[10%]" />
                    </div>

                    <div className={`text-center max-w-[280px] mx-auto ${showClosing ? 'dramatic-reveal' : 'opacity-0'}`} style={{ animationDelay: '300ms' }}>
                        <h2 className="text-4xl font-serif text-[color:var(--color-text-dark)] mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>Terima Kasih</h2>
                        <p className="text-[11px] leading-loose opacity-80 mb-8 whitespace-pre-line text-[color:var(--color-text-dark)]">
                            {content.closing_text || 'Merupakan suatu kebahagiaan dan kehormatan bagi kami, apabila Bapak/Ibu/Saudara/i, berkenan hadir dan memberikan do\'a restu kepada kami.'}
                        </p>
                        <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-[color:var(--color-primary)]">
                            {name1} & {name2}
                        </p>
                    </div>
                </div>

                <footer className="py-8 bg-white flex flex-col items-center justify-center border-t border-[color:var(--color-primary)]/10">
                    <p className="text-[9px] uppercase tracking-[0.2em] text-[color:var(--color-text-dark)]/50 font-medium">
                        Design by <span className="font-bold text-[color:var(--color-primary)]">TemuHati</span>
                    </p>
                </footer>
            </div>
        </div>
    )
}