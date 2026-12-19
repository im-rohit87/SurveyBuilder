import React, { useState } from 'react';
import { CampaignProvider, useCampaign } from './context/CampaignContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { ContentEditor } from './components/ContentEditor';
import { StylingEditor } from './components/StylingEditor';
import { MobilePreview } from './components/MobilePreview';
import { Footer } from './components/Footer';

function BuilderWorkspace() {
  const { activeTab } = useCampaign();
  const [mobileView, setMobileView] = useState('editor');

  const handleNavigateSection = (domId) => {
    setMobileView('editor');
    requestAnimationFrame(() => {
      const el = document.getElementById(domId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-slate-50">
      <Header mobileView={mobileView} setMobileView={setMobileView} />

      <div className="flex flex-1 flex-col overflow-hidden lg:flex-row">
        <div className={`${mobileView === 'preview' ? 'hidden lg:flex' : 'flex'} shrink-0`}>
          <Sidebar onNavigateSection={handleNavigateSection} />
        </div>

        <main
          className={`custom-scrollbar flex-1 overflow-y-auto p-4 sm:p-6 ${
            mobileView === 'preview' ? 'hidden lg:block' : 'block'
          }`}
        >
          <div className="mx-auto max-w-3xl pb-10">
            <div className="mb-4">
              <h1 className="text-lg font-bold tracking-tight text-slate-900">
                {activeTab === 'content' ? 'Content Configuration' : 'Appearance & Styling'}
              </h1>
              <p className="text-xs text-slate-500">
                {activeTab === 'content'
                  ? 'Set up survey pages, answer choices, conditional jumps, and the Thank You page.'
                  : 'Customize colors, fonts, option cards, buttons, and modal layout.'}
              </p>
            </div>

            {activeTab === 'content' ? <ContentEditor /> : <StylingEditor />}
          </div>
        </main>

        <aside
          className={`custom-scrollbar w-full shrink-0 overflow-y-auto border-t border-slate-200 bg-slate-100/70 p-4 lg:w-[375px] lg:border-l lg:border-t-0 xl:w-[400px] ${
            mobileView === 'preview' ? 'block flex-1' : 'hidden lg:block'
          }`}
        >
          <MobilePreview />
        </aside>
      </div>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <CampaignProvider>
      <BuilderWorkspace />
    </CampaignProvider>
  );
}
