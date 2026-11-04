import { Heart, CalendarDays, CheckCircle, ImageIcon, Palette, Copy, ExternalLink, X } from 'lucide-react'
import { TEMPLATE_CONFIG, PRESET_MUSIC } from '@/lib/constants'

interface EditorTabProps {
    formData: any;
    setFormData: React.Dispatch<React.SetStateAction<any>>;
    user: any;
    invitationSlug: string;
    invitationStatus: string;
    paymentStatus: string;
    isCustomColor: boolean;
    setIsCustomColor: any;
    setIsPublishModalOpen: any;
    activeTemplates: string[];
    handleImageSelect: (e: any, field: string, index?: number) => void;
    handleGallerySelect: (e: any, index: number) => void;
    removeGalleryPhoto: (index: number) => void;
    handleUploadMusic: (e: any) => void;
    updateNested: (category: string, field: string, value: any) => void;
    updateEvent: (event: 'akad' | 'resepsi', field: string, value: string) => void;
    addStory: () => void;
    updateStory: (index: number, field: string, value: string) => void;
    copyLink: () => void;
}

export default function EditorTab({
    formData, setFormData, user, invitationSlug, invitationStatus, paymentStatus,
    isCustomColor, setIsCustomColor, setIsPublishModalOpen, activeTemplates,
    handleImageSelect, handleGallerySelect, removeGalleryPhoto, handleUploadMusic,
    updateNested, updateEvent, addStory, updateStory, copyLink
}: EditorTabProps) {

    const activeConfig = TEMPLATE_CONFIG[formData.template_id] || TEMPLATE_CONFIG['rustic-01']
    const hasSeparatePhotos = activeConfig.hasSeparateEventPhotos !== false;

    return (
        <div>
            {/* ===================== STATUS BANNER ===================== */}
            <div className="mb-8">
                {/* CEK KEDUA STATUSNYA DI SINI */}
                {(invitationStatus === 'DRAFT' || paymentStatus === 'UNPAID') ? (
                    <div className="bg-brand-light border border-brand/10 rounded-3xl p-5 flex flex-col sm:flex-row justify-between sm:items-center gap-4 shadow-sm">
                        <div>
                            <h3 className="font-bold text-brand text-sm flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                                {/* Ganti juga di sini */}
                                Status: {paymentStatus === 'UNPAID' ? 'Menunggu Pembayaran' : 'Draft'}
                            </h3>
                            <p className="text-xs text-brand/60 mt-1">Selesaikan pembayaran untuk mengaktifkan link.</p>
                        </div>

                        <div className="flex gap-2">
                            <button onClick={() => setIsPublishModalOpen(true)}>
                                Publish Undangan
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="bg-[#F0F5F2] border border-[#D1E0D7] rounded-3xl p-5 flex flex-col sm:flex-row justify-between sm:items-center gap-4 shadow-sm">
                        <div className="overflow-hidden">
                            <div className="flex items-center gap-2 mb-1.5">
                                <span className="w-2 h-2 bg-[#3A4B40] rounded-full animate-pulse"></span>
                                <h3 className="font-bold text-[#3A4B40] text-sm">Undangan Aktif</h3>
                            </div>
                            <p className="text-xs text-[#3A4B40]/70 truncate">
                                {process.env.NEXT_PUBLIC_APP_URL || 'https://temuhatiinvite.com'}/{invitationSlug}
                            </p>
                        </div>
                        <div className="flex gap-2 w-full sm:w-auto">
                            <button onClick={copyLink} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-[#D1E0D7] text-[#3A4B40] px-4 py-2.5 rounded-full text-xs font-bold hover:bg-[#F8FAF9] transition-colors">
                                <Copy className="w-3.5 h-3.5" /> Salin
                            </button>
                            <a href={`/${invitationSlug}`} target="_blank" className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-[#3A4B40] text-white px-4 py-2.5 rounded-full text-xs font-bold hover:bg-[#2C3931] transition-colors shadow-md shadow-[#3A4B40]/20">
                                <ExternalLink className="w-3.5 h-3.5" /> Buka
                            </a>
                        </div>
                    </div>
                )}
            </div>
            {/* ===================== ISI FORM ===================== */}
            <div className="flex flex-col gap-6">

                {/* PILIH TEMA */}
                <div className="bg-[#F0F5F2] border border-[#D1E0D7] shadow-sm rounded-3xl p-6">
                    <div className="flex justify-between items-center mb-3">
                        <h3 className="font-bold text-brand text-sm">Pilih Desain Tema</h3>
                        {/* Kasih badge kecil kalau udah dibayar */}
                        {formData.payment_status === 'PAID' && (
                            <span className="text-[9px] bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Terkunci</span>
                        )}
                    </div>
                    <select
                        disabled={formData.payment_status === 'PAID'} // 👉 KUNCI DISINI
                        className={`w-full border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand transition-all duration-300 font-medium ${formData.payment_status === 'PAID'
                            ? 'bg-gray-100 cursor-not-allowed opacity-70' // Style kalau kekunci
                            : 'bg-white cursor-pointer hover:border-[#B5CDBF]'
                            }`}
                        value={formData.template_id}
                        onChange={(e) => setFormData((prev: any) => ({ ...prev, template_id: e.target.value }))}
                    >
                        {Object.entries(TEMPLATE_CONFIG)
                            .filter(([id]) => activeTemplates.includes(id) || formData.template_id === id) // 👉 FILTER DI SINI (tetap tampilkan kalau user udah terlanjur milih tema itu sebelumnya)
                            .map(([id, config]) => (
                                <option key={id} value={id}>{config.name}</option>
                            ))}
                    </select>

                    {/* Pesan info tambahan */}
                    {formData.payment_status === 'PAID' && (
                        <p className="text-xs text-red-500/80 mt-2 font-medium">
                            Tema tidak dapat diubah setelah pembayaran berhasil. Hubungi admin untuk perubahan tema.
                        </p>
                    )}
                </div>

                {/* KARTU BARU: PENGATURAN WARNA */}
                {TEMPLATE_CONFIG[formData.template_id || 'modern-02']?.colorPresets && (
                    <div className="bg-[#F0F5F2] border border-[#D1E0D7] shadow-sm rounded-3xl p-6">
                        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#D1E0D7]">
                            <div className="bg-white border border-[#D1E0D7] p-2.5 rounded-2xl">
                                <Palette className="w-4 h-4 text-brand" />
                            </div>
                            <h3 className="font-bold text-brand text-base">Warna Tema</h3>
                        </div>

                        <div className="space-y-6">
                            {/* 1. Tombol Preset Warna */}
                            <div>
                                <label className="block text-[11px] font-bold text-brand/60 mb-3 uppercase tracking-wider">Pilih Kombinasi Warna</label>
                                <div className="flex flex-wrap gap-4">
                                    {TEMPLATE_CONFIG[formData.template_id || 'modern-02']?.colorPresets?.map((preset: any, idx: number) => {
                                        // Cek apakah warna ini lagi dipilih
                                        const activeColors = formData.theme_colors || TEMPLATE_CONFIG[formData.template_id || 'modern-02']?.defaultColors || {};
                                        const isSelected = activeColors?.primary === preset.colors.primary && !isCustomColor;

                                        return (
                                            <button
                                                key={idx}
                                                type="button"
                                                onClick={() => {
                                                    setFormData({ ...formData, theme_colors: preset.colors });
                                                    setIsCustomColor(false);
                                                }}
                                                className={`group relative flex flex-col items-center gap-2 ${isSelected ? 'opacity-100' : 'opacity-50 hover:opacity-100'} transition-all duration-300`}
                                            >
                                                {/* Buat lingkaran yang nampilin 2 warna (Primary & Secondary) */}
                                                <div className={`w-12 h-12 rounded-full overflow-hidden flex shadow-sm transition-transform duration-300 ${isSelected ? 'ring-2 ring-brand ring-offset-2 scale-110' : ''}`}>
                                                    <div className="w-1/2 h-full" style={{ backgroundColor: preset.colors.primary }}></div>
                                                    <div className="w-1/2 h-full" style={{ backgroundColor: preset.colors.secondary }}></div>
                                                </div>
                                                <span className="text-[10px] font-bold text-brand">{preset.name}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* 2. Tombol Custom Manual (Opsional) */}
                            <div>
                                <button
                                    type="button"
                                    onClick={() => setIsCustomColor(!isCustomColor)}
                                    className="text-[10px] font-bold text-brand/60 hover:text-brand underline transition-colors"
                                >
                                    {isCustomColor ? 'Tutup Pengaturan Manual' : '+ Atur Warna Manual (Advanced)'}
                                </button>

                                {/* Form Input Manual (Muncul kalau ditombol di atas diklik) */}
                                {isCustomColor && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-5 mt-4 bg-white rounded-2xl border border-[#D1E0D7] animate-in fade-in slide-in-from-top-2 duration-300">
                                        {['primary', 'secondary', 'accent', 'text', 'textDark'].map((key) => {
                                            const activeColors = formData.theme_colors || TEMPLATE_CONFIG[formData.template_id || 'modern-02'].defaultColors;
                                            const currentColor = (activeColors as any)[key] || '#000000';

                                            return (
                                                <div key={key} className="flex flex-col gap-2">
                                                    <label className="text-[10px] font-bold text-brand/60 uppercase tracking-wider">{key}</label>

                                                    {/* Pembungkus Input Warna & Teks */}
                                                    <div className="flex items-center gap-3 bg-[#FBFBF9] border border-[#D1E0D7] p-1.5 rounded-xl focus-within:border-[#8BA896] focus-within:ring-[3px] focus-within:ring-[#8BA896]/20 transition-all">

                                                        {/* Kotak Warna (Color Picker) */}
                                                        <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0 shadow-sm border border-black/10">
                                                            <input
                                                                type="color"
                                                                value={currentColor}
                                                                onChange={(e) => setFormData({
                                                                    ...formData,
                                                                    theme_colors: { ...activeColors, [key]: e.target.value }
                                                                })}
                                                                className="absolute -top-2 -left-2 w-16 h-16 cursor-pointer border-0 p-0"
                                                            />
                                                        </div>

                                                        {/* Input Teks HEX */}
                                                        <input
                                                            type="text"
                                                            value={currentColor.toUpperCase()}
                                                            onChange={(e) => {
                                                                const val = e.target.value;
                                                                // Biarkan user ngetik, update state jika format valid atau sedang diketik
                                                                setFormData({
                                                                    ...formData,
                                                                    theme_colors: { ...activeColors, [key]: val }
                                                                });
                                                            }}
                                                            onBlur={(e) => {
                                                                // Validasi saat user selesai ngetik (klik di luar kotak)
                                                                const val = e.target.value;
                                                                const isValidHex = /^#[0-9A-F]{6}$/i.test(val);
                                                                if (!isValidHex) {
                                                                    // Kembalikan ke warna default jika input ngawur
                                                                    setFormData({
                                                                        ...formData,
                                                                        theme_colors: { ...activeColors, [key]: TEMPLATE_CONFIG[formData.template_id || 'modern-02'].defaultColors?.[key as keyof typeof TEMPLATE_CONFIG['modern-02']['defaultColors']] || '#000000' }
                                                                    });
                                                                }
                                                            }}
                                                            maxLength={7}
                                                            className="w-full bg-transparent text-sm font-bold text-brand outline-none uppercase placeholder:text-brand/30"
                                                            placeholder="#000000"
                                                        />
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* KARTU 1: DATA MEMPELAI */}
                <div className="bg-[#F0F5F2] border border-[#D1E0D7] shadow-sm rounded-3xl p-6">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#D1E0D7]">
                        <div className="bg-white border border-[#D1E0D7] p-2.5 rounded-2xl">
                            <Heart className="w-4 h-4 text-brand" />
                        </div>
                        <h3 className="font-bold text-brand text-base">Data Mempelai</h3>
                    </div>

                    <div className="space-y-6">
                        {/* Panggilan Utama */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[11px] font-bold text-brand/60 mb-2 uppercase tracking-wider">Panggilan Wanita</label>
                                <input type="text" value={formData.brideName} onChange={(e) => setFormData({ ...formData, brideName: e.target.value })} className="w-full bg-white border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-medium hover:border-[#B5CDBF]" />
                            </div>
                            <div>
                                <label className="block text-[11px] font-bold text-brand/60 mb-2 uppercase tracking-wider">Panggilan Pria</label>
                                <input type="text" value={formData.groomName} onChange={(e) => setFormData({ ...formData, groomName: e.target.value })} className="w-full bg-white border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-medium hover:border-[#B5CDBF]" />
                            </div>
                        </div>

                        {/* Detail Wanita */}
                        <div className="space-y-4 p-5 bg-white border border-[#D1E0D7] rounded-3xl shadow-sm">
                            <h4 className="font-bold text-sm text-brand mb-1">Detail Wanita</h4>

                            {/* Area Upload Foto Wanita */}
                            <div className="flex items-center gap-4 mb-2">
                                {formData.bridePhoto ? (
                                    <div className="relative w-20 aspect-[4/5] bg-white border border-[#D1E0D7] rounded-2xl overflow-hidden group shadow-sm shrink-0">
                                        <img src={formData.bridePhoto} alt="Bride" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />

                                        {/* Tombol Hapus */}
                                        <button
                                            type="button"
                                            onClick={() => setFormData((prev: any) => ({ ...prev, bridePhoto: '' }))}
                                            className="absolute top-1.5 right-1.5 bg-red-50 text-red-600 hover:bg-red-100 p-1 rounded-lg shadow-sm transition-colors z-20 border border-red-100 opacity-100 md:opacity-0 md:group-hover:opacity-100"
                                        >
                                            <X className="w-3 h-3" />
                                        </button>

                                        {/* Tombol Ganti */}
                                        <label className="absolute bottom-1.5 left-1.5 right-1.5 cursor-pointer text-brand text-[9px] bg-white/90 backdrop-blur-md py-1 rounded-lg text-center font-bold hover:bg-white transition-colors border border-white/50 shadow-sm z-10 opacity-100 md:opacity-0 md:group-hover:opacity-100">
                                            Ganti
                                            <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageSelect(e, 'bridePhoto')} />
                                        </label>
                                    </div>
                                ) : (
                                    <label className="relative flex flex-col items-center justify-center w-20 aspect-[4/5] bg-white border-2 border-dashed border-[#D1E0D7] hover:border-[#8BA896] hover:bg-[#FBFBF9] rounded-2xl cursor-pointer transition-all duration-300 group shadow-sm shrink-0">
                                        <span className="text-xl font-bold text-brand/40 mb-1 group-hover:text-brand transition-colors">+</span>
                                        <span className="text-[9px] font-bold text-brand/60 uppercase tracking-wider group-hover:text-brand transition-colors">Foto</span>
                                        <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageSelect(e, 'bridePhoto')} />
                                    </label>
                                )}
                                <div className="flex-1 text-[10px] text-brand/60 font-medium leading-relaxed">
                                    Upload foto mempelai wanita.<br />Rasio disarankan <strong className="text-brand">4:5 (Potret)</strong>.
                                </div>
                            </div>

                            <input className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-medium hover:border-[#B5CDBF]" placeholder="Nama Lengkap" value={formData.bride_details.fullName} onChange={(e) => updateNested('bride_details', 'fullName', e.target.value)} />

                            <div className="grid grid-cols-2 gap-3">
                                <input className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-medium hover:border-[#B5CDBF]" placeholder="Anak Ke-" value={formData.bride_details.order} onChange={(e) => updateNested('bride_details', 'order', e.target.value)} />
                                <input className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-medium hover:border-[#B5CDBF]" placeholder="Username IG" value={formData.bride_details.ig} onChange={(e) => updateNested('bride_details', 'ig', e.target.value)} />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <input className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-medium hover:border-[#B5CDBF]" placeholder="Nama Bapak " value={formData.bride_details?.fatherName || ''} onChange={(e) => updateNested('bride_details', 'fatherName', e.target.value)} />
                                <input className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-medium hover:border-[#B5CDBF]" placeholder="Nama Ibu" value={formData.bride_details?.motherName || ''} onChange={(e) => updateNested('bride_details', 'motherName', e.target.value)} />
                            </div>
                        </div>

                        {/* Detail Pria */}
                        <div className="space-y-4 p-5 bg-white border border-[#D1E0D7] rounded-3xl shadow-sm">
                            <h4 className="font-bold text-sm text-brand mb-1">Detail Pria</h4>

                            {/* Area Upload Foto Pria */}
                            <div className="flex items-center gap-4 mb-2">
                                {formData.groomPhoto ? (
                                    <div className="relative w-20 aspect-[4/5] bg-white border border-[#D1E0D7] rounded-2xl overflow-hidden group shadow-sm shrink-0">
                                        <img src={formData.groomPhoto} alt="Groom" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />

                                        {/* Tombol Hapus */}
                                        <button
                                            type="button"
                                            onClick={() => setFormData((prev: any) => ({ ...prev, groomPhoto: '' }))}
                                            className="absolute top-1.5 right-1.5 bg-red-50 text-red-600 hover:bg-red-100 p-1 rounded-lg shadow-sm transition-colors z-20 border border-red-100 opacity-100 md:opacity-0 md:group-hover:opacity-100"
                                        >
                                            <X className="w-3 h-3" />
                                        </button>

                                        {/* Tombol Ganti */}
                                        <label className="absolute bottom-1.5 left-1.5 right-1.5 cursor-pointer text-brand text-[9px] bg-white/90 backdrop-blur-md py-1 rounded-lg text-center font-bold hover:bg-white transition-colors border border-white/50 shadow-sm z-10 opacity-100 md:opacity-0 md:group-hover:opacity-100">
                                            Ganti
                                            <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageSelect(e, 'groomPhoto')} />
                                        </label>
                                    </div>
                                ) : (
                                    <label className="relative flex flex-col items-center justify-center w-20 aspect-[4/5] bg-white border-2 border-dashed border-[#D1E0D7] hover:border-[#8BA896] hover:bg-[#FBFBF9] rounded-2xl cursor-pointer transition-all duration-300 group shadow-sm shrink-0">
                                        <span className="text-xl font-bold text-brand/40 mb-1 group-hover:text-brand transition-colors">+</span>
                                        <span className="text-[9px] font-bold text-brand/60 uppercase tracking-wider group-hover:text-brand transition-colors">Foto</span>
                                        <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageSelect(e, 'groomPhoto')} />
                                    </label>
                                )}
                                <div className="flex-1 text-[10px] text-brand/60 font-medium leading-relaxed">
                                    Upload foto mempelai pria.<br />Rasio disarankan <strong className="text-brand">4:5 (Potret)</strong>.
                                </div>
                            </div>

                            <input className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-medium hover:border-[#B5CDBF]" placeholder="Nama Lengkap" value={formData.groom_details.fullName} onChange={(e) => updateNested('groom_details', 'fullName', e.target.value)} />

                            <div className="grid grid-cols-2 gap-3">
                                <input className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-medium hover:border-[#B5CDBF]" placeholder="Anak Ke-" value={formData.groom_details.order} onChange={(e) => updateNested('groom_details', 'order', e.target.value)} />
                                <input className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-medium hover:border-[#B5CDBF]" placeholder="Username IG" value={formData.groom_details.ig} onChange={(e) => updateNested('groom_details', 'ig', e.target.value)} />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <input className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-medium hover:border-[#B5CDBF]" placeholder="Nama Bapak " value={formData.groom_details?.fatherName || ''} onChange={(e) => updateNested('groom_details', 'fatherName', e.target.value)} />
                                <input className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-medium hover:border-[#B5CDBF]" placeholder="Nama Ibu " value={formData.groom_details?.motherName || ''} onChange={(e) => updateNested('groom_details', 'motherName', e.target.value)} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* KARTU 2: MEDIA UTAMA */}
                <div className="bg-[#F0F5F2] border border-[#D1E0D7] shadow-sm rounded-3xl p-6">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#D1E0D7]">
                        <div className="bg-white border border-[#D1E0D7] p-2.5 rounded-2xl">
                            <ImageIcon className="w-4 h-4 text-brand" />
                        </div>
                        <h3 className="font-bold text-brand text-base">Media Utama</h3>
                    </div>

                    <div className="space-y-6">

                        {/* Tampil hanya jika template butuh Cover */}
                        {activeConfig.hasCover && (
                            <div>
                                <label className="block text-[11px] font-bold text-brand/60 mb-2 uppercase tracking-wider">Foto Cover Utama</label>
                                {!formData.coverPhoto ? (
                                    <label className="flex flex-col items-center justify-center w-full h-24 bg-white border-2 border-dashed border-[#D1E0D7] hover:border-[#8BA896] hover:bg-[#FBFBF9] rounded-2xl cursor-pointer transition-all duration-300 group">
                                        <span className="text-xs font-bold text-brand/60 group-hover:text-brand transition-colors">+ Pilih Foto Cover</span>
                                        <span className="text-[10px] text-brand/40 mt-1">Format: JPG, PNG</span>
                                        <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageSelect(e, 'coverPhoto')} />
                                    </label>
                                ) : (
                                    <div className="flex items-center justify-between bg-white border border-[#D1E0D7] p-3 rounded-2xl shadow-sm">
                                        <div className="flex items-center gap-3">
                                            <img src={formData.coverPhoto} alt="Cover" className="h-12 w-12 rounded-xl object-cover border border-[#D1E0D7]" />
                                            <span className="text-xs font-bold text-brand">Foto Cover Terpilih</span>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => setFormData((prev: any) => ({ ...prev, coverPhoto: '' }))}
                                            className="text-[11px] font-bold text-[#D96565] bg-[#FFF0F0] hover:bg-[#FFE0E0] px-4 py-2 rounded-xl transition-all duration-300 border border-[#FFE0E0]"
                                        >
                                            Hapus
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}


                        {/* Tampil hanya jika template butuh Hero Slideshow */}
                        {activeConfig.hasHeroSlideshow && (
                            <div className="mt-6 border-t border-[#D1E0D7] pt-6">
                                <label className="block text-[11px] font-bold text-brand/60 mb-4 uppercase tracking-wider">
                                    Foto Slideshow Hero
                                </label>

                                {/* Grid Preview & Tambah Foto */}
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">

                                    {(formData.heroPhotos || []).map((photo: string, index: number) => (
                                        // aspect-[9/16] diganti jadi aspect-[3/4]
                                        <div key={index} className="relative bg-white border border-[#D1E0D7] rounded-2xl overflow-hidden group shadow-sm aspect-[3/4]">
                                            <img src={photo} alt={`Slideshow ${index + 1}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />

                                            {/* Tombol Hapus (Hover) ditaruh di pojok kanan atas */}
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    const newPhotos = [...(formData.heroPhotos || [])];
                                                    newPhotos.splice(index, 1);
                                                    setFormData((prev: any) => ({ ...prev, heroPhotos: newPhotos }));
                                                }}
                                                className="absolute top-2 right-2 bg-red-50 text-red-600 hover:bg-red-100 p-1.5 rounded-xl shadow-sm transition-colors z-20 border border-red-100 opacity-100 md:opacity-0 md:group-hover:opacity-100"
                                            >
                                                <X className="w-3.5 h-3.5" />
                                            </button>

                                            {/* Tombol Ganti ditaruh di bawah */}
                                            <label className="absolute bottom-2 left-2 right-2 cursor-pointer text-brand text-[11px] bg-white/90 backdrop-blur-md py-1.5 rounded-xl text-center font-bold hover:bg-white transition-colors border border-white/50 shadow-sm z-10 opacity-100 md:opacity-0 md:group-hover:opacity-100">
                                                Ganti
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    className="hidden"
                                                    onChange={(e) => handleImageSelect(e, 'heroPhotos', index)}
                                                />
                                            </label>
                                        </div>
                                    ))}

                                    {/* Tombol Tambah Foto Baru */}
                                    {(formData.heroPhotos || []).length < 2 && (
                                        // aspect-[9/16] diganti jadi aspect-[3/4]
                                        <label className="flex flex-col items-center justify-center w-full aspect-[3/4] bg-white border-2 border-dashed border-[#D1E0D7] hover:border-[#8BA896] hover:bg-[#FBFBF9] rounded-2xl cursor-pointer transition-all duration-300 group shadow-sm">
                                            <span className="text-xs font-bold text-brand/60 group-hover:text-brand transition-colors">+ Tambah Foto</span>
                                            {/* Teks panduan diganti jadi 3:4 */}
                                            <span className="text-[10px] text-brand/40 mt-1 text-center px-2">Maksimal 2 Foto (3:4)</span>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                onChange={(e) => handleImageSelect(e, 'heroPhotos', (formData.heroPhotos || []).length)}
                                            />
                                        </label>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Tampil hanya jika template butuh Background Foto */}
                        {activeConfig.hasBg && (
                            <div>
                                <label className="block text-[11px] font-bold text-brand/60 mb-2 uppercase tracking-wider">Foto Background Utama</label>
                                {!formData.bgPhoto ? (
                                    <label className="flex flex-col items-center justify-center w-full h-24 bg-white border-2 border-dashed border-[#D1E0D7] hover:border-[#8BA896] hover:bg-[#FBFBF9] rounded-2xl cursor-pointer transition-all duration-300 group">
                                        <span className="text-xs font-bold text-brand/60 group-hover:text-brand transition-colors">+ Pilih Background</span>
                                        <span className="text-[10px] text-brand/40 mt-1">Format: JPG, PNG</span>
                                        <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageSelect(e, 'bgPhoto')} />
                                    </label>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => setFormData((prev: any) => ({ ...prev, bgPhoto: '' }))}
                                        className="text-[11px] font-bold text-[#D96565] bg-[#FFF0F0] hover:bg-[#FFE0E0] px-4 py-2 rounded-xl transition-all duration-300 border border-[#FFE0E0]"
                                    >
                                        Hapus
                                    </button>
                                )}
                            </div>
                        )}

                        {/* Musik Latar */}
                        <div>
                            <label className="block text-[11px] font-bold text-brand/60 mb-2 uppercase tracking-wider">Musik Latar (Backsound)</label>
                            <select
                                className="w-full bg-white border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand transition-all duration-300 cursor-pointer font-medium hover:border-[#B5CDBF] mb-3"
                                onChange={(e) => setFormData((prev: any) => ({ ...prev, musicUrl: e.target.value }))}
                                value={PRESET_MUSIC.find(p => p.value === formData.musicUrl) ? formData.musicUrl : 'custom'}
                            >
                                {PRESET_MUSIC.map((music, i) => <option key={i} value={music.value}>{music.label}</option>)}
                            </select>

                            {(!PRESET_MUSIC.find(p => p.value === formData.musicUrl) || formData.musicUrl === 'custom') && formData.musicUrl !== '' && (
                                <label className="flex flex-col items-center justify-center w-full h-20 bg-white border-2 border-dashed border-[#D1E0D7] hover:border-[#8BA896] hover:bg-[#FBFBF9] rounded-2xl cursor-pointer transition-all duration-300 group">
                                    <span className="text-xs font-bold text-brand/60 group-hover:text-brand transition-colors">+ Upload MP3 / Audio</span>
                                    <span className="text-[10px] text-brand/40 mt-1">Maksimal 10MB</span>
                                    <input type="file" accept="audio/mp3,audio/mpeg" className="hidden" onChange={handleUploadMusic} />
                                </label>
                            )}

                            {formData.musicUrl && formData.musicUrl !== 'custom' && (
                                <div className="mt-2 bg-white p-2 rounded-2xl border border-[#D1E0D7] shadow-sm">
                                    <audio controls src={formData.musicUrl} className="w-full h-10 outline-none" />
                                </div>
                            )}
                        </div>

                        {/* Kutipan Pernikahan */}
                        <div className="space-y-4">
                            <div>
                                <label className="block text-[11px] font-bold text-brand/60 mb-2 uppercase tracking-wider">Kutipan / Ayat Suci</label>
                                <textarea
                                    className="w-full bg-white border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/30 transition-all duration-300 resize-none font-medium hover:border-[#B5CDBF] leading-relaxed"
                                    rows={4}
                                    value={formData.quote}
                                    onChange={(e) => setFormData({ ...formData, quote: e.target.value })}
                                    placeholder="Contoh: Dan di antara tanda-tanda kekuasaan-Nya..."
                                />
                            </div>
                            <div>
                                <label className="block text-[11px] font-bold text-brand/60 mb-2 uppercase tracking-wider">Sumber Kutipan</label>
                                <input
                                    type="text"
                                    className="w-full bg-white border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/30 transition-all duration-300 font-medium hover:border-[#B5CDBF]"
                                    value={formData.quote_source || ''}
                                    onChange={(e) => setFormData((prev: any) => ({ ...prev, quote_source: e.target.value }))}
                                    placeholder="Contoh: (QS. Ar-Rum: 21) atau John Lennon"
                                />
                            </div>
                        </div>

                    </div>
                </div>

                {/* KARTU 3: RANGKAIAN ACARA */}
                <div className="bg-[#F0F5F2] border border-[#D1E0D7] shadow-sm rounded-3xl p-6">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#D1E0D7]">
                        <div className="bg-white border border-[#D1E0D7] p-2.5 rounded-2xl">
                            <CalendarDays className="w-4 h-4 text-brand" />
                        </div>
                        <h3 className="font-bold text-brand text-base">Rangkaian Acara</h3>
                    </div>
                    <div className="space-y-6">

                        {/* AKAD */}
                        <div className="space-y-4 p-5 bg-white border border-[#D1E0D7] rounded-3xl shadow-sm">
                            <h4 className="font-bold text-sm text-brand mb-1">Akad Nikah</h4>

                            {/* --- UPLOAD FOTO AKAD / FOTO TUNGGAL --- */}
                            <div className="mb-4">
                                {formData.akadPhoto ? (
                                    <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[#D1E0D7] group">
                                        <img src={formData.akadPhoto} alt={hasSeparatePhotos ? "Foto Akad" : "Foto Acara"} className="w-full h-full object-cover" />
                                        <button type="button" onClick={() => setFormData((prev: any) => ({ ...prev, akadPhoto: '' }))} className="absolute top-2 right-2 bg-red-50 text-red-600 p-1.5 rounded-xl shadow-sm z-20 hover:bg-red-100 transition-colors opacity-100 md:opacity-0 md:group-hover:opacity-100">
                                            <X className="w-3.5 h-3.5" />
                                        </button>
                                        <label className="absolute bottom-2 left-2 right-2 cursor-pointer text-brand text-[11px] bg-white/90 backdrop-blur-md py-1.5 rounded-xl text-center font-bold shadow-sm z-10 hover:bg-white transition-colors opacity-100 md:opacity-0 md:group-hover:opacity-100">
                                            Ganti Foto
                                            <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageSelect(e, 'akadPhoto')} />
                                        </label>
                                    </div>
                                ) : (
                                    <label className="flex flex-col items-center justify-center w-full aspect-[4/3] bg-[#FBFBF9] border-2 border-dashed border-[#D1E0D7] hover:border-[#8BA896] hover:bg-[#F0F5F2] rounded-2xl cursor-pointer transition-all duration-300 group">
                                        <span className="text-xs font-bold text-brand/60 group-hover:text-brand transition-colors">+ Tambah {hasSeparatePhotos ? 'Foto Akad' : 'Foto Acara'}</span>
                                        <span className="text-[10px] text-brand/40 mt-1">Rasio 4:3 disarankan</span>
                                        <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageSelect(e, 'akadPhoto')} />
                                    </label>
                                )}
                            </div>

                            {/* Input Text Akad */}
                            <div className="grid grid-cols-2 gap-3">
                                <input type="text" className="col-span-2 w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-medium hover:border-[#B5CDBF]" placeholder="Hari (Contoh: Jumat)" value={formData.events?.akad?.day || ''} onChange={(e) => updateEvent('akad', 'day', e.target.value)} />
                                <input type="date" className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-3 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-medium hover:border-[#B5CDBF]" value={formData.events?.akad?.date || ''} onChange={(e) => updateEvent('akad', 'date', e.target.value)} />
                                <input type="time" className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-3 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-medium hover:border-[#B5CDBF]" value={formData.events?.akad?.time || ''} onChange={(e) => updateEvent('akad', 'time', e.target.value)} />
                            </div>

                            {/* 👇 UBAH INPUT LOKASI JADI TEXTAREA */}
                            <textarea rows={3} className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-medium hover:border-[#B5CDBF] resize-none" placeholder="Lokasi (Contoh: Masjid Raya)" value={formData.events?.akad?.location || ''} onChange={(e) => updateEvent('akad', 'location', e.target.value)} />

                            <input className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-medium hover:border-[#B5CDBF]" placeholder="Link Google Maps" value={formData.events?.akad?.mapUrl || ''} onChange={(e) => updateEvent('akad', 'mapUrl', e.target.value)} />
                        </div>

                        {/* RESEPSI */}
                        <div className="space-y-4 p-5 bg-white border border-[#D1E0D7] rounded-3xl shadow-sm">
                            <h4 className="font-bold text-sm text-brand mb-1">Resepsi</h4>

                            {/* --- UPLOAD FOTO RESEPSI (CONDITIONAL RENDERING) --- */}
                            {hasSeparatePhotos && (
                                <div className="mb-4">
                                    {formData.resepsiPhoto ? (
                                        <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[#D1E0D7] group">
                                            <img src={formData.resepsiPhoto} alt="Foto Resepsi" className="w-full h-full object-cover" />
                                            <button type="button" onClick={() => setFormData((prev: any) => ({ ...prev, resepsiPhoto: '' }))} className="absolute top-2 right-2 bg-red-50 text-red-600 p-1.5 rounded-xl shadow-sm z-20 hover:bg-red-100 transition-colors opacity-100 md:opacity-0 md:group-hover:opacity-100">
                                                <X className="w-3.5 h-3.5" />
                                            </button>
                                            <label className="absolute bottom-2 left-2 right-2 cursor-pointer text-brand text-[11px] bg-white/90 backdrop-blur-md py-1.5 rounded-xl text-center font-bold shadow-sm z-10 hover:bg-white transition-colors opacity-100 md:opacity-0 md:group-hover:opacity-100">
                                                Ganti Foto
                                                <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageSelect(e, 'resepsiPhoto')} />
                                            </label>
                                        </div>
                                    ) : (
                                        <label className="flex flex-col items-center justify-center w-full aspect-[4/3] bg-[#FBFBF9] border-2 border-dashed border-[#D1E0D7] hover:border-[#8BA896] hover:bg-[#F0F5F2] rounded-2xl cursor-pointer transition-all duration-300 group">
                                            <span className="text-xs font-bold text-brand/60 group-hover:text-brand transition-colors">+ Tambah Foto Resepsi</span>
                                            <span className="text-[10px] text-brand/40 mt-1">Rasio 4:3 disarankan</span>
                                            <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageSelect(e, 'resepsiPhoto')} />
                                        </label>
                                    )}
                                </div>
                            )}

                            {/* Input Text Resepsi */}
                            <div className="grid grid-cols-2 gap-3">
                                <input type="text" className="col-span-2 w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-medium hover:border-[#B5CDBF]" placeholder="Hari (Contoh: Sabtu)" value={formData.events?.resepsi?.day || ''} onChange={(e) => updateEvent('resepsi', 'day', e.target.value)} />
                                <input type="date" className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-3 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-medium hover:border-[#B5CDBF]" value={formData.events?.resepsi?.date || ''} onChange={(e) => updateEvent('resepsi', 'date', e.target.value)} />
                                <input type="time" className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-3 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-medium hover:border-[#B5CDBF]" value={formData.events?.resepsi?.time || ''} onChange={(e) => updateEvent('resepsi', 'time', e.target.value)} />
                            </div>

                            {/* 👇 UBAH INPUT LOKASI JADI TEXTAREA */}
                            <textarea rows={3} className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-medium hover:border-[#B5CDBF] resize-none" placeholder="Lokasi (Contoh: Gedung Serbaguna)" value={formData.events?.resepsi?.location || ''} onChange={(e) => updateEvent('resepsi', 'location', e.target.value)} />

                            <input className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-medium hover:border-[#B5CDBF]" placeholder="Link Google Maps" value={formData.events?.resepsi?.mapUrl || ''} onChange={(e) => updateEvent('resepsi', 'mapUrl', e.target.value)} />
                        </div>

                    </div>
                </div>

                {/* KARTU 4: GALERI FOTO & VIDEO */}
                <div className="bg-[#F0F5F2] border border-[#D1E0D7] shadow-sm rounded-3xl p-6">

                    {/* HEADER CARD & TOGGLE */}
                    <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#D1E0D7]">
                        <div className="flex items-center gap-3">
                            <div className="bg-white border border-[#D1E0D7] p-2.5 rounded-2xl">
                                <ImageIcon className="w-4 h-4 text-brand" />
                            </div>
                            <h3 className="font-bold text-brand text-base">Galeri Foto & Video</h3>
                        </div>
                        <label className="flex items-center gap-2 text-[11px] font-bold text-brand cursor-pointer uppercase tracking-wider">
                            <input
                                type="checkbox"
                                className="accent-brand w-4 h-4 rounded cursor-pointer"
                                checked={formData.sections.gallery.enabled}
                                onChange={(e) => setFormData((prev: any) => ({ ...prev, sections: { ...prev.sections, gallery: { ...prev.sections.gallery, enabled: e.target.checked } } }))}
                            />
                            Aktifkan
                        </label>
                    </div>

                    {/* ISI FORM */}
                    <div className={`transition-all duration-300 ${!formData.sections.gallery.enabled ? 'opacity-40 pointer-events-none grayscale-[30%]' : ''}`}>

                        {/* --- FORM VIDEO URL (OPSIONAL) --- */}
                        <div className="space-y-3 p-5 bg-white border border-[#D1E0D7] rounded-3xl shadow-sm mb-6">
                            <h4 className="font-bold text-sm text-brand">Video Galeri (Opsional)</h4>
                            <p className="text-[11px] text-brand/60 leading-relaxed">
                                Masukkan link YouTube jika ada video prewedding. Kosongkan jika hanya ingin menampilkan foto.
                            </p>
                            <input
                                type="text"
                                className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-medium hover:border-[#B5CDBF]"
                                placeholder="Contoh: https://www.youtube.com/watch?v=..."
                                // Asumsikan lu nyimpen videoUrl di dalam sections.gallery
                                value={formData.sections?.gallery?.videoUrl || ''}
                                onChange={(e) => setFormData((prev: any) => ({
                                    ...prev,
                                    sections: {
                                        ...prev.sections,
                                        gallery: {
                                            ...prev.sections.gallery,
                                            videoUrl: e.target.value
                                        }
                                    }
                                }))}
                            />
                        </div>

                        {/* --- GRID GALERI FOTO --- */}
                        <div className="grid grid-cols-2 gap-3">
                            {(formData.sections.gallery.photos || []).map((photo: string, i: number) => (
                                <div key={i} className="relative bg-white border border-[#D1E0D7] rounded-2xl overflow-hidden group shadow-sm h-32">
                                    <img src={photo} alt={`Gallery ${i}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />

                                    {/* Tombol Hapus (Hover) */}
                                    <button
                                        type="button"
                                        onClick={() => removeGalleryPhoto(i)}
                                        className="absolute top-2 right-2 bg-red-50 text-red-600 hover:bg-red-100 p-1.5 rounded-xl shadow-sm transition-colors z-10 border border-red-100 opacity-100 md:opacity-0 md:group-hover:opacity-100"
                                    >
                                        <X className="w-3.5 h-3.5" />
                                    </button>

                                    {/* Tombol Ganti */}
                                    <label className="absolute bottom-2 left-2 right-2 cursor-pointer text-brand text-[11px] bg-white/90 backdrop-blur-md py-1.5 rounded-xl text-center font-bold hover:bg-white transition-colors border border-white/50 shadow-sm z-10 opacity-100 md:opacity-0 md:group-hover:opacity-100">
                                        Ganti
                                        <input type="file" accept="image/*" className="hidden" onChange={(e) => handleGallerySelect(e, i)} />
                                    </label>
                                </div>
                            ))}

                            {/* Tombol Tambah Foto */}
                            {(formData.sections.gallery.photos || []).length < 10 && (
                                <label className="flex flex-col items-center justify-center w-full h-32 bg-white border-2 border-dashed border-[#D1E0D7] hover:border-[#8BA896] hover:bg-[#FBFBF9] rounded-2xl cursor-pointer transition-all duration-300 group shadow-sm">
                                    <span className="text-xs font-bold text-brand/60 group-hover:text-brand transition-colors">+ Tambah Foto</span>
                                    <input type="file" accept="image/*" className="hidden" onChange={(e) => handleGallerySelect(e, (formData.sections.gallery.photos || []).length)} />
                                </label>
                            )}
                        </div>
                    </div>
                </div>

                {/* KARTU 5: LOVE STORY */}
                <div className="bg-[#F0F5F2] border border-[#D1E0D7] shadow-sm rounded-3xl p-6">

                    {/* HEADER CARD & TOGGLE */}
                    <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#D1E0D7]">
                        <div className="flex items-center gap-3">
                            <div className="bg-white border border-[#D1E0D7] p-2.5 rounded-2xl">
                                <Heart className="w-4 h-4 text-brand" />
                            </div>
                            <h3 className="font-bold text-brand text-base">Love Story</h3>
                        </div>
                        <label className="flex items-center gap-2 text-[11px] font-bold text-brand cursor-pointer uppercase tracking-wider">
                            <input
                                type="checkbox"
                                className="accent-brand w-4 h-4 rounded cursor-pointer"
                                checked={formData.love_story.enabled}
                                onChange={(e) => setFormData({ ...formData, love_story: { ...formData.love_story, enabled: e.target.checked } })}
                            />
                            Aktifkan
                        </label>
                    </div>

                    {/* ISI FORM (Transparan jika dinonaktifkan) */}
                    <div className={`transition-all duration-300 ${!formData.love_story.enabled ? 'opacity-40 pointer-events-none grayscale-[30%]' : ''}`}>

                        {/* --- UPLOAD FOTO LOVE STORY (Berdasarkan Config) --- */}
                        {TEMPLATE_CONFIG[formData.template_id]?.hasLoveStoryPhoto && (
                            <div className="space-y-4 mb-6 p-5 bg-white border border-[#D1E0D7] rounded-3xl shadow-sm">
                                <h4 className="font-bold text-sm text-brand mb-1">Foto Utama Love Story</h4>
                                <div className="mb-4">
                                    {formData.loveStoryPhoto ? (
                                        <div className="relative w-full max-w-[200px] aspect-[3/4] rounded-2xl overflow-hidden border border-[#D1E0D7] group">
                                            <img src={formData.loveStoryPhoto} alt="Foto Love Story" className="w-full h-full object-cover" />
                                            <button type="button" onClick={() => setFormData((prev: any) => ({ ...prev, loveStoryPhoto: '' }))} className="absolute top-2 right-2 bg-red-50 text-red-600 p-1.5 rounded-xl shadow-sm z-20 hover:bg-red-100 transition-colors opacity-100 md:opacity-0 md:group-hover:opacity-100">
                                                <X className="w-3.5 h-3.5" />
                                            </button>
                                            <label className="absolute bottom-2 left-2 right-2 cursor-pointer text-brand text-[11px] bg-white/90 backdrop-blur-md py-1.5 rounded-xl text-center font-bold shadow-sm z-10 hover:bg-white transition-colors opacity-100 md:opacity-0 md:group-hover:opacity-100">
                                                Ganti Foto
                                                <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageSelect(e, 'loveStoryPhoto')} />
                                            </label>
                                        </div>
                                    ) : (
                                        <label className="flex flex-col items-center justify-center w-full max-w-[200px] aspect-[3/4] bg-[#FBFBF9] border-2 border-dashed border-[#D1E0D7] hover:border-[#8BA896] hover:bg-[#F0F5F2] rounded-2xl cursor-pointer transition-all duration-300 group">
                                            <span className="text-xs font-bold text-brand/60 group-hover:text-brand transition-colors">+ Tambah Foto</span>
                                            <span className="text-[10px] text-brand/40 mt-1">Rasio 3:4 disarankan</span>
                                            <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageSelect(e, 'loveStoryPhoto')} />
                                        </label>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* --- LIST CERITA --- */}
                        <div className="space-y-6 mb-6">
                            {formData.love_story.stories.map((story: any, i: number) => {
                                // Bikin array berisi default teks untuk placeholder dinamis
                                const defaultYears = ["Awal Cerita", "Lamaran", "Pernikahan"];
                                const defaultTexts = [
                                    "Berawal dari pertemuan sederhana, kami saling mengenal dan mulai berbagi banyak cerita...",
                                    "Dengan niat yang tulus dan restu keluarga, kami memutuskan untuk melangkah ke tahap yang lebih serius...",
                                    "Kini kami sampai pada hari yang kami nantikan, hari di mana dua hati dipersatukan..."
                                ];

                                return (
                                    <div key={i} className="space-y-4 p-5 bg-white border border-[#D1E0D7] rounded-3xl shadow-sm relative group">
                                        <div className="flex items-center justify-between mb-1">
                                            <h4 className="font-bold text-sm text-brand">Bagian Cerita {i + 1}</h4>
                                            {formData.love_story.stories.length > 1 && (
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        const newStories = formData.love_story.stories.filter((_: any, idx: number) => idx !== i);
                                                        setFormData((prev: any) => ({ ...prev, love_story: { ...prev.love_story, stories: newStories } }));
                                                    }}
                                                    className="text-[10px] font-bold text-red-600 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-xl transition-colors border border-red-100"
                                                >
                                                    Hapus
                                                </button>
                                            )}
                                        </div>

                                        <input
                                            className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-medium hover:border-[#B5CDBF]"
                                            placeholder={`Contoh: ${defaultYears[i] || '2024 - Momen Spesial'}`}
                                            value={story.year}
                                            onChange={(e) => updateStory(i, 'year', e.target.value)}
                                        />

                                        <textarea
                                            className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 resize-none font-medium hover:border-[#B5CDBF] leading-relaxed"
                                            rows={3}
                                            placeholder={`Contoh: ${defaultTexts[i] || 'Ceritakan momen spesial kalian di sini...'}`}
                                            value={story.text}
                                            onChange={(e) => updateStory(i, 'text', e.target.value)}
                                        />
                                    </div>
                                );
                            })}
                        </div>

                        <button
                            type="button"
                            onClick={addStory}
                            className="w-full bg-white border-2 border-dashed border-[#D1E0D7] hover:border-[#8BA896] hover:bg-[#FBFBF9] text-brand/70 hover:text-brand text-xs font-bold py-3.5 rounded-2xl transition-all duration-300 shadow-sm"
                        >
                            + Tambah Cerita
                        </button>
                    </div>
                </div>
                {/* KARTU 6: HADIAH / REKENING */}
                <div className="bg-[#F0F5F2] border border-[#D1E0D7] shadow-sm rounded-3xl p-6">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#D1E0D7]">
                        <div className="bg-white border border-[#D1E0D7] p-2.5 rounded-2xl">
                            <CheckCircle className="w-4 h-4 text-brand" />
                        </div>
                        <h3 className="font-bold text-brand text-base">Hadiah (Amplop Digital)</h3>
                    </div>

                    <div className="space-y-6">
                        {/* REKENING 1 */}
                        <div className="space-y-4 p-5 bg-white border border-[#D1E0D7] rounded-3xl shadow-sm">
                            <h4 className="font-bold text-sm text-brand mb-1">Rekening 1</h4>
                            <div className="grid grid-cols-2 gap-3">
                                <input className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-bold hover:border-[#B5CDBF]" placeholder="Bank (Cth: BCA)" value={formData.gift?.banks?.[0]?.name || ''} onChange={(e) => updateNested('gift', 'banks', [{ ...(formData.gift?.banks?.[0] || {}), name: e.target.value }, formData.gift?.banks?.[1] || {}])} />
                                <input className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-bold hover:border-[#B5CDBF]" placeholder="No Rekening" value={formData.gift?.banks?.[0]?.account || ''} onChange={(e) => updateNested('gift', 'banks', [{ ...(formData.gift?.banks?.[0] || {}), account: e.target.value }, formData.gift?.banks?.[1] || {}])} />
                            </div>
                            <input className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-bold hover:border-[#B5CDBF]" placeholder="Atas Nama" value={formData.gift?.banks?.[0]?.holder || ''} onChange={(e) => updateNested('gift', 'banks', [{ ...(formData.gift?.banks?.[0] || {}), holder: e.target.value }, formData.gift?.banks?.[1] || {}])} />
                        </div>

                        {/* REKENING 2 */}
                        <div className="space-y-4 p-5 bg-white border border-[#D1E0D7] rounded-3xl shadow-sm">
                            <h4 className="font-bold text-sm text-brand mb-1">Rekening 2</h4>
                            <div className="grid grid-cols-2 gap-3">
                                <input className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-bold hover:border-[#B5CDBF]" placeholder="Bank (Cth: Mandiri)" value={formData.gift?.banks?.[1]?.name || ''} onChange={(e) => updateNested('gift', 'banks', [formData.gift?.banks?.[0] || {}, { ...(formData.gift?.banks?.[1] || {}), name: e.target.value }])} />
                                <input className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-bold hover:border-[#B5CDBF]" placeholder="No Rekening" value={formData.gift?.banks?.[1]?.account || ''} onChange={(e) => updateNested('gift', 'banks', [formData.gift?.banks?.[0] || {}, { ...(formData.gift?.banks?.[1] || {}), account: e.target.value }])} />
                            </div>
                            <input className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-bold hover:border-[#B5CDBF]" placeholder="Atas Nama" value={formData.gift?.banks?.[1]?.holder || ''} onChange={(e) => updateNested('gift', 'banks', [formData.gift?.banks?.[0] || {}, { ...(formData.gift?.banks?.[1] || {}), holder: e.target.value }])} />
                        </div>

                        {/* ALAMAT FISIK KADO (BARU) */}
                        <div className="space-y-4 p-5 bg-white border border-[#D1E0D7] rounded-3xl shadow-sm">
                            <h4 className="font-bold text-sm text-brand mb-1">Alamat Kirim Kado Fisik</h4>
                            <div className="grid grid-cols-2 gap-3">
                                <input
                                    className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-bold hover:border-[#B5CDBF]"
                                    placeholder="Nama Penerima"
                                    value={formData.gift?.physical?.recipientName || ''}
                                    onChange={(e) => setFormData((prev: any) => ({ ...prev, gift: { ...prev.gift, physical: { ...prev.gift?.physical, recipientName: e.target.value } } }))}
                                />
                                <input
                                    className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-bold hover:border-[#B5CDBF]"
                                    placeholder="No. HP"
                                    value={formData.gift?.physical?.phone || ''}
                                    onChange={(e) => setFormData((prev: any) => ({ ...prev, gift: { ...prev.gift, physical: { ...prev.gift?.physical, phone: e.target.value } } }))}
                                />
                            </div>
                            <textarea
                                className="w-full bg-[#FBFBF9] border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:bg-white focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-bold hover:border-[#B5CDBF] resize-none"
                                placeholder="Alamat Lengkap (Contoh: Jl. Sudirman No. 12...)"
                                rows={3}
                                value={formData.gift?.physical?.address || ''}
                                onChange={(e) => setFormData((prev: any) => ({ ...prev, gift: { ...prev.gift, physical: { ...prev.gift?.physical, address: e.target.value } } }))}
                            />
                        </div>

                    </div>
                </div>

                {/* KARTU 7: LIVE STREAMING */}
                <div className="bg-[#F0F5F2] border border-[#D1E0D7] shadow-sm rounded-3xl p-6">
                    <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#D1E0D7]">
                        <div className="flex items-center gap-3">
                            <div className="bg-white border border-[#D1E0D7] p-2.5 rounded-2xl">
                                <CheckCircle className="w-4 h-4 text-brand" />
                            </div>
                            <h3 className="font-bold text-brand text-base">Live Streaming</h3>
                        </div>
                        <label className="flex items-center gap-2 text-[11px] font-bold text-brand cursor-pointer uppercase tracking-wider">
                            <input type="checkbox" className="accent-brand w-4 h-4 rounded cursor-pointer" checked={formData.live_stream?.enabled || false} onChange={(e) => setFormData({ ...formData, live_stream: { ...formData.live_stream, enabled: e.target.checked } })} />
                            Aktifkan
                        </label>
                    </div>

                    <div className={`transition-all duration-300 ${!formData.live_stream?.enabled ? 'opacity-40 pointer-events-none grayscale-[30%]' : ''}`}>
                        <input
                            className="w-full bg-white border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 font-medium hover:border-[#B5CDBF]"
                            placeholder="Paste Link Streaming (YouTube / IG / Zoom)"
                            value={formData.live_stream?.url || ''}
                            onChange={(e) => setFormData({ ...formData, live_stream: { ...formData.live_stream, url: e.target.value } })}
                        />
                    </div>
                </div>

                {/* KARTU 8: PENUTUP */}
                <div className="bg-[#F0F5F2] border border-[#D1E0D7] shadow-sm rounded-3xl p-6">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#D1E0D7]">
                        <div className="bg-white border border-[#D1E0D7] p-2.5 rounded-2xl">
                            <CheckCircle className="w-4 h-4 text-brand" />
                        </div>
                        <h3 className="font-bold text-brand text-base">Bagian Penutup</h3>
                    </div>

                    <div className="space-y-6">
                        {/* Catatan: Sesuaikan kata 'config' dengan nama variabel config template lu (misal: activeConfig, templateConfig, dll) */}
                        {/* 👇 BUNGKUS BAGIAN UPLOAD FOTO PAKAI CONFIG 👇 */}
                        {TEMPLATE_CONFIG[formData.template_id || 'modern-02']?.hasClosingPhoto && (
                            <div>
                                <label className="block text-[11px] font-bold text-brand/60 mb-3 uppercase tracking-wider">Foto Penutup (Bulat)</label>
                                <div className="flex items-center gap-5">
                                    {formData.closingPhoto ? (
                                        <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-white shadow-md shrink-0 group">
                                            <img src={formData.closingPhoto} alt="Closing" className="w-full h-full object-cover" />
                                            <button type="button" onClick={() => setFormData({ ...formData, closingPhoto: '' })} className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                                                <X className="w-6 h-6" />
                                            </button>
                                        </div>
                                    ) : (
                                        <label className="w-20 h-20 rounded-full bg-white border-2 border-[#D1E0D7] border-dashed hover:border-[#8BA896] hover:bg-[#FBFBF9] flex items-center justify-center shrink-0 cursor-pointer transition-all duration-300 shadow-sm group">
                                            <ImageIcon className="w-6 h-6 text-brand/40 group-hover:text-brand transition-colors" />
                                            <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageSelect(e, 'closingPhoto')} />
                                        </label>
                                    )}

                                    {!formData.closingPhoto && (
                                        <div className="flex-1">
                                            <label className="cursor-pointer bg-white border border-[#D1E0D7] px-4 py-2.5 rounded-xl text-xs font-bold text-brand hover:bg-[#FBFBF9] hover:border-[#8BA896] transition-all duration-300 inline-block shadow-sm">
                                                + Pilih Foto
                                                <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageSelect(e, 'closingPhoto')} />
                                            </label>
                                            <p className="text-[10px] text-brand/50 mt-2 font-medium">Format 1:1 (Persegi/Bulat) agar hasil rapi.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Input Teks */}
                        <div>
                            <label className="block text-[11px] font-bold text-brand/60 mb-2 uppercase tracking-wider">Pesan Penutup</label>
                            <textarea
                                className="w-full bg-white border border-[#D1E0D7] rounded-2xl px-4 py-3 text-sm focus:border-[#8BA896] focus:ring-[3px] focus:ring-[#8BA896]/20 outline-none text-brand placeholder:text-brand/40 transition-all duration-300 resize-none font-medium hover:border-[#B5CDBF] leading-relaxed"
                                rows={4}
                                value={formData.closing_text || ''}
                                onChange={(e) => setFormData({ ...formData, closing_text: e.target.value })}
                                placeholder="Contoh: Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir..."
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}