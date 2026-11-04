'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { useInvitationEditor } from '@/hooks/useInvitationEditor'
import TemplateRenderer from '@/components/templates/TemplateRenderer'
import ImageCropper from '@/components/dashboard/ImageCropper'
import { ChevronUp, Menu } from 'lucide-react'
import CommentsTab from '@/components/dashboard/CommentsTab'
import ShareTab from '@/components/dashboard/ShareTab'
import Sidebar from '@/components/dashboard/Sidebar'
import StatistikTab from '@/components/dashboard/StatistikTab'
import PublishModal from '@/components/dashboard/PublishModal'
import EditorTab from '@/components/dashboard/EditorTab'
import { createClient } from '@/utils/supabase/client'

export default function DashboardClient({ user, initialData, userRole }: { user: any, initialData?: any, userRole?: string }) {
    const editorLogic = useInvitationEditor({ user, initialData })
    const [isFormOpen, setIsFormOpen] = useState(false)
    const [isPublishModalOpen, setIsPublishModalOpen] = useState(false)
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)
    const searchParams = useSearchParams()
    const [activeMenu, setActiveMenuState] = useState(searchParams.get('tab') || 'editor')

    // 1. TAMBAH STATE UNTUK TEMPLATE AKTIF
    const [activeTemplates, setActiveTemplates] = useState<string[]>([])
    const supabase = createClient() // Inisialisasi Supabase Client

    // 2. FETCH TEMPLATE YANG AKTIF SAAT KOMPONEN DIMUAT
    useEffect(() => {
        const fetchActiveTemplates = async () => {
            const { data, error } = await supabase
                .from('templates')
                .select('id')
                .eq('is_active', true)

            if (data && !error) {
                setActiveTemplates(data.map(t => t.id))
            }
        }

        fetchActiveTemplates()
    }, [])

    const setActiveMenu = (menu: string) => {
        setActiveMenuState(menu)
        window.history.replaceState(null, '', `?tab=${menu}`)
    }

    let activePackage: 'none' | 'basic' | 'premium' | 'vip' = 'none'
    if (editorLogic.formData.payment_status === 'PAID' || editorLogic.paymentStatus === 'PAID') {
        if (editorLogic.formData.has_selfie_addon) activePackage = 'vip'
        else if (editorLogic.formData.has_qr_addon) activePackage = 'premium'
        else activePackage = 'basic'
    }

    return (
        <div className="flex h-[100dvh] bg-[#FBFBF9] overflow-hidden font-sans text-brand w-full relative">
            <Sidebar
                isSidebarOpen={isSidebarOpen}
                setIsSidebarOpen={setIsSidebarOpen}
                activeMenu={activeMenu}
                setActiveMenu={setActiveMenu}
                user={user}
                userRole={userRole}
            />

            <div className="flex-1 flex flex-col h-full overflow-hidden relative bg-[#FBFBF9]">
                {/* Header Mobile & Indikator Status Auto-Save */}
                <header className="h-16 bg-[#FBFBF9] flex items-center px-4 md:px-8 justify-between z-30 shrink-0 sticky top-0">
                    <div className="flex items-center gap-3">
                        <button className="md:hidden p-2 text-brand hover:bg-brand/10 rounded-xl transition-colors" onClick={() => setIsSidebarOpen(true)}>
                            <Menu className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="flex items-center">
                        <span className={`inline-flex items-center gap-1.5 text-[11px] md:text-xs px-3 py-1.5 rounded-full font-medium shadow-sm transition-all duration-300 ${editorLogic.saveStatus === 'Menyimpan...' ? 'bg-white text-amber-600' : 'bg-[#F0F5F2] border border-[#D1E0D7] text-[#3A4B40]'}`}>
                            <span className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${editorLogic.saveStatus === 'Menyimpan...' ? 'bg-amber-400 animate-pulse' : 'bg-[#6B8F7B]'}`} />
                            {editorLogic.saveStatus}
                        </span>
                    </div>
                </header>

                {/* Konten Dinamis (Tab Switching) */}
                <main className="flex-1 overflow-hidden relative">

                    {activeMenu === 'editor' && (
                        <div className="flex h-full relative w-full text-brand">
                            {isFormOpen && (
                                <div className="fixed inset-0 bg-brand/40 backdrop-blur-sm z-40 md:hidden transition-opacity" onClick={() => setIsFormOpen(false)} />
                            )}

                            {/* CONTAINER FORM (Editor Tab) */}
                            <div className={`fixed inset-x-0 bottom-0 z-50 w-full h-[85vh] bg-white shadow-2xl rounded-t-[2rem] transition-transform duration-300 ease-in-out transform flex flex-col md:relative md:inset-auto md:h-full md:w-[450px] md:translate-y-0 md:rounded-none md:border-r md:border-brand/10 md:shadow-none md:bg-white/50 ${isFormOpen ? 'translate-y-0' : 'translate-y-full'}`}>
                                <div className="md:hidden flex justify-end items-center px-5 py-3 sticky top-0 bg-white/90 backdrop-blur-md rounded-t-[2rem] z-10 shrink-0">
                                    <button onClick={() => setIsFormOpen(false)} className="text-brand/70 bg-brand/5 hover:bg-brand/10 px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors">Tutup</button>
                                </div>
                                <div className="p-6 h-full overflow-y-auto pb-24 md:pb-8 flex flex-col custom-scrollbar">
                                    {/* Manggil Komponen EditorTab dan Melempar Props */}
                                    <EditorTab
                                        {...editorLogic}
                                        user={user}
                                        setIsPublishModalOpen={setIsPublishModalOpen}
                                        activeTemplates={activeTemplates} // 3. LEMPAR PROPS KE EDITORTAB
                                    />
                                </div>
                            </div>

                            {/* PREVIEW UNDANGAN */}
                            <div className="flex-1 w-full flex flex-col md:bg-stone-200 md:items-center md:justify-center md:p-8">
                                <div className="w-full md:max-w-[400px] h-[calc(100dvh-100px)] md:h-[85vh] bg-stone-100 md:bg-white relative transform translate-x-0 z-0 overflow-hidden md:rounded-[2rem] border-0 md:border-[12px] md:border-stone-800 md:shadow-2xl shrink-0">
                                    <div className="w-full h-full overflow-x-hidden overflow-y-auto">
                                        <TemplateRenderer
                                            data={{
                                                invitation_id: initialData?.id,
                                                template_id: editorLogic.formData.template_id,
                                                bride_name: editorLogic.formData.brideName,
                                                groom_name: editorLogic.formData.groomName,
                                                name_order: initialData?.name_order || 'pria-wanita',
                                                isPreview: true,
                                                content_data: {
                                                    ...editorLogic.formData,
                                                    // Ambil bagian yang dibutuhkan untuk preview
                                                }
                                            }}
                                        />
                                    </div>
                                </div>
                            </div>

                            {!isFormOpen && (
                                <div className="fixed bottom-0 left-0 w-full h-[120px] bg-gradient-to-t from-black/90 via-black/40 to-transparent z-[60] flex items-end justify-center pb-6 md:hidden pointer-events-none">
                                    <button onClick={() => setIsFormOpen(true)} className="pointer-events-auto flex items-center gap-2 text-white px-6 py-3 text-sm font-semibold tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] hover:text-amber-300 transition-colors">
                                        <ChevronUp className="w-5 h-5 animate-bounce" />
                                        <span>Edit Undangan</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    )}

                    {activeMenu === 'komentar' && (
                        <CommentsTab
                            comments={editorLogic.comments}
                            isLoadingComments={editorLogic.isLoadingComments}
                            onReply={editorLogic.handleReplySubmit}
                        />
                    )}

                    {activeMenu === 'sebar' && (
                        <ShareTab
                            slug={editorLogic.invitationSlug}
                            hasQrAddon={editorLogic.formData.has_qr_addon}
                            hasSelfieAddon={editorLogic.formData.has_selfie_addon}
                            isPaid={editorLogic.formData.payment_status === 'PAID'}
                        />
                    )}

                    {activeMenu === 'statistik' && (
                        <StatistikTab
                            slug={editorLogic.invitationSlug}
                            comments={editorLogic.comments}
                            hasQrAddon={editorLogic.formData.has_qr_addon}
                        />
                    )}
                </main>
            </div>

            {editorLogic.cropConfig && (
                <ImageCropper
                    imageSrc={editorLogic.cropConfig.src}
                    aspect={editorLogic.cropConfig.aspect}
                    onCancel={() => editorLogic.setCropConfig(null)}
                    onSave={editorLogic.handleCropSave}
                />
            )}

            <PublishModal
                isOpen={isPublishModalOpen}
                onClose={() => setIsPublishModalOpen(false)}
                invitationSlug={editorLogic.invitationSlug}
                currentPackage={activePackage}
                templateId={editorLogic.formData.template_id}
            />
        </div>
    )
}