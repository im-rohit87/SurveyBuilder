import React, { useState } from 'react';
import {
  Layers,
  Palette,
  FileText,
  RotateCcw,
  Smartphone,
  Pencil,
  Check,
} from 'lucide-react';
import { useCampaign } from '../context/CampaignContext';
import { ConfirmModal } from './FormControls';

export function Header({ mobileView, setMobileView }) {
  const {
    campaign,
    activeTab,
    setActiveTab,
    previewStatus,
    updateCampaignName,
    resetCampaign,
  } = useCampaign();

  const [isResetOpen, setIsResetOpen] = useState(false);
  const [editingName, setEditingName] = useState(false);

  const previewBadgeText = () => {
    if (previewStatus.mode === 'closed') return 'Closed';
    if (previewStatus.mode === 'delay') return 'Delay';
    if (previewStatus.mode === 'thankYou') return 'Thank You';
    if (previewStatus.mode === 'completed') return 'Done';
    return `Q${previewStatus.questionIndex + 1} / ${previewStatus.totalQuestions}`;
  };

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 lg:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center gap-2.5 shrink-0">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
                <Layers className="h-5 w-5" />
              </div>
              <div className="hidden sm:block">
                <span className="text-sm font-bold tracking-tight text-slate-900">
                  Survey Builder
                </span>
                <p className="text-[11px] leading-none text-slate-500">Campaign Editor</p>
              </div>
            </div>

            <div className="hidden h-6 w-px bg-slate-200 sm:block" />

            <div className="flex items-center gap-1.5 min-w-0">
              {editingName ? (
                <div className="flex items-center gap-1">
                  <input
                    type="text"
                    value={campaign.name}
                    onChange={(e) => updateCampaignName(e.target.value)}
                    onBlur={() => {
                      if (!campaign.name.trim()) updateCampaignName('Untitled Campaign');
                      setEditingName(false);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        if (!campaign.name.trim()) updateCampaignName('Untitled Campaign');
                        setEditingName(false);
                      }
                    }}
                    autoFocus
                    aria-label="Campaign name"
                    className="w-40 sm:w-52 rounded-lg border border-indigo-400 bg-white px-2.5 py-1 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                  <button
                    type="button"
                    onClick={() => setEditingName(false)}
                    aria-label="Save campaign name"
                    className="rounded-lg bg-indigo-50 p-1.5 text-indigo-600 hover:bg-indigo-100"
                  >
                    <Check className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setEditingName(true)}
                  title="Rename campaign"
                  className="group flex items-center gap-1.5 rounded-lg border border-transparent px-2 py-1 text-left hover:border-slate-200 hover:bg-slate-50"
                >
                  <span className="max-w-[140px] sm:max-w-[220px] truncate text-sm font-medium text-slate-800">
                    {campaign.name || 'Untitled Campaign'}
                  </span>
                  <Pencil className="h-3 w-3 shrink-0 text-slate-400 opacity-70 group-hover:opacity-100" />
                </button>
              )}
            </div>
          </div>

          <nav aria-label="Editor sections" className="flex items-center rounded-xl border border-slate-200 bg-slate-100/80 p-1">
            <button
              type="button"
              onClick={() => {
                setActiveTab('content');
                if (mobileView === 'preview') setMobileView('editor');
              }}
              className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                activeTab === 'content'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              Content
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('styling');
                if (mobileView === 'preview') setMobileView('editor');
              }}
              className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                activeTab === 'styling'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Palette className="h-3.5 w-3.5" />
              Styling
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            <div className="hidden md:flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/70 px-3 py-1 text-xs font-medium text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>Live Preview</span>
              <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-emerald-700 border border-emerald-100">
                {previewBadgeText()}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setMobileView((prev) => (prev === 'preview' ? 'editor' : 'preview'))}
              className={`flex lg:hidden items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                mobileView === 'preview'
                  ? 'border-indigo-200 bg-indigo-50 text-indigo-700'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              {mobileView === 'preview' ? 'Editor' : 'Preview'}
            </button>

            <button
              type="button"
              onClick={() => setIsResetOpen(true)}
              className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Reset Campaign</span>
              <span className="sm:hidden">Reset</span>
            </button>
          </div>
        </div>
      </header>

      <ConfirmModal
        isOpen={isResetOpen}
        title="Reset Campaign?"
        message="This will clear your saved changes and restore the default survey template. Are you sure?"
        confirmLabel="Reset Campaign"
        cancelLabel="Cancel"
        variant="danger"
        onConfirm={() => {
          resetCampaign();
          setIsResetOpen(false);
        }}
        onCancel={() => setIsResetOpen(false)}
      />
    </>
  );
}
