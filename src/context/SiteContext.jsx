'use client';

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import { apiRequest } from '@/lib/api';
import { FALLBACK_BOOTSTRAP } from '@/data/companyData';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ConsultationModal from '@/components/ConsultationModal';

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [bootstrap, setBootstrap] = useState(FALLBACK_BOOTSTRAP);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContext, setModalContext] = useState(null);
  const pathname = usePathname();
  const isCmsRoute = pathname?.startsWith('/cms');

  const refreshSite = useCallback(async () => {
    try {
      const data = await apiRequest('/api/public/bootstrap');
      if (data) setBootstrap(data);
    } catch (err) {
      console.error('Bootstrap load error:', err);
    }
  }, []);

  useEffect(() => {
    refreshSite();
  }, [refreshSite]);

  const openConsultation = useCallback((ctx = null) => {
    setModalContext(typeof ctx === 'string' ? { service: ctx } : ctx);
    setModalOpen(true);
  }, []);

  return (
    <SiteContext.Provider value={{ bootstrap, refreshSite, openConsultation }}>
      <div className="min-h-screen flex flex-col bg-white text-[#0F172A]">
        {!isCmsRoute && <Navbar onOpenConsultation={openConsultation} />}
        <main className="flex-1">{children}</main>
        {!isCmsRoute && (
          <Footer settings={bootstrap?.settings} onOpenConsultation={openConsultation} />
        )}
        <ConsultationModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          initialContext={modalContext}
        />
      </div>
    </SiteContext.Provider>
  );
}

export function useSite() {
  return useContext(SiteContext);
}
