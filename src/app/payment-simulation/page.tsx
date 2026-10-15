'use client'

import { useSearchParams, useRouter } from 'next/navigation'
import { useState, Suspense } from 'react'

function SimulationContent() {
    const searchParams = useSearchParams()
    const router = useRouter()

    // Nangkep data dari URL redirect API Checkout
    const orderId = searchParams.get('order_id') || 'ORDER-UNKNOWN'
    const packageType = searchParams.get('package') || 'basic'
    const slug = searchParams.get('slug') || ''

    const [isLoading, setIsLoading] = useState(false)

    const handleSimulatePayment = async () => {
        setIsLoading(true)
        try {
            // Tembak Webhook seolah-olah ini server Midtrans
            const response = await fetch('/api/webhook', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    order_id: orderId,
                    transaction_status: 'settlement',
                    // Bawa slug & package biar webhook lu gampang ngolah datanya
                    slug: slug,
                    package_type: packageType
                })
            })

            if (response.ok) {
                alert('Simulasi Pembayaran Berhasil! Add-on sudah aktif.')
                router.push('/dashboard') // Balikin ke dashboard
            } else {
                alert('Gagal mengeksekusi Webhook.')
            }
        } catch (error) {
            alert('Terjadi kesalahan jaringan.')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#FBFBF9] p-6 text-[#3A4B40]">
            <div className="bg-white border border-[#D1E0D7] p-8 rounded-[2rem] shadow-xl max-w-sm w-full text-center">
                <div className="w-16 h-16 bg-[#E8EFEA] rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">💸</span>
                </div>
                <h1 className="text-xl font-bold mb-2">Simulasi Midtrans</h1>
                <div className="bg-[#F0F5F2] rounded-xl p-4 mb-6 text-sm text-left">
                    <p><strong>Order ID:</strong> {orderId}</p>
                    <p><strong>Paket:</strong> {packageType.toUpperCase()}</p>
                    <p><strong>Slug:</strong> {slug}</p>
                </div>

                <button
                    onClick={handleSimulatePayment}
                    disabled={isLoading}
                    className="w-full bg-[#3A4B40] text-white py-3.5 rounded-2xl font-bold hover:bg-[#2C3931] transition-all disabled:opacity-50"
                >
                    {isLoading ? 'Memproses Webhook...' : 'Simulasikan Lunas'}
                </button>
            </div>
        </div>
    )
}

// Harus dibungkus Suspense karena pakai useSearchParams di Next.js App Router
export default function PaymentSimulation() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SimulationContent />
        </Suspense>
    )
}