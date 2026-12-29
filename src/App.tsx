import { useCallback, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeRibbon from './components/MarqueeRibbon';
import ExperienceSection from './components/ExperienceSection';
import FieldGallerySection from './components/FieldGallerySection';
import AchievementsSection from './components/AchievementsSection';
import TechFocusSection from './components/TechFocusSection';
import CertificateModal from './components/CertificateModal';
import ContactFooter from './components/ContactFooter';
import { ACHIEVEMENTS, type AchievementItem } from './data/portfolioData';
import { getAdjacentAchievement } from './utils/portfolioLogic';
import { generateStandalonePortfolioHtml } from './utils/portfolioHtml';

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [exportMessage, setExportMessage] = useState<string | null>(null);

  const selectedIndex = selectedId
    ? ACHIEVEMENTS.findIndex((item) => item.id === selectedId)
    : -1;
  const selectedItem: AchievementItem | null =
    selectedIndex >= 0 ? ACHIEVEMENTS[selectedIndex] : null;

  const handleOpenAchievement = useCallback((item: AchievementItem) => {
    setSelectedId(item.id);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedId(null);
  }, []);

  const handlePrev = useCallback(() => {
    if (!selectedId) return;
    const prev = getAdjacentAchievement(ACHIEVEMENTS, selectedId, 'prev');
    if (prev) setSelectedId(prev.id);
  }, [selectedId]);

  const handleNext = useCallback(() => {
    if (!selectedId) return;
    const next = getAdjacentAchievement(ACHIEVEMENTS, selectedId, 'next');
    if (next) setSelectedId(next.id);
  }, [selectedId]);

  const handleDownloadHtml = useCallback(() => {
    const html = generateStandalonePortfolioHtml();
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'portofolio-ahfin.html';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    setExportMessage('File portofolio-ahfin.html berhasil diunduh.');
    window.setTimeout(() => setExportMessage(null), 3200);
  }, []);

  return (
    <div className="min-h-screen bg-[#06080D] text-[#F1F5F9]">
      <Navbar />

      <main>
        <Hero onDownloadHtml={handleDownloadHtml} />
        <MarqueeRibbon />
        <ExperienceSection />
        <FieldGallerySection />
        <AchievementsSection onSelect={handleOpenAchievement} />
        <TechFocusSection onDownloadHtml={handleDownloadHtml} />
      </main>

      <ContactFooter />

      <CertificateModal
        item={selectedItem}
        onClose={handleCloseModal}
        onPrev={handlePrev}
        onNext={handleNext}
        currentIndex={selectedIndex}
        totalCount={ACHIEVEMENTS.length}
      />

      {exportMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 rounded-lg border border-[#3B82F6]/40 bg-[#0D121D] px-4 py-3 text-sm font-medium text-white shadow-xl"
        >
          {exportMessage}
        </div>
      )}
    </div>
  );
}
