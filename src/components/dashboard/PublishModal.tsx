'use client'

import { useState, useEffect } from 'react'
import { X, Check } from 'lucide-react'
import { createClient } from '@/utils/supabase/client'

interface PublishModalProps {
    isOpen: boolean;
    onClose: () => void;
    invitationSlug: string;
    currentPackage?: 'none' | 'basic' | 'premium' | 'vip';
    templateId: string;
}

export default function PublishModal({
    isOpen,
    onClose,
    invitationSlug,
    currentPackage = 'none',
    templateId
}: PublishModalProps) {
    const [isLoading, setIsLoading] = useState(false)
    const [prices, setPrices] = useState({ basic: 0, premium: 0, vip: 0 })
    const supabase = createClient()

    useEffect(() => {
        if (isOpen && templateId) {
            const fetchPrices = async () => {
                const { data } = await supabase
                    .from('templates')
                    .select('price_basic, price_premium, price_vip')
                    .eq('id', templateId)
                    .single()

                if (data) {
                    setPrices({
                        basic: data.price_basic,
                        premium: data.price_premium,
                        vip: data.price_vip
                    })
                }
            }
            fetchPrices()
        }
    }, [isOpen, templateId, supabase])

    if (!isOpen) return null

    const getPrice = (targetPackage: 'basic' | 'premium' | 'vip') => {
        const currentPrices = { none: 0, basic: prices.basic, premium: prices.premium, vip: prices.vip }
        return prices[targetPackage] - currentPrices[currentPackage]
    }

    const handleCheckout = async (packageType: 'basic' | 'premium' | 'vip') => {
        setIsLoading(true)
        try {
            const response = await fetch('/api/checkout', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    slug: invitationSlug,
                    packageType: packageType
                    // 👉 price tidak lagi dikirim, dihitung di backend
                })
            })

            const data = await response.json()

            if (data.redirect_url) {
                window.location.href = data.redirect_url
            } else {
                alert('Gagal mendapatkan token pembayaran.')
                setIsLoading(false)
            }
        } catch (error) {
            alert('Terjadi kesalahan saat memproses checkout.')
            setIsLoading(false)
        }
    }

    const hasBasic = ['basic', 'premium', 'vip'].includes(currentPackage)
    const hasPremium = ['premium', 'vip'].includes(currentPackage)
    const hasVip = currentPackage === 'vip'

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-[#FBFBF9] w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl relative">

                <div className="flex justify-between items-center p-6 border-b border-[#D1E0D7] bg-white">
                    <div>
                        <h2 className="text-xl font-bold text-[#3A4B40]">Pilih Paket Undangan</h2>
                        <p className="text-sm text-gray-500 mt-1">Aktifkan undanganmu dan pilih fitur tambahan yang kamu butuhkan.</p>

                    </div>
                    <div className="mx-6 mt-4 p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-start gap-3">
                        <span className="text-amber-500 text-lg">⚠️</span>
                        <div className="text-xs text-amber-800">
                            <span className="font-bold block mb-0.5">Perhatian Penting Sebelum Membayar:</span>
                            Pastikan desain tema yang kamu pilih sudah sesuai. Setelah pembayaran berhasil, <strong className="underline">pilihan tema akan dikunci</strong> dan tidak dapat diganti kembali.
                        </div>
                    </div>
                    <button onClick={onClose} disabled={isLoading} className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="p-6 md:p-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                        {/* PAKET BASIC */}
                        <div className={`bg-white border ${hasBasic ? 'border-gray-200 opacity-60' : 'border-[#D1E0D7] hover:border-[#8BA896]'} rounded-2xl p-6 flex flex-col relative overflow-hidden transition-all`}>
                            <h3 className="font-bold text-xl text-[#3A4B40] mb-2">Basic</h3>
                            <p className="text-sm text-gray-500 mb-6 min-h-[40px]">Website undangan digital eksklusif dengan fitur standar.</p>

                            <div className="mb-6 flex-1 space-y-3">
                                <div className="flex items-start gap-2 text-sm text-[#3A4B40]"><Check className="w-4 h-4 text-[#8BA896] shrink-0 mt-0.5" /><span>Tema Premium Pilihan</span></div>
                                <div className="flex items-start gap-2 text-sm text-[#3A4B40]"><Check className="w-4 h-4 text-[#8BA896] shrink-0 mt-0.5" /><span>RSVP & Buku Tamu Digital</span></div>
                                <div className="flex items-start gap-2 text-sm text-[#3A4B40]"><Check className="w-4 h-4 text-[#8BA896] shrink-0 mt-0.5" /><span>Galeri Foto & Video</span></div>
                                <div className="flex items-start gap-2 text-sm text-gray-400"><X className="w-4 h-4 shrink-0 mt-0.5" /><span className="line-through">QR Code Check-in</span></div>
                            </div>

                            <div className="border-t border-[#D1E0D7] pt-4 mb-4">
                                <p className="text-sm text-gray-500">Harga Spesial</p>
                                <p className="font-bold text-2xl text-[#3A4B40]">Rp {prices.basic.toLocaleString('id-ID')}</p>
                            </div>

                            <button onClick={() => handleCheckout('basic')} disabled={isLoading || hasBasic || prices.basic === 0} className={`w-full py-3 rounded-xl font-bold transition-colors ${hasBasic ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-[#E8EFEA] text-[#3A4B40] hover:bg-[#D1E0D7]'}`}>
                                {currentPackage === 'basic' ? 'Paket Saat Ini' : hasBasic ? 'Sudah Dimiliki' : 'Pilih Paket Basic'}
                            </button>
                        </div>

                        {/* PAKET PREMIUM */}
                        <div className={`bg-[#F0F5F2] border-2 ${hasPremium ? 'border-gray-300 opacity-60' : 'border-[#8BA896] shadow-lg transform md:-translate-y-4'} rounded-2xl p-6 flex flex-col relative overflow-hidden transition-all`}>
                            {!hasPremium && <div className="absolute top-0 right-0 bg-[#8BA896] text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">Terpopuler</div>}
                            <h3 className="font-bold text-xl text-[#3A4B40] mb-2 mt-2">Premium</h3>
                            <p className="text-sm text-[#3A4B40]/70 mb-6 min-h-[40px]">Solusi lengkap untuk manajemen tamu di hari H.</p>

                            <div className="mb-6 flex-1 space-y-3">
                                <div className="flex items-start gap-2 text-sm text-[#3A4B40] font-medium"><Check className="w-4 h-4 text-[#3A4B40] shrink-0 mt-0.5" /><span>Semua Fitur Basic</span></div>
                                <div className="flex items-start gap-2 text-sm text-[#3A4B40]"><Check className="w-4 h-4 text-[#3A4B40] shrink-0 mt-0.5" /><span>QR Code Check-in Tamu</span></div>
                                <div className="flex items-start gap-2 text-sm text-[#3A4B40]"><Check className="w-4 h-4 text-[#3A4B40] shrink-0 mt-0.5" /><span>Dashboard Statistik Kehadiran</span></div>
                                <div className="flex items-start gap-2 text-sm text-gray-400"><X className="w-4 h-4 shrink-0 mt-0.5" /><span className="line-through">Foto Selfie Tamu</span></div>
                            </div>

                            <div className="border-t border-[#D1E0D7] pt-4 mb-4">
                                <p className="text-sm text-[#3A4B40]/70">{hasBasic && !hasPremium ? 'Harga Upgrade' : 'Harga Spesial'}</p>
                                <p className="font-bold text-2xl text-[#3A4B40]">Rp {getPrice('premium').toLocaleString('id-ID')}</p>
                            </div>

                            <button onClick={() => handleCheckout('premium')} disabled={isLoading || hasPremium || prices.premium === 0} className={`w-full py-3 rounded-xl font-bold transition-colors shadow-md ${hasPremium ? 'bg-gray-200 text-gray-500 cursor-not-allowed shadow-none' : 'bg-[#3A4B40] text-white hover:bg-[#2C3931]'}`}>
                                {currentPackage === 'premium' ? 'Paket Saat Ini' : hasPremium ? 'Sudah Dimiliki' : hasBasic ? 'Upgrade Premium' : 'Pilih Paket Premium'}
                            </button>
                        </div>

                        {/* PAKET VIP */}
                        <div className={`bg-white border ${hasVip ? 'border-gray-200 opacity-60' : 'border-[#D1E0D7] hover:border-[#8BA896]'} rounded-2xl p-6 flex flex-col relative overflow-hidden transition-all`}>
                            <h3 className="font-bold text-xl text-[#3A4B40] mb-2">VIP</h3>
                            <p className="text-sm text-gray-500 mb-6 min-h-[40px]">Pengalaman tamu maksimal dengan fitur interaktif.</p>

                            <div className="mb-6 flex-1 space-y-3">
                                <div className="flex items-start gap-2 text-sm text-[#3A4B40]"><Check className="w-4 h-4 text-[#8BA896] shrink-0 mt-0.5" /><span>Semua Fitur Premium</span></div>
                                <div className="flex items-start gap-2 text-sm text-[#3A4B40] font-medium"><Check className="w-4 h-4 text-[#8BA896] shrink-0 mt-0.5" /><span>Fitur Foto Selfie Tamu</span></div>
                                <div className="flex items-start gap-2 text-sm text-[#3A4B40]"><Check className="w-4 h-4 text-[#8BA896] shrink-0 mt-0.5" /><span>Galeri Selfie Real-time</span></div>
                                <div className="flex items-start gap-2 text-sm text-[#3A4B40]"><Check className="w-4 h-4 text-[#8BA896] shrink-0 mt-0.5" /><span>Prioritas Support</span></div>
                            </div>

                            <div className="border-t border-[#D1E0D7] pt-4 mb-4">
                                <p className="text-sm text-gray-500">{hasBasic || hasPremium ? 'Harga Upgrade' : 'Harga Spesial'}</p>
                                <p className="font-bold text-2xl text-[#3A4B40]">Rp {getPrice('vip').toLocaleString('id-ID')}</p>
                            </div>

                            <button onClick={() => handleCheckout('vip')} disabled={isLoading || hasVip || prices.vip === 0} className={`w-full py-3 rounded-xl font-bold transition-colors ${hasVip ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-[#E8EFEA] text-[#3A4B40] hover:bg-[#D1E0D7]'}`}>
                                {hasVip ? 'Paket Saat Ini' : (hasBasic || hasPremium) ? 'Upgrade VIP' : 'Pilih Paket VIP'}
                            </button>
                        </div>

                    </div>
                </div>

                {isLoading && (
                    <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center">
                        <div className="w-10 h-10 border-4 border-[#D1E0D7] border-t-[#3A4B40] rounded-full animate-spin mb-4"></div>
                        <p className="text-[#3A4B40] font-bold animate-pulse">Menyiapkan pembayaran...</p>
                    </div>
                )}
            </div>
        </div>
    )
}