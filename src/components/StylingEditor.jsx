import React, { useState, useEffect } from 'react';
import {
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
import { Accordion, Input, MarginControl } from './FormControls';
import {
  AppearancePanel,
  TypographyPanel,
  OptionStylePanel,
  ButtonPanel,
  CrossButtonPanel,
} from './StylePanels';

export function StylingEditor() {
  const {
    campaign,
    activeStylingSection,
    setActiveStylingSection,
    updateStyling,
    updateThankYouStyling,
  } = useCampaign();

  const [openSections, setOpenSections] = useState({
    appearance: true,
    questionTitle: false,
    subtitle: false,
    optionList: false,
    selectedOption: false,
    unselectedOption: false,
    additionalComments: false,
    ctaButton: false,
    crossButton: false,
    thankYou: false,
  });

  const [thankYouSubTab, setThankYouSubTab] = useState('title');

  useEffect(() => {
    if (activeStylingSection) {
      setOpenSections((prev) => ({ ...prev, [activeStylingSection]: true }));
    }
  }, [activeStylingSection]);

  const toggle = (id) => {
    setActiveStylingSection(id);
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const s = campaign.styling;

  return (
    <div className="flex flex-col gap-3">
      <Accordion
        id="styling-section-appearance"
        title="General Appearance"
        subtitle="Card background, corner radius, delay & backdrop"
        icon={Paintbrush}
        isOpen={openSections.appearance}
        onToggle={() => toggle('appearance')}
      >
        <AppearancePanel
          value={s.appearance}
          onChange={(updates) => updateStyling('appearance', updates)}
        />
      </Accordion>

      <Accordion
        id="styling-section-questionTitle"
        title="Question Title Styling"
        subtitle="Color, font, bold/italic/underline & margins"
        icon={Type}
        isOpen={openSections.questionTitle}
        onToggle={() => toggle('questionTitle')}
      >
        <TypographyPanel
          value={s.questionTitle}
          showDecorations
          showFontStyle={false}
          onChange={(updates) => updateStyling('questionTitle', updates)}
        />
      </Accordion>

      <Accordion
        id="styling-section-subtitle"
        title="Subtitle Styling"
        subtitle="Question description typography & margins"
        icon={AlignLeft}
        isOpen={openSections.subtitle}
        onToggle={() => toggle('subtitle')}
      >
        <TypographyPanel
          value={s.subtitle}
          showDecorations={false}
          showFontStyle
          onChange={(updates) => updateStyling('subtitle', updates)}
        />
      </Accordion>

      <Accordion
        id="styling-section-optionList"
        title="Option List Styling"
        subtitle="Layout style, height, spacing & corner radius"
        icon={ListChecks}
        isOpen={openSections.optionList}
        onToggle={() => toggle('optionList')}
      >
        <OptionStylePanel
          value={s.optionList}
          onChange={(updates) => updateStyling('optionList', updates)}
        />
      </Accordion>

      <Accordion
        id="styling-section-selectedOption"
        title="Selected Option Styling"
        subtitle="Active choice colors, border & font"
        icon={CheckSquare}
        isOpen={openSections.selectedOption}
        onToggle={() => toggle('selectedOption')}
      >
        <TypographyPanel
          value={s.selectedOption}
          showDecorations={false}
          showFontStyle
          showBorderAndBg
          showMargins={false}
          onChange={(updates) => updateStyling('selectedOption', updates)}
        />
      </Accordion>

      <Accordion
        id="styling-section-unselectedOption"
        title="Unselected Option Styling"
        subtitle="Default choice colors, border & font"
        icon={Square}
        isOpen={openSections.unselectedOption}
        onToggle={() => toggle('unselectedOption')}
      >
        <TypographyPanel
          value={s.unselectedOption}
          showDecorations={false}
          showFontStyle
          showBorderAndBg
          showMargins={false}
          onChange={(updates) => updateStyling('unselectedOption', updates)}
        />
      </Accordion>

      <Accordion
        id="styling-section-additionalComments"
        title="Additional Comments Styling"
        subtitle="Textarea colors, border & font"
        icon={MessageSquare}
        isOpen={openSections.additionalComments}
        onToggle={() => toggle('additionalComments')}
      >
        <TypographyPanel
          value={s.additionalComments}
          showDecorations={false}
          showFontStyle
          showBorderAndBg
          showMargins={false}
          onChange={(updates) => updateStyling('additionalComments', updates)}
        />
      </Accordion>

      <Accordion
        id="styling-section-ctaButton"
        title="CTA Button Styling"
        subtitle="Width, colors, corner radius & margins"
        icon={MousePointerClick}
        isOpen={openSections.ctaButton}
        onToggle={() => toggle('ctaButton')}
      >
        <ButtonPanel
          value={s.ctaButton}
          onChange={(updates) => updateStyling('ctaButton', updates)}
        />
      </Accordion>

      <Accordion
        id="styling-section-crossButton"
        title="Cross Button Styling"
        subtitle="Visibility, preset icon styles, custom icon & colors"
        icon={XCircle}
        isOpen={openSections.crossButton}
        onToggle={() => toggle('crossButton')}
        badge={
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
              s.crossButton.enabled ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
            }`}
          >
            {s.crossButton.enabled ? 'Enabled' : 'Hidden'}
          </span>
        }
      >
        <CrossButtonPanel
          value={s.crossButton}
          onChange={(updates) => updateStyling('crossButton', updates)}
        />
      </Accordion>

      <Accordion
        id="styling-section-thankYou"
        title="Thank You Page Styling"
        subtitle="Title, subtitle, uploaded media & button"
        icon={Sparkles}
        isOpen={openSections.thankYou}
        onToggle={() => toggle('thankYou')}
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1">
            {[
              { id: 'title', label: 'Title' },
              { id: 'subtitle', label: 'Subtitle' },
              { id: 'image', label: 'Image / Media' },
              { id: 'button', label: 'CTA Button' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setThankYouSubTab(tab.id)}
                className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  thankYouSubTab === tab.id
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {thankYouSubTab === 'title' && (
            <TypographyPanel
              value={s.thankYou.title}
              showDecorations={false}
              showFontStyle
              onChange={(updates) => updateThankYouStyling('title', updates)}
            />
          )}

          {thankYouSubTab === 'subtitle' && (
            <TypographyPanel
              value={s.thankYou.subtitle}
              showDecorations={false}
              showFontStyle
              onChange={(updates) => updateThankYouStyling('subtitle', updates)}
            />
          )}

          {thankYouSubTab === 'image' && (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  label="Width"
                  type="number"
                  min={32}
                  max={280}
                  suffix="px"
                  value={s.thankYou.image.width ?? 112}
                  onChange={(e) =>
                    updateThankYouStyling('image', {
                      width: Math.max(32, Math.min(280, Number(e.target.value) || 32)),
                    })
                  }
                />
                <Input
                  label="Height"
                  type="number"
                  min={32}
                  max={280}
                  suffix="px"
                  value={s.thankYou.image.height ?? 112}
                  onChange={(e) =>
                    updateThankYouStyling('image', {
                      height: Math.max(32, Math.min(280, Number(e.target.value) || 32)),
                    })
                  }
                />
              </div>
              <MarginControl
                label="Margins"
                value={s.thankYou.image.margin}
                onChange={(margin) => updateThankYouStyling('image', { margin })}
              />
            </div>
          )}

          {thankYouSubTab === 'button' && (
            <ButtonPanel
              value={s.thankYou.button}
              onChange={(updates) => updateThankYouStyling('button', updates)}
            />
          )}
        </div>
      </Accordion>
    </div>
  );
}
