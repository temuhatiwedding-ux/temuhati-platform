'use client'

import { useState, useRef, useEffect } from 'react'
import { createClient } from '@/utils/supabase/client'
import { Volume2, VolumeX, MapPin, Quote, } from 'lucide-react'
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
const CopyIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
    </svg>
)

export default function Elegan02({ data }: { data: InvitationData }) {
    const searchParams = useSearchParams()
    const guestName = searchParams.get('to') || 'Bapak/Ibu/Saudara/i'
    const guestId = searchParams.get('id')

    // --- STATE ANIMASI & AUDIO ---
    const [isOpened, setIsOpened] = useState(false)
    const [isExiting, setIsExiting] = useState(false)
    const [isPlaying, setIsPlaying] = useState(false)
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
    const [showGift, setShowGift] = useState(false)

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
    const footerRef = useRef<HTMLElement>(null);
    const [showFooter, setShowFooter] = useState(false);
    const [showGalleryHeader, setShowGalleryHeader] = useState(false);
    const giftHeaderRef = useRef<HTMLDivElement>(null);
    const [showGiftHeader, setShowGiftHeader] = useState(false);
    const [copiedId, setCopiedId] = useState<string | null>(null);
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
                    if (photoIdx) {
                        setVisiblePhotos(prev => ({ ...prev, [photoIdx]: true }));
                    }
                    if (entry.target.id === 'gift-header') setShowGiftHeader(true);
                    if (entry.target.id === 'closing-sec') setShowClosing(true);
                    if (entry.target.id === 'footer-sec') setShowFooter(true);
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
        if (footerRef.current) observer.observe(footerRef.current);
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

    // --- WARNA DINAMIS (Bisa disesuaikan Klien) ---
    const colors = content?.theme_colors || {
        primary: '#4A534D', // Lebih deep/matte untuk editorial
        secondary: '#F8F8F6', // Off-white warm paper
        accent: '#D3D5D1', // Soft border
        text: '#ffffff',
        textDark: '#1A1C1A' // Hampir hitam, sangat tajam
    };
    const themeColor = colors.primary;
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
    const galleryVideo = sections.gallery?.videoUrl || sections.gallery?.video || (content as any).galleryVideo || (content as any).videoUrl;
    const gallery = savedPhotos.length > 0 ? savedPhotos : [
        `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/elegan-01/galeri-1.jpg`,
        `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/elegan-01/galeri-2.jpg`,
        `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/elegan-01/galeri-3.jpg`,
        `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/elegan-01/galeri-4.jpg`,
        `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/elegan-01/galeri-5.jpg`,
        `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/elegan-01/galeri-6.jpg`
    ]

    const defaultCover = `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/elegan-01/cover.jpg`
    const coverImage = content.coverPhoto || defaultCover

    const defaultGroom = `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/elegan-01/mempelai-pria.jpg`
    const groomPhoto = content.groomPhoto || defaultGroom

    const defaultBride = `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/elegan-01/mempelai-wanita.jpg`
    const bridePhoto = content.bridePhoto || defaultBride

    // Pakai galeri-6.jpg buat foto closing karena lu gak cantumin nama file khusus penutup
    const defaultClosing = `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/elegan-01/galeri-6.jpg`
    const closingPhoto = content.closingPhoto || defaultClosing

    const gifts: any = content.gift?.banks || [
        { name: 'BCA', account: '1234567890', holder: 'Ardi Pratama' },
        { name: 'MANDIRI', account: '0987654321', holder: 'Rania Safitri' }
    ]
    const liveStream = content.live_stream || { enabled: false, url: '' }

    const toggleMusic = () => {
        if (!audioRef.current) return
        if (audioRef.current.paused) {
            const playPromise = audioRef.current.play()
            if (playPromise !== undefined) {
                playPromise.then(() => setIsPlaying(true)).catch(() => setIsPlaying(false))
            }
        } else {
            audioRef.current.pause()
            setIsPlaying(false)
        }
    }

    const handleOpen = () => {
        setIsExiting(true)
        setTimeout(() => setIsOpened(true), 1000)
        if (audioRef.current) {
            audioRef.current.play().catch(err => console.log("Audio ditahan browser:", err))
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
                'mei': 'May', 'juni': 'Jun', 'juli': 'Jul', 'agustus': 'Aug',
                'september': 'Sep', 'oktober': 'Oct', 'november': 'Nov', 'desember': 'Dec'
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
            const date = new Date(dateStr);
            return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
        }
        return dateStr;
    }

    const calendarTitle = encodeURIComponent(`Pernikahan ${data.groom_name || 'Mempelai'} & ${data.bride_name || 'Mempelai'}`);
    const calendarDetails = encodeURIComponent(`Kehadiran dan doa restu Anda sangat berarti bagi kami.`);
    const calendarLocation = encodeURIComponent(events?.akad?.location || '');
    let calendarDates = '';
    if (events?.akad?.date) {
        const formattedDate = events.akad.date.replace(/-/g, '');
        calendarDates = `&dates=${formattedDate}/${formattedDate}`;
    }
    const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${calendarTitle}&details=${calendarDetails}&location=${calendarLocation}${calendarDates}`;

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
            {/* --- 1. COVER (EDITORIAL) --- */}
            {!isOpened && (
                <div className={`absolute inset-0 z-[100] bg-[color:var(--color-secondary)] overflow-hidden transition-all duration-[1000ms] ease-[cubic-bezier(0.87,0,0.13,1)] ${isExiting ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100'}`}>

                    {/* Foto Full Background */}
                    <img src={coverImage} alt="Cover" className="absolute inset-0 w-full h-full object-cover object-center" />

                    {/* Gradient Overlay (Biar teks putih gampang dibaca) */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

                    {/* Layout Teks Editorial */}
                    <div className="absolute bottom-0 w-full flex flex-col items-center justify-end px-8 pb-16 text-center text-white">
                        <p className="text-[9px] uppercase tracking-[0.4em] text-white/80 mb-3 cover-animate">The Wedding Of</p>

                        <h1 className="text-5xl font-serif text-white leading-[0.9] cover-animate cover-delay-150 mb-8 drop-shadow-md" style={{ fontFamily: 'var(--font-playfair)' }}>
                            <span className="block">{name1}</span>
                            <span className="block text-2xl italic my-3 text-white/70">&</span>
                            <span className="block">{name2}</span>
                        </h1>

                        <div className="w-[1px] h-10 bg-white/40 mb-6 cover-animate cover-delay-300"></div>

                        <p className="text-[10px] uppercase tracking-[0.2em] text-white/70 mb-1 cover-animate cover-delay-300">Kepada Yth.</p>
                        <p className="text-sm font-bold text-white mb-10 capitalize cover-animate cover-delay-300 drop-shadow-md">{guestName}</p>

                        <button
                            onClick={handleOpen}
                            className="text-[10px] uppercase tracking-[0.3em] font-medium border-b border-white text-white pb-1 hover:text-white/70 hover:border-white/70 transition-all cover-animate cover-delay-500"
                        >
                            Buka Undangan
                        </button>
                    </div>
                </div>
            )}

            {/* --- 2. MAIN CONTENT --- */}
            <div className="relative w-full min-h-[100dvh] flex flex-col bg-[color:var(--color-secondary)] text-[color:var(--color-text-dark)]">

                {musicUrl && (
                    <>
                        <audio ref={audioRef} loop className="hidden"><source src={musicUrl} type="audio/mpeg" /></audio>
                        <button onClick={toggleMusic} className="fixed bottom-8 right-6 z-50 p-3 bg-white/80 backdrop-blur-md text-[color:var(--color-text-dark)] rounded-full shadow-lg hover:scale-95 transition-all flex items-center justify-center border border-[color:var(--color-accent)]">
                            {isPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                        </button>
                    </>
                )}

                {/* Hero Opened (Minimalist Text Top, Image Bottom) */}
                <div className="relative w-full h-[100dvh] flex flex-col pt-24 px-8 overflow-hidden bg-[color:var(--color-secondary)]">
                    <div className="relative z-10 w-full text-left">
                        <p className={`text-[10px] uppercase tracking-[0.4em] text-[color:var(--color-text-dark)]/60 mb-4 transition-all duration-[1500ms] ease-out ${isOpened ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'} delay-[800ms]`}>
                            We Are Getting Married
                        </p>
                        <h1 className={`text-6xl font-serif leading-[0.9] text-[color:var(--color-text-dark)] mb-12 transition-all duration-[1500ms] ease-out ${isOpened ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'} delay-[1000ms]`} style={{ fontFamily: 'var(--font-playfair)' }}>
                            <span className="block">{name1}</span>
                            <span className="block text-4xl italic text-[color:var(--color-text-dark)]/50 my-2">&</span>
                            <span className="block">{name2}</span>
                        </h1>

                        <div className={`flex items-end gap-6 transition-all duration-[1500ms] ease-out ${isOpened ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'} delay-[1200ms]`}>
                            <div className="text-[10px] uppercase tracking-[0.2em] text-[color:var(--color-text-dark)]/70">
                                <p className="font-bold">{events.resepsi?.date}</p>
                                <p className="opacity-70 mt-1">{events.resepsi?.location?.split(',')[0]}</p>
                            </div>
                        </div>
                    </div>

                    {/* Big Hero Image Assymetrical */}
                    <div className={`absolute bottom-0 right-0 w-[85%] h-[60vh] transition-transform duration-[2000ms] ease-out ${isOpened ? 'translate-y-0' : 'translate-y-[20%]'}`}>
                        <img src={coverImage} alt="Hero" className="w-full h-full object-cover object-center grayscale-[20%]" />
                    </div>
                </div>

                {/* Quote (Artistic Layout) */}
                <div id="quote-sec" ref={quoteRef} className="py-24 px-8 bg-white relative">
                    <Quote className={`absolute top-16 left-8 w-16 h-16 fill-[color:var(--color-secondary)] stroke-none rotate-180 -z-0 ${showQuote ? 'opacity-100' : 'opacity-0'} transition-opacity duration-1000`} />
                    <p className={`relative z-10 text-xl font-serif italic text-[color:var(--color-text-dark)] leading-relaxed mb-8 whitespace-pre-wrap ${showQuote ? 'dramatic-reveal' : 'opacity-0'}`} style={{ fontFamily: 'var(--font-playfair)', animationDelay: '200ms' }}>
                        "{content?.quote || 'Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri.'}"
                    </p>
                    <p className={`text-[10px] uppercase tracking-[0.3em] font-semibold text-[color:var(--color-text-dark)]/60 ${showQuote ? 'dramatic-reveal' : 'opacity-0'}`} style={{ animationDelay: '600ms' }}>
                        {content?.quote_source || 'Q.S. Ar-Rum: 21'}
                    </p>
                </div>

                {/* Couple Profile (Asymmetrical Overlap) */}
                <div className="py-24 overflow-hidden bg-[color:var(--color-secondary)] relative">

                    <p id="intro-sec" ref={introRef} className={`text-[11px] uppercase tracking-widest text-[color:var(--color-text-dark)]/60 text-center max-w-[280px] mx-auto mb-20 leading-loose ${showIntro ? 'dramatic-reveal' : 'opacity-0'}`}>
                        Dengan memohon rahmat & ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk hadir.
                    </p>

                    <div className="flex flex-col gap-20 w-full">

                        {/* Person 1 (Offset Right) */}
                        <div id="groom-sec" ref={groomRef} className="w-[85%] ml-auto pr-6 relative">
                            <div className={`aspect-[3/4] overflow-hidden ${showGroom ? 'dramatic-reveal' : 'opacity-0'}`} style={{ animationDelay: '200ms' }}>
                                <img
                                    src={isBrideFirst ? bridePhoto : groomPhoto}
                                    className="w-full h-full object-cover grayscale-[10%]"
                                    alt="Person 1"
                                    onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/elegan-02/galeri-1.jpg`; }}
                                />
                            </div>

                            {/* Text overlapping image to the left */}
                            <div className={`absolute -bottom-10 -left-4 bg-white p-6 shadow-xl border border-[color:var(--color-text-dark)]/10 w-[90%] max-w-[260px] ${showGroom ? 'dramatic-reveal' : 'opacity-0'}`} style={{ animationDelay: '500ms' }}>
                                <p className="text-[9px] uppercase tracking-[0.3em] text-[color:var(--color-text-dark)]/50 mb-2">
                                    {isBrideFirst ? 'The Bride' : 'The Groom'}
                                </p>
                                <h3 className="text-2xl font-serif text-[color:var(--color-text-dark)] leading-none mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
                                    {isBrideFirst ? bride.fullName : groom.fullName}
                                </h3>

                                <p className="text-[10px] text-[color:var(--color-text-dark)]/70 mb-5 leading-relaxed">
                                    {isBrideFirst ? 'Putri' : 'Putra'} {isBrideFirst ? bride.order : groom.order} dari Bapak {isBrideFirst ? bride.fatherName || '-' : groom.fatherName || '-'} & Ibu {isBrideFirst ? bride.motherName || '-' : groom.motherName || '-'}
                                </p>

                                {(isBrideFirst ? bride.ig : groom.ig) && (
                                    <a
                                        href={`https://instagram.com/${(isBrideFirst ? bride.ig : groom.ig).replace('@', '')}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-2 text-[9px] uppercase tracking-widest font-bold border-b border-[color:var(--color-text-dark)] text-[color:var(--color-text-dark)] pb-1 hover:opacity-50 transition-opacity"
                                    >
                                        <InstagramIcon className="w-3 h-3" />
                                        {(isBrideFirst ? bride.ig : groom.ig).startsWith('@') ? (isBrideFirst ? bride.ig : groom.ig) : `@${isBrideFirst ? bride.ig : groom.ig}`}
                                    </a>
                                )}
                            </div>
                        </div>

                        {/* Person 2 (Offset Left) */}
                        <div id="bride-sec" ref={brideRef} className="w-[85%] mr-auto pl-6 relative mt-10">
                            <div className={`aspect-[4/5] overflow-hidden ${showBride ? 'dramatic-reveal' : 'opacity-0'}`} style={{ animationDelay: '200ms' }}>
                                <img
                                    src={isBrideFirst ? groomPhoto : bridePhoto}
                                    className="w-full h-full object-cover grayscale-[10%]"
                                    alt="Person 2"
                                    onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/elegan-02/galeri-2.jpg`; }}
                                />
                            </div>

                            {/* Text overlapping image to the right */}
                            <div className={`absolute -bottom-10 -right-4 bg-white p-6 shadow-xl border border-[color:var(--color-text-dark)]/10 w-[90%] max-w-[260px] text-right ${showBride ? 'dramatic-reveal' : 'opacity-0'}`} style={{ animationDelay: '500ms' }}>
                                <p className="text-[9px] uppercase tracking-[0.3em] text-[color:var(--color-text-dark)]/50 mb-2">
                                    {isBrideFirst ? 'The Groom' : 'The Bride'}
                                </p>
                                <h3 className="text-2xl font-serif text-[color:var(--color-text-dark)] leading-none mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
                                    {isBrideFirst ? groom.fullName : bride.fullName}
                                </h3>

                                <p className="text-[10px] text-[color:var(--color-text-dark)]/70 mb-5 leading-relaxed">
                                    {isBrideFirst ? 'Putra' : 'Putri'} {isBrideFirst ? groom.order : bride.order} dari Bapak {isBrideFirst ? groom.fatherName || '-' : bride.fatherName || '-'} & Ibu {isBrideFirst ? groom.motherName || '-' : bride.motherName || '-'}
                                </p>

                                {(isBrideFirst ? groom.ig : bride.ig) && (
                                    <a
                                        href={`https://instagram.com/${(isBrideFirst ? groom.ig : bride.ig).replace('@', '')}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center justify-end gap-2 text-[9px] uppercase tracking-widest font-bold border-b border-[color:var(--color-text-dark)] text-[color:var(--color-text-dark)] pb-1 hover:opacity-50 transition-opacity"
                                    >
                                        <InstagramIcon className="w-3 h-3" />
                                        {(isBrideFirst ? groom.ig : bride.ig).startsWith('@') ? (isBrideFirst ? groom.ig : bride.ig) : `@${isBrideFirst ? groom.ig : bride.ig}`}
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Event Schedule (Clean Borderless) */}
                <div className="py-24 px-8 bg-white text-center">

                    <div id="event-header" ref={eventHeaderRef} className={`mb-16 flex flex-col items-center ${showEventHeader ? 'dramatic-reveal' : 'opacity-0'}`}>
                        {/* 👇 Tambahan Foto Event Bergaya Editorial */}
                        <div className="w-full max-w-[260px] aspect-[4/5] overflow-hidden mb-12 shadow-sm border border-[color:var(--color-text-dark)]/10">
                            <img
                                src={content?.akadPhoto || `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/elegan-01/galeri-1.jpg`}
                                alt="Event"
                                className="w-full h-full object-cover grayscale-[10%]"
                                onError={(e) => {
                                    e.currentTarget.onerror = null;
                                    e.currentTarget.src = `${process.env.NEXT_PUBLIC_R2_URL}/dummy-photos/elegan-01/galeri-1.jpg`;
                                }}
                            />
                        </div>

                        <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--color-text-dark)]/50 mb-4">The Schedule</p>
                        <h2 className="text-5xl font-serif text-[color:var(--color-text-dark)]" style={{ fontFamily: 'var(--font-playfair)' }}>Events</h2>
                    </div>

                    {/* Countdown Editorial Style */}
                    <div id="countdown-sec" ref={countdownRef} className={`flex justify-center items-center gap-6 mb-20 ${showCountdown ? 'dramatic-reveal' : 'opacity-0'}`} style={{ animationDelay: '200ms' }}>
                        {['Hari', 'Jam', 'Menit', 'Detik'].map((label, index) => {
                            const values = [timeLeft.days, timeLeft.hours, timeLeft.minutes, timeLeft.seconds];
                            return (
                                <div key={label} className="flex flex-col items-center">
                                    <span className="text-4xl font-serif text-[color:var(--color-text-dark)] mb-2" style={{ fontFamily: 'var(--font-playfair)' }}>
                                        {String(values[index]).padStart(2, '0')}
                                    </span>
                                    <span className="text-[8px] uppercase tracking-[0.3em] text-[color:var(--color-text-dark)]/50 font-bold">
                                        {label}
                                    </span>
                                </div>
                            )
                        })}
                    </div>

                    {/* Akad Nikah - Clean Layout */}
                    <div id="akad-card" ref={akadCardRef} className={`border-t border-[color:var(--color-text-dark)]/10 py-12 flex flex-col items-center ${showAkadCard ? 'dramatic-reveal' : 'opacity-0'}`} style={{ animationDelay: '200ms' }}>
                        <h3 className="text-2xl font-serif italic mb-6 text-[color:var(--color-text-dark)]" style={{ fontFamily: 'var(--font-playfair)' }}>Akad Nikah</h3>

                        <div className="flex items-center gap-6 mb-8 text-[color:var(--color-text-dark)] text-[11px] uppercase tracking-widest font-semibold">
                            <span>{events?.akad?.day}</span>
                            <div className="w-[1px] h-4 bg-[color:var(--color-text-dark)]/30"></div>
                            <span>{formatTanggal(events?.akad?.date)}</span>
                            <div className="w-[1px] h-4 bg-[color:var(--color-text-dark)]/30"></div>
                            <span>{events?.akad?.time || '08:00 WIB'}</span>
                        </div>

                        <p className="text-xs text-[color:var(--color-text-dark)]/70 leading-loose whitespace-pre-line mb-8 max-w-[280px]">
                            {events?.akad?.location}
                        </p>

                        {events?.akad?.mapUrl && (
                            <a href={events.akad.mapUrl} target="_blank" rel="noreferrer" className="text-[10px] uppercase tracking-[0.2em] font-medium border-b border-[color:var(--color-text-dark)] pb-1 hover:opacity-50 transition-opacity">
                                View Location
                            </a>
                        )}
                    </div>

                    {/* Resepsi - Clean Layout */}
                    <div id="resepsi-card" ref={resepsiCardRef} className={`border-t border-b border-[color:var(--color-text-dark)]/10 py-12 flex flex-col items-center ${showResepsiCard ? 'dramatic-reveal' : 'opacity-0'}`} style={{ animationDelay: '400ms' }}>
                        <h3 className="text-2xl font-serif italic mb-6 text-[color:var(--color-text-dark)]" style={{ fontFamily: 'var(--font-playfair)' }}>Wedding Reception</h3>

                        <div className="flex items-center gap-6 mb-8 text-[color:var(--color-text-dark)] text-[11px] uppercase tracking-widest font-semibold">
                            <span>{events?.resepsi?.day}</span>
                            <div className="w-[1px] h-4 bg-[color:var(--color-text-dark)]/30"></div>
                            <span>{formatTanggal(events?.resepsi?.date)}</span>
                            <div className="w-[1px] h-4 bg-[color:var(--color-text-dark)]/30"></div>
                            <span>{events?.resepsi?.time || '10:00 WIB'}</span>
                        </div>

                        <p className="text-xs text-[color:var(--color-text-dark)]/70 leading-loose whitespace-pre-line mb-8 max-w-[280px]">
                            {events?.resepsi?.location}
                        </p>

                        {events?.resepsi?.mapUrl && (
                            <a href={events.resepsi.mapUrl} target="_blank" rel="noreferrer" className="text-[10px] uppercase tracking-[0.2em] font-medium border-b border-[color:var(--color-text-dark)] pb-1 hover:opacity-50 transition-opacity">
                                View Location
                            </a>
                        )}
                    </div>
                </div>

                {/* Love Story (Minimalist Timeline) */}
                {love_story.enabled && love_story.stories.length > 0 && (
                    <div className="py-24 px-8 bg-[color:var(--color-secondary)]">
                        <p id="lovestory-header" ref={loveStoryHeaderRef} className={`text-[10px] uppercase tracking-[0.3em] text-[color:var(--color-text-dark)]/50 mb-16 text-center ${showLoveStoryHeader ? 'dramatic-reveal' : 'opacity-0'}`}>
                            The Story Begins
                        </p>

                        <div className="flex flex-col gap-12 border-l border-[color:var(--color-text-dark)]/20 pl-6 ml-2">
                            {love_story.stories.map((story: any, index: number) => (
                                <div key={index} className={`relative ${showLoveStoryHeader ? 'dramatic-reveal' : 'opacity-0'}`} style={{ animationDelay: `${(index + 1) * 200}ms` }}>
                                    {/* Timeline Dot */}
                                    <div className="absolute -left-[29px] top-2 w-[5px] h-[5px] bg-[color:var(--color-text-dark)] rounded-full"></div>
                                    <h4 className="font-serif text-2xl mb-3 text-[color:var(--color-text-dark)]" style={{ fontFamily: 'var(--font-playfair)' }}>{story.year}</h4>
                                    <p className="text-xs text-[color:var(--color-text-dark)]/70 leading-loose whitespace-pre-line max-w-[280px]">{story.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Gallery (Editorial Masonry Mock & Video) */}
                {galleryEnabled && (gallery.length > 0 || sections.gallery?.video) && (
                    <div className="py-24 px-6 bg-white overflow-hidden">
                        <div id="gallery-header" ref={galleryHeaderRef} className={`mb-16 flex flex-col items-center ${showGalleryHeader ? 'dramatic-reveal' : 'opacity-0'}`}>
                            <h2 className="text-5xl font-serif text-[color:var(--color-text-dark)] mb-2" style={{ fontFamily: 'var(--font-playfair)' }}>Journal</h2>
                            <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--color-text-dark)]/50">Captured Moments</p>
                        </div>

                        {/* Varying Grid spans for editorial look */}
                        {gallery.length > 0 && (
                            <div className="grid grid-cols-2 gap-2 mb-2">
                                {gallery.map((img: string, i: number) => {
                                    // Pola selang seling: Foto ke-1 full width, ke-2 dan 3 setengah, dst.
                                    const isFull = (i % 3 === 0);
                                    return (
                                        <div key={i} data-photo-index={i} className={`overflow-hidden ${isFull ? 'col-span-2 aspect-video' : 'col-span-1 aspect-[4/5]'} ${visiblePhotos[i] ? 'dramatic-reveal' : 'opacity-0'}`} style={{ animationDelay: `${(i % 3) * 200}ms` }}>
                                            <img src={img} alt={`Gallery ${i}`} className="w-full h-full object-cover grayscale-[15%] hover:grayscale-0 transition-all duration-700" />
                                        </div>
                                    )
                                })}
                            </div>
                        )}

                        {/* Tambahan Video Galeri */}
                        {galleryVideo && getYouTubeEmbedUrl(galleryVideo) && (
                            <div className={`w-full aspect-video border border-[color:var(--color-text-dark)]/10 p-1 bg-white mt-2 ${showGalleryHeader ? 'dramatic-reveal' : 'opacity-0'}`} style={{ animationDelay: '800ms' }}>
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

                {/* LIVE STREAMING / CINEMATIC VIDEO (Editorial Style) */}
                {Boolean(liveStream?.enabled) && liveStream?.url && (
                    <div className="py-24 px-8 bg-white text-center overflow-hidden border-t border-[color:var(--color-text-dark)]/10">
                        <div className="mb-16">
                            <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--color-text-dark)]/50 mb-4">Cinematic</p>
                            <h2 className="text-5xl font-serif text-[color:var(--color-text-dark)]" style={{ fontFamily: 'var(--font-playfair)' }}>Video</h2>
                        </div>

                        <p className="text-xs text-[color:var(--color-text-dark)]/70 leading-loose mb-12 max-w-[280px] mx-auto">
                            Saksikan juga momen bahagia kami yang terangkai secara visual, atau saksikan siaran langsung acara kami.
                        </p>

                        {/* Frame Video Minimalis ala Majalah */}
                        <div className="w-full max-w-lg mx-auto aspect-video shadow-xl border border-[color:var(--color-text-dark)]/10 bg-white p-2">
                            {getYouTubeEmbedUrl(liveStream.url) ? (
                                <iframe
                                    className="w-full h-full"
                                    src={getYouTubeEmbedUrl(liveStream.url) || ''}
                                    title="YouTube Video"
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                ></iframe>
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-[color:var(--color-secondary)]">
                                    <p className="text-[10px] uppercase tracking-widest text-[color:var(--color-text-dark)]/50 font-bold">Link Video Tidak Valid</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Gift (Outline Minimalist) */}
                <div className="py-24 px-8 bg-[color:var(--color-secondary)] text-center overflow-hidden">
                    <div id="gift-header" ref={giftHeaderRef} className={`${showGiftHeader ? 'dramatic-reveal' : 'opacity-0'}`}>
                        <h2 className="text-4xl font-serif text-[color:var(--color-text-dark)] mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>Wedding Gift</h2>
                        <p className="text-xs leading-loose text-[color:var(--color-text-dark)]/70 mb-10 max-w-[280px] mx-auto">
                            Doa dan kehadiran Anda adalah hadiah terbaik. Namun bila Anda ingin memberikan tanda kasih, Anda dapat mengirimkannya melalui:
                        </p>

                        {!showGift ? (
                            <button onClick={() => setShowGift(true)} className="text-[10px] uppercase tracking-[0.2em] font-bold border-b border-[color:var(--color-text-dark)] text-[color:var(--color-text-dark)] pb-1 hover:opacity-50 transition-opacity">
                                Send A Gift
                            </button>
                        ) : (
                            <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-8 duration-700 w-full max-w-[320px] mx-auto">

                                {gifts.map((gift: any, i: number) => (
                                    <div key={i} className="border border-[color:var(--color-text-dark)]/20 p-8 flex flex-col items-center bg-white text-[color:var(--color-text-dark)]">
                                        <p className="text-[10px] uppercase tracking-[0.3em] font-bold mb-6 opacity-60">{gift.name}</p>
                                        <p className="text-2xl font-serif tracking-widest mb-2">{gift.account}</p>
                                        <p className="text-[11px] uppercase tracking-widest opacity-80 mb-6">A.N {gift.holder}</p>

                                        <button onClick={() => handleCopy(gift.account, `gift-${i}`)} className="text-[9px] uppercase tracking-widest font-semibold border border-[color:var(--color-text-dark)] px-4 py-2 hover:bg-[color:var(--color-text-dark)] hover:text-white transition-colors">
                                            {copiedId === `gift-${i}` ? 'COPIED!' : 'COPY NUMBER'}
                                        </button>
                                    </div>
                                ))}

                                {/* Alamat Fisik */}
                                <div className="border border-[color:var(--color-text-dark)]/20 p-8 text-left bg-white text-[color:var(--color-text-dark)]">
                                    <h4 className="font-serif italic text-lg mb-6 border-b border-[color:var(--color-text-dark)]/10 pb-4 text-center">Physical Gift</h4>
                                    <div className="text-[11px] uppercase tracking-widest leading-loose space-y-4">
                                        <div>
                                            <span className="opacity-50 block text-[9px]">Penerima</span>
                                            <span className="font-bold">{content?.gift?.physical?.recipientName || 'Nama Penerima'}</span>
                                        </div>
                                        <div>
                                            <span className="opacity-50 block text-[9px]">No. Telepon</span>
                                            <span className="font-bold">{content?.gift?.physical?.phone || '-'}</span>
                                        </div>
                                        <div>
                                            <span className="opacity-50 block text-[9px]">Alamat</span>
                                            <span className="font-bold whitespace-pre-line block">{content?.gift?.physical?.address || 'Alamat belum ditambahkan'}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <Guestbook invitationId={data.invitation_id || ''} isPreview={data.isPreview ?? !data.invitation_id} />

                {/* Closing (Full bleed Photo) */}
                <div id="closing-sec" ref={closingRef} className="relative py-32 px-8 flex flex-col items-center justify-center min-h-[80vh] overflow-hidden text-center text-white">
                    <img src={closingPhoto} alt="Closing" className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[3000ms] ${showClosing ? 'scale-100' : 'scale-110'}`} />
                    <div className="absolute inset-0 bg-black/40"></div>

                    <div className={`relative z-10 ${showClosing ? 'dramatic-reveal' : 'opacity-0'}`} style={{ animationDelay: '400ms' }}>
                        <h2 className="text-6xl font-serif mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>Thank You</h2>
                        <p className="text-[11px] leading-loose max-w-[280px] mx-auto mb-10 opacity-90 whitespace-pre-line">
                            {content.closing_text || 'Merupakan suatu kebahagiaan dan kehormatan bagi kami, apabila Bapak/Ibu/Saudara/i, berkenan hadir dan memberikan do\'a restu kepada kami.'}
                        </p>
                        <p className="text-[9px] uppercase tracking-[0.4em] font-semibold opacity-80">
                            {name1} & {name2}
                        </p>
                    </div>
                </div>

                {/* FOOTER */}
                <footer id="footer-sec" ref={footerRef} className="py-8 bg-white flex flex-col items-center justify-center">
                    <p className="text-[9px] uppercase tracking-[0.2em] text-[color:var(--color-text-dark)]/50 font-medium">
                        Design by <span className="font-bold text-[color:var(--color-text-dark)]">TemuHati</span>
                    </p>
                </footer>

            </div>
        </div>
    )
}