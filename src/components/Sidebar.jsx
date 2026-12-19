import React from 'react';
import {
  LayoutGrid,
  HelpCircle,
  HeartHandshake,
  Paintbrush,
  Type,
  AlignLeft,
  ListChecks,
  CheckSquare,
  Square,
  MessageSquare,
  MousePointerClick,
  XCircle,
  Sparkles,
} from 'lucide-react';
import { useCampaign } from '../context/CampaignContext';

const STYLE_CATEGORIES = [
  { id: 'appearance', label: 'General Appearance', icon: Paintbrush },
  { id: 'questionTitle', label: 'Question Title', icon: Type },
  { id: 'subtitle', label: 'Subtitle', icon: AlignLeft },
  { id: 'optionList', label: 'Option List', icon: ListChecks },
  { id: 'selectedOption', label: 'Selected Option', icon: CheckSquare },
  { id: 'unselectedOption', label: 'Unselected Option', icon: Square },
  { id: 'additionalComments', label: 'Additional Comments', icon: MessageSquare },
  { id: 'ctaButton', label: 'CTA Button', icon: MousePointerClick },
  { id: 'crossButton', label: 'Cross Button', icon: XCircle },
  { id: 'thankYou', label: 'Thank You Page', icon: Sparkles },
];

export function Sidebar({ onNavigateSection }) {
  const {
    campaign,
    activeTab,
    activeContentSection,
    setActiveContentSection,
    activeStylingSection,
    setActiveStylingSection,
  } = useCampaign();

  const jumpToContent = (sectionId) => {
    setActiveContentSection(sectionId);
    onNavigateSection?.(`content-section-${sectionId}`);
  };

  const jumpToStyle = (sectionId) => {
    setActiveStylingSection(sectionId);
    onNavigateSection?.(`styling-section-${sectionId}`);
  };

  return (
    <aside className="w-full shrink-0 border-b border-slate-200 bg-white lg:w-[220px] lg:border-b-0 lg:border-r lg:overflow-y-auto custom-scrollbar">
      <div className="p-3">
        <p className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          {activeTab === 'content' ? 'Pages' : 'Styles'}
        </p>

        {activeTab === 'content' ? (
          <nav className="flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-x-visible lg:pb-0">
            <button
              type="button"
              onClick={() => jumpToContent('intro')}
              className={`flex shrink-0 items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                activeContentSection === 'intro'
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="h-4 w-4 shrink-0" />
              <span className="truncate">Introduction Page</span>
            </button>

            <div className="hidden lg:my-1.5 lg:block lg:border-t lg:border-slate-100" />

            {campaign.content.questions.map((q, idx) => (
              <button
                key={q.id}
                type="button"
                onClick={() => jumpToContent(q.id)}
                className={`flex shrink-0 items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                  activeContentSection === q.id
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <HelpCircle className="h-4 w-4 shrink-0" />
                  <span className="truncate">
                    Q{idx + 1}: {q.title?.trim() || `Question ${idx + 1}`}
                  </span>
                </span>
                <span className="hidden lg:inline-flex shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-slate-500">
                  {q.selectionType === 'checkbox' ? 'Multi' : 'Single'}
                </span>
              </button>
            ))}

            <div className="hidden lg:my-1.5 lg:block lg:border-t lg:border-slate-100" />

            <button
              type="button"
              onClick={() => jumpToContent('thankYou')}
              className={`flex shrink-0 items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                activeContentSection === 'thankYou'
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <span className="flex items-center gap-2 min-w-0">
                <HeartHandshake className="h-4 w-4 shrink-0" />
                <span className="truncate">Thank You Page</span>
              </span>
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${
                  campaign.content.thankYou.enabled ? 'bg-emerald-500' : 'bg-slate-300'
                }`}
              />
            </button>
          </nav>
        ) : (
          <nav className="flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-x-visible lg:pb-0">
            {STYLE_CATEGORIES.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpToStyle(item.id)}
                  className={`flex shrink-0 items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                    activeStylingSection === item.id
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </aside>
  );
}
