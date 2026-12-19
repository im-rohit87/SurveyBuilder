import React, { useState, useEffect, useRef } from 'react';
import {
  LayoutGrid,
  Minus,
  Plus,
  Info,
  HeartHandshake,
  Upload,
  Trash2,
  RefreshCw,
  FileJson,
  Image as ImageIcon,
  Eye,
  AlertCircle,
} from 'lucide-react';
import { useCampaign } from '../context/CampaignContext';
import { Input, Textarea, Toggle, Select, ConfirmModal } from './FormControls';
import { QuestionCard } from './QuestionCard';
import {
  validateThankYouMediaFile,
  validateLottieJson,
  validateUrl,
  formatFileSize,
} from '../utils/helpers';

const QUICK_COUNTS = [1, 2, 3, 5];
const REDIRECT_OPTIONS = [
  { value: 'none', label: 'No Redirect' },
  { value: 'url', label: 'URL' },
  { value: 'external', label: 'External Website' },
];

export function ContentEditor() {
  const {
    campaign,
    activeContentSection,
    setActiveContentSection,
    setQuestionCount,
    updateThankYou,
    restartPreview,
  } = useCampaign();

  const questions = campaign.content.questions;
  const currentCount = questions.length;
  const thankYou = campaign.content.thankYou;

  const [countInput, setCountInput] = useState(String(currentCount));
  const [pendingCount, setPendingCount] = useState(null);
  const [uploadError, setUploadError] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    setCountInput(String(currentCount));
  }, [currentCount]);

  const requestCountChange = (nextCount) => {
    const clamped = Math.max(1, Math.min(25, Math.floor(Number(nextCount) || 1)));
    setCountInput(String(clamped));
    if (clamped === currentCount) return;

    if (clamped < currentCount) {
      setPendingCount(clamped);
    } else {
      setQuestionCount(clamped);
    }
  };

  const handleCountBlur = () => {
    const parsed = parseInt(countInput, 10);
    if (Number.isNaN(parsed) || parsed < 1) {
      setCountInput(String(currentCount));
      return;
    }
    requestCountChange(parsed);
  };

  const processMediaFile = (file) => {
    setUploadError('');
    const check = validateThankYouMediaFile(file);
    if (!check.valid) {
      setUploadError(check.error);
      return;
    }

    const reader = new FileReader();
    if (check.ext === 'json') {
      reader.onload = () => {
        const lottieCheck = validateLottieJson(reader.result);
        if (!lottieCheck.valid) {
          setUploadError(lottieCheck.error);
          return;
        }
        updateThankYou({
          media: {
            kind: 'lottie',
            name: file.name,
            size: file.size,
            mimeType: 'application/json',
            lottieData: lottieCheck.data,
          },
        });
      };
      reader.readAsText(file);
    } else {
      reader.onload = () => {
        updateThankYou({
          media: {
            kind: 'image',
            name: file.name,
            size: file.size,
            mimeType: file.type || `image/${check.ext}`,
            dataUrl: reader.result,
          },
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const needsUrl = thankYou.redirectType === 'url' || thankYou.redirectType === 'external';
  const urlCheck =
    needsUrl && thankYou.redirectUrl ? validateUrl(thankYou.redirectUrl) : { valid: true };
  const removedCount = pendingCount !== null ? currentCount - pendingCount : 0;

  return (
    <div className="flex flex-col gap-5">
      {/* A. Introduction Page */}
      <section
        id="content-section-intro"
        onFocus={() => setActiveContentSection('intro')}
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <LayoutGrid className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900">Introduction Page</h2>
              <p className="text-xs text-slate-500">
                Choose how many question pages to include in this campaign.
              </p>
            </div>
          </div>
          <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
            {currentCount} {currentCount === 1 ? 'Page' : 'Pages'}
          </span>
        </div>

        <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="survey-page-count" className="text-xs font-semibold text-slate-700">
                Number of Survey Pages
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => requestCountChange(currentCount - 1)}
                  disabled={currentCount <= 1}
                  aria-label="Decrease number of survey pages"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <input
                  id="survey-page-count"
                  type="number"
                  min={1}
                  max={25}
                  value={countInput}
                  onChange={(e) => setCountInput(e.target.value)}
                  onBlur={handleCountBlur}
                  onKeyDown={(e) => e.key === 'Enter' && handleCountBlur()}
                  className="h-9 w-20 rounded-lg border border-slate-200 bg-white px-2 text-center text-sm font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
                <button
                  type="button"
                  onClick={() => requestCountChange(currentCount + 1)}
                  disabled={currentCount >= 25}
                  aria-label="Increase number of survey pages"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="text-[11px] font-medium text-slate-500">Quick Presets</span>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_COUNTS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => requestCountChange(preset)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                      currentCount === preset
                        ? 'border-indigo-500 bg-indigo-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {preset} {preset === 1 ? 'Question' : 'Questions'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-start gap-2 text-xs text-slate-500">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
            <span>
              Adding pages keeps your existing questions. Reducing the count asks before removing trailing questions.
            </span>
          </div>
        </div>
      </section>

      {/* B. Question Pages */}
      <div className="flex flex-col gap-4">
        <h2 className="px-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Question Pages ({questions.length})
        </h2>
        {questions.map((question, idx) => (
          <QuestionCard
            key={question.id}
            question={question}
            index={idx}
            totalQuestions={questions.length}
          />
        ))}
      </div>

      {/* C. Thank You Page */}
      <section
        id="content-section-thankYou"
        onClick={() => setActiveContentSection('thankYou')}
        className={`rounded-2xl border bg-white p-5 transition-all ${
          activeContentSection === 'thankYou'
            ? 'border-indigo-300 shadow-card ring-1 ring-indigo-500/10'
            : 'border-slate-200 shadow-soft hover:border-slate-300'
        }`}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <HeartHandshake className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900">Thank You Page</h2>
              <p className="text-xs text-slate-500">
                Displayed after the respondent finishes the last question.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {thankYou.enabled && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  restartPreview({ mode: 'thankYou' });
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
              >
                <Eye className="h-3.5 w-3.5" />
                Preview Page
              </button>
            )}
            <Toggle
              checked={thankYou.enabled}
              onChange={(enabled) => updateThankYou({ enabled })}
            />
          </div>
        </div>

        {!thankYou.enabled ? (
          <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-5 text-center text-xs text-slate-500">
            Thank You Page is turned off. Respondents will see a brief completion screen instead.
          </div>
        ) : (
          <div className="flex flex-col gap-5 border-t border-slate-100 pt-4">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-slate-700">Media Upload (Optional)</span>
              <input
                ref={fileInputRef}
                type="file"
                accept=".png,.jpg,.jpeg,.gif,.json,image/png,image/jpeg,image/gif,application/json"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) processMediaFile(file);
                  e.target.value = '';
                }}
                className="hidden"
              />

              {!thankYou.media ? (
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    const file = e.dataTransfer.files?.[0];
                    if (file) processMediaFile(file);
                  }}
                  onClick={() => fileInputRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      fileInputRef.current?.click();
                    }
                  }}
                  className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-6 text-center ${
                    isDragging
                      ? 'border-indigo-500 bg-indigo-50/70'
                      : 'border-slate-200 bg-slate-50/60 hover:border-indigo-300 hover:bg-indigo-50/30'
                  }`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-indigo-600 shadow-sm">
                    <Upload className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-800">
                      Click to upload or drag and drop
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      PNG, JPG, JPEG, GIF, or Lottie JSON (max 2 MB)
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white">
                      {thankYou.media.kind === 'image' ? (
                        <img
                          src={thankYou.media.dataUrl}
                          alt={thankYou.media.name}
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <FileJson className="h-6 w-6 text-indigo-600" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        {thankYou.media.kind === 'image' ? (
                          <ImageIcon className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        ) : (
                          <FileJson className="h-3.5 w-3.5 shrink-0 text-indigo-500" />
                        )}
                        <p className="truncate text-xs font-semibold text-slate-800">
                          {thankYou.media.name}
                        </p>
                      </div>
                      <p className="text-[11px] text-slate-500">
                        {thankYou.media.kind === 'lottie' ? 'Lottie JSON' : 'Image'} •{' '}
                        {formatFileSize(thankYou.media.size)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      Replace
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setUploadError('');
                        updateThankYou({ media: null });
                      }}
                      aria-label="Remove uploaded media"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {uploadError && (
                <div className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{uploadError}</span>
                </div>
              )}
            </div>

            <div className="grid gap-4">
              <Input
                label="Thank You Title"
                value={thankYou.title}
                onChange={(e) => updateThankYou({ title: e.target.value })}
                placeholder="Thank You!"
              />
              <Textarea
                label="Thank You Description"
                rows={2}
                value={thankYou.subtitle}
                onChange={(e) => updateThankYou({ subtitle: e.target.value })}
                placeholder="Your response has been submitted."
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                label="CTA Button Text"
                value={thankYou.buttonText}
                onChange={(e) => updateThankYou({ buttonText: e.target.value })}
                placeholder="Done"
              />
              <Select
                label="Redirect"
                value={thankYou.redirectType}
                options={REDIRECT_OPTIONS}
                onChange={(redirectType) => updateThankYou({ redirectType })}
              />
            </div>

            {needsUrl && (
              <Input
                label={thankYou.redirectType === 'external' ? 'External Website URL' : 'Redirect URL'}
                type="url"
                value={thankYou.redirectUrl || ''}
                onChange={(e) => updateThankYou({ redirectUrl: e.target.value })}
                placeholder="https://example.com/thank-you"
                error={!urlCheck.valid ? urlCheck.error : ''}
              />
            )}
          </div>
        )}
      </section>

      <ConfirmModal
        isOpen={pendingCount !== null}
        title="Remove Trailing Questions?"
        message={`Reducing survey pages from ${currentCount} to ${pendingCount} will remove Question ${
          (pendingCount ?? 0) + 1
        }${removedCount > 1 ? ` through Question ${currentCount}` : ''} and any conditional logic pointing to them.`}
        confirmLabel={`Reduce to ${pendingCount}`}
        cancelLabel="Keep Questions"
        variant="warning"
        onConfirm={() => {
          setQuestionCount(pendingCount);
          setPendingCount(null);
        }}
        onCancel={() => {
          setCountInput(String(currentCount));
          setPendingCount(null);
        }}
      />
    </div>
  );
}
