import React, { useState, useEffect, useCallback, useRef } from 'react';
import lottie from 'lottie-web';
import {
  Wifi,
  Battery,
  Signal,
  X,
  RotateCcw,
  Clock,
  CheckCircle2,
  Smartphone,
  Check,
  ArrowLeft,
  ExternalLink,
} from 'lucide-react';
import { useCampaign } from '../context/CampaignContext';
import { formatMargin, formatRadius, hexToRgba, validateUrl } from '../utils/helpers';

function LottiePlayer({ animationData, style }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current || !animationData) return undefined;
    const anim = lottie.loadAnimation({
      container: ref.current,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      animationData: structuredClone(animationData),
    });
    return () => anim.destroy();
  }, [animationData]);
  return <div ref={ref} style={style} className="mx-auto" />;
}

function CrossButton({ styling, onClick }) {
  if (!styling.enabled) return null;
  const size = styling.iconSize || 28;
  const baseStyle = {
    width: `${size}px`,
    height: `${size}px`,
    margin: formatMargin(styling.margin),
  };

  if (styling.customIcon?.dataUrl) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label="Close survey"
        style={baseStyle}
        className="flex shrink-0 items-center justify-center hover:opacity-80"
      >
        <img src={styling.customIcon.dataUrl} alt="Close" className="h-full w-full object-contain" />
      </button>
    );
  }

  let variantStyle = { color: styling.crossColor };
  if (styling.iconStyle === 'circle-filled') {
    variantStyle = { ...variantStyle, backgroundColor: styling.fillColor, borderRadius: '9999px' };
  } else if (styling.iconStyle === 'circle-outline') {
    variantStyle = {
      ...variantStyle,
      borderRadius: '9999px',
      border: `1.5px solid ${styling.strokeColor}`,
    };
  } else if (styling.iconStyle === 'square-rounded') {
    variantStyle = {
      ...variantStyle,
      backgroundColor: styling.fillColor,
      borderRadius: '8px',
      border: `1px solid ${styling.strokeColor}`,
    };
  }

  const iconPx = Math.max(12, Math.round(size * 0.52));
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Close survey"
      style={{ ...baseStyle, ...variantStyle }}
      className="flex shrink-0 items-center justify-center transition-transform hover:scale-105 active:scale-95"
    >
      <X style={{ width: `${iconPx}px`, height: `${iconPx}px` }} />
    </button>
  );
}

function QuestionView({
  question,
  questionIndex,
  totalQuestions,
  selectedIds,
  commentText,
  canGoBack,
  styling,
  onSelectOption,
  onCommentChange,
  onNext,
  onBack,
}) {
  const layout = styling.optionList.layout || 'radio';
  const isGrid = layout === 'alternative';

  const titleStyle = {
    color: styling.questionTitle.color,
    fontFamily: styling.questionTitle.fontFamily,
    fontSize: `${styling.questionTitle.fontSize}px`,
    fontWeight: styling.questionTitle.bold ? '700' : styling.questionTitle.fontWeight,
    fontStyle: styling.questionTitle.italic ? 'italic' : 'normal',
    textDecoration: styling.questionTitle.underline ? 'underline' : 'none',
    textAlign: styling.questionTitle.textAlign,
    margin: formatMargin(styling.questionTitle.margin),
    lineHeight: 1.35,
  };

  const subtitleStyle = {
    color: styling.subtitle.color,
    fontFamily: styling.subtitle.fontFamily,
    fontSize: `${styling.subtitle.fontSize}px`,
    fontWeight: styling.subtitle.fontWeight,
    fontStyle: styling.subtitle.fontStyle,
    textAlign: styling.subtitle.textAlign,
    margin: formatMargin(styling.subtitle.margin),
    lineHeight: 1.45,
  };

  const ctaAlign =
    styling.ctaButton.alignment === 'left'
      ? 'justify-start'
      : styling.ctaButton.alignment === 'right'
      ? 'justify-end'
      : 'justify-center';

  const ctaStyle = {
    width: styling.ctaButton.fullWidth ? '100%' : `${styling.ctaButton.width}px`,
    height: `${styling.ctaButton.height}px`,
    backgroundColor: styling.ctaButton.backgroundColor,
    color: styling.ctaButton.color,
    borderColor: styling.ctaButton.borderColor,
    borderWidth: `${styling.ctaButton.borderWidth}px`,
    borderStyle: 'solid',
    fontFamily: styling.ctaButton.fontFamily,
    fontSize: `${styling.ctaButton.fontSize}px`,
    fontWeight: styling.ctaButton.fontWeight,
    fontStyle: styling.ctaButton.fontStyle,
    borderRadius: formatRadius(styling.ctaButton.cornerRadius),
    margin: formatMargin(styling.ctaButton.margin),
  };

  const commentsStyle = {
    borderColor: styling.additionalComments.borderColor,
    color: styling.additionalComments.color,
    backgroundColor: styling.additionalComments.backgroundColor,
    borderWidth: `${styling.additionalComments.borderWidth}px`,
    borderStyle: 'solid',
    fontFamily: styling.additionalComments.fontFamily,
    fontSize: `${styling.additionalComments.fontSize}px`,
    fontWeight: styling.additionalComments.fontWeight,
    fontStyle: styling.additionalComments.fontStyle,
    textAlign: styling.additionalComments.textAlign,
  };

  return (
    <div className="flex flex-col">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          Question {questionIndex + 1} of {totalQuestions}
        </span>
        {canGoBack && (
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800"
          >
            <ArrowLeft className="h-3 w-3" />
            Back
          </button>
        )}
      </div>

      <h3 style={titleStyle} className="break-words">
        {question.title || 'Untitled Question'}
      </h3>

      {question.description && (
        <p style={subtitleStyle} className="break-words">
          {question.description}
        </p>
      )}

      <div
        className={isGrid ? 'grid grid-cols-2' : 'flex flex-col'}
        style={{ gap: `${styling.optionList.optionSpacing}px` }}
      >
        {question.options.map((opt) => {
          const isSelected = selectedIds.includes(opt.id);
          const optTheme = isSelected ? styling.selectedOption : styling.unselectedOption;

          const boxStyle = {
            minHeight: `${styling.optionList.optionHeight}px`,
            borderRadius: formatRadius(styling.optionList.cornerRadius),
            borderColor: optTheme.borderColor,
            borderWidth: `${optTheme.borderWidth}px`,
            borderStyle: 'solid',
            backgroundColor: optTheme.backgroundColor,
            color: optTheme.color,
            fontFamily: optTheme.fontFamily,
            fontSize: `${optTheme.fontSize}px`,
            fontWeight: optTheme.fontWeight,
            fontStyle: optTheme.fontStyle,
            textAlign: optTheme.textAlign,
            gap: `${styling.optionList.bulletSpacing}px`,
          };

          const showBullet = layout === 'radio' || layout === 'checkbox';
          const circleBullet =
            layout === 'radio' || (layout !== 'checkbox' && question.selectionType === 'radio');

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelectOption(opt.id)}
              aria-pressed={isSelected}
              style={boxStyle}
              className={`flex w-full items-center px-3 py-2 transition-all active:scale-[0.99] ${
                isGrid ? 'flex-col justify-center py-3' : 'justify-between'
              }`}
            >
              <div
                className={`flex flex-1 items-center min-w-0 ${isGrid ? 'justify-center text-center' : ''}`}
                style={{ gap: `${styling.optionList.bulletSpacing}px` }}
              >
                {showBullet && (
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center border ${
                      circleBullet ? 'rounded-full' : 'rounded-[4px]'
                    }`}
                    style={{
                      borderColor: isSelected
                        ? styling.selectedOption.borderColor
                        : styling.unselectedOption.borderColor,
                      backgroundColor: isSelected ? styling.selectedOption.borderColor : 'transparent',
                    }}
                  >
                    {isSelected &&
                      (circleBullet ? (
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      ) : (
                        <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} />
                      ))}
                  </span>
                )}
                <span className="flex-1 break-words leading-snug" style={{ textAlign: optTheme.textAlign }}>
                  {opt.label || 'Untitled Option'}
                </span>
              </div>

              {layout === 'filled' && isSelected && (
                <Check className="h-4 w-4 shrink-0" style={{ color: styling.selectedOption.borderColor }} />
              )}
            </button>
          );
        })}
      </div>

      {question.additionalComments?.enabled && (
        <div className="mt-3">
          <textarea
            rows={3}
            value={commentText}
            onChange={(e) => onCommentChange(e.target.value)}
            placeholder={question.additionalComments.placeholder || 'Enter your comments...'}
            style={commentsStyle}
            className="w-full resize-none rounded-lg px-3 py-2 outline-none placeholder:opacity-60"
          />
        </div>
      )}

      <div className={`flex w-full ${ctaAlign}`}>
        <button
          type="button"
          onClick={onNext}
          style={ctaStyle}
          className="inline-flex items-center justify-center px-4 hover:opacity-90 active:scale-[0.99]"
        >
          {question.buttonText || 'Next'}
        </button>
      </div>
    </div>
  );
}

function ThankYouView({ thankYou, tyStyle, onDone }) {
  const [redirectMsg, setRedirectMsg] = useState('');

  const titleStyle = {
    color: tyStyle.title.color,
    fontFamily: tyStyle.title.fontFamily,
    fontSize: `${tyStyle.title.fontSize}px`,
    fontWeight: tyStyle.title.fontWeight,
    fontStyle: tyStyle.title.fontStyle,
    textAlign: tyStyle.title.textAlign,
    margin: formatMargin(tyStyle.title.margin),
    lineHeight: 1.3,
  };

  const subtitleStyle = {
    color: tyStyle.subtitle.color,
    fontFamily: tyStyle.subtitle.fontFamily,
    fontSize: `${tyStyle.subtitle.fontSize}px`,
    fontWeight: tyStyle.subtitle.fontWeight,
    fontStyle: tyStyle.subtitle.fontStyle,
    textAlign: tyStyle.subtitle.textAlign,
    margin: formatMargin(tyStyle.subtitle.margin),
    lineHeight: 1.5,
  };

  const mediaStyle = {
    width: `${tyStyle.image.width}px`,
    height: `${tyStyle.image.height}px`,
    margin: formatMargin(tyStyle.image.margin),
  };

  const btnAlign =
    tyStyle.button.alignment === 'left'
      ? 'justify-start'
      : tyStyle.button.alignment === 'right'
      ? 'justify-end'
      : 'justify-center';

  const btnStyle = {
    width: tyStyle.button.fullWidth ? '100%' : `${tyStyle.button.width}px`,
    height: `${tyStyle.button.height}px`,
    backgroundColor: tyStyle.button.backgroundColor,
    color: tyStyle.button.color,
    borderColor: tyStyle.button.borderColor,
    borderWidth: `${tyStyle.button.borderWidth}px`,
    borderStyle: 'solid',
    fontFamily: tyStyle.button.fontFamily,
    fontSize: `${tyStyle.button.fontSize}px`,
    fontWeight: tyStyle.button.fontWeight,
    fontStyle: tyStyle.button.fontStyle,
    borderRadius: formatRadius(tyStyle.button.cornerRadius),
    margin: formatMargin(tyStyle.button.margin),
  };

  const handleDone = () => {
    if (thankYou.redirectType === 'url' || thankYou.redirectType === 'external') {
      const check = validateUrl(thankYou.redirectUrl);
      setRedirectMsg(
        check.valid
          ? check.normalizedUrl
          : 'Add a valid redirect URL in Content > Thank You Page.'
      );
      return;
    }
    onDone();
  };

  return (
    <div className="flex flex-col items-center">
      {thankYou.media ? (
        thankYou.media.kind === 'lottie' ? (
          <LottiePlayer animationData={thankYou.media.lottieData} style={mediaStyle} />
        ) : (
          <img
            src={thankYou.media.dataUrl}
            alt="Thank you"
            style={{ ...mediaStyle, objectFit: 'contain' }}
            className="mx-auto block rounded-lg"
          />
        )
      ) : (
        <div
          style={{ margin: formatMargin(tyStyle.image.margin) }}
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"
        >
          <CheckCircle2 className="h-8 w-8" />
        </div>
      )}

      <h3 style={titleStyle} className="w-full break-words">
        {thankYou.title || 'Thank You!'}
      </h3>

      {thankYou.subtitle && (
        <p style={subtitleStyle} className="w-full break-words">
          {thankYou.subtitle}
        </p>
      )}

      <div className={`flex w-full ${btnAlign}`}>
        <button
          type="button"
          onClick={handleDone}
          style={btnStyle}
          className="inline-flex items-center justify-center px-4 hover:opacity-90 active:scale-[0.99]"
        >
          {thankYou.buttonText || 'Done'}
        </button>
      </div>

      {redirectMsg && (
        <div className="mt-3 flex w-full items-center justify-between gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2 text-[11px] text-indigo-800">
          <span className="truncate">
            {redirectMsg.startsWith('http') ? `Redirects to ${redirectMsg}` : redirectMsg}
          </span>
          {redirectMsg.startsWith('http') && (
            <a
              href={redirectMsg}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 font-semibold text-indigo-700 underline"
            >
              Open <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export function MobilePreview() {
  const { campaign, previewSignal, setPreviewStatus } = useCampaign();
  const questions = campaign.content.questions;
  const thankYouEnabled = campaign.content.thankYou.enabled;
  const appearance = campaign.styling.appearance;

  const [mode, setMode] = useState('question');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [history, setHistory] = useState([]);
  const [responses, setResponses] = useState({});
  const [comments, setComments] = useState({});
  const [delayRemaining, setDelayRemaining] = useState(0);

  useEffect(() => {
    if (questions.length > 0 && currentIndex >= questions.length) {
      setCurrentIndex(questions.length - 1);
    }
  }, [questions.length, currentIndex]);

  useEffect(() => {
    if (mode === 'thankYou' && !thankYouEnabled) {
      setMode('completed');
    }
  }, [mode, thankYouEnabled]);

  useEffect(() => {
    setPreviewStatus({ mode, questionIndex: currentIndex, totalQuestions: questions.length });
  }, [mode, currentIndex, questions.length, setPreviewStatus]);

  const startFreshPreview = useCallback(
    (withDelay = true) => {
      setCurrentIndex(0);
      setHistory([]);
      setResponses({});
      setComments({});
      const delaySec = Number(appearance.displayDelay) || 0;
      if (withDelay && delaySec > 0) {
        setDelayRemaining(delaySec);
        setMode('delay');
      } else {
        setDelayRemaining(0);
        setMode('question');
      }
    },
    [appearance.displayDelay]
  );

  useEffect(() => {
    if (previewSignal.nonce === 0) return;
    if (previewSignal.type === 'jump' && previewSignal.target) {
      const target = previewSignal.target;
      if (target.mode === 'thankYou') {
        setMode('thankYou');
      } else if (target.mode === 'question') {
        const idx = Math.max(0, Math.min(questions.length - 1, target.questionIndex ?? 0));
        setCurrentIndex(idx);
        setHistory([]);
        setMode('question');
      }
    } else {
      startFreshPreview(true);
    }
  }, [previewSignal, questions.length, startFreshPreview]);

  useEffect(() => {
    if (mode !== 'delay') return undefined;
    if (delayRemaining <= 0) {
      setMode('question');
      return undefined;
    }
    const id = setTimeout(() => {
      setDelayRemaining((prev) => Math.max(0, Number((prev - 0.5).toFixed(1))));
    }, 500);
    return () => clearTimeout(id);
  }, [mode, delayRemaining]);

  const activeQuestion = questions[currentIndex] || questions[0];

  const handleSelectOption = (optionId) => {
    if (!activeQuestion) return;
    setResponses((prev) => {
      const current = prev[activeQuestion.id] || [];
      if (activeQuestion.selectionType === 'radio') {
        return { ...prev, [activeQuestion.id]: [optionId] };
      }
      const hasIt = current.includes(optionId);
      return {
        ...prev,
        [activeQuestion.id]: hasIt
          ? current.filter((id) => id !== optionId)
          : [...current, optionId],
      };
    });
  };

  const handleNext = () => {
    if (!activeQuestion) return;
    const selectedIds = responses[activeQuestion.id] || [];
    const matched = (activeQuestion.conditions || []).find((c) => selectedIds.includes(c.optionId));

    if (matched?.targetQuestionId) {
      if (matched.targetQuestionId === 'thank_you') {
        setHistory((prev) => [...prev, currentIndex]);
        setMode(thankYouEnabled ? 'thankYou' : 'completed');
        return;
      }
      if (matched.targetQuestionId === 'completed') {
        setHistory((prev) => [...prev, currentIndex]);
        setMode('completed');
        return;
      }
      const targetIdx = questions.findIndex((q) => q.id === matched.targetQuestionId);
      if (targetIdx !== -1 && targetIdx !== currentIndex) {
        setHistory((prev) => [...prev, currentIndex]);
        setCurrentIndex(targetIdx);
        return;
      }
    }

    if (currentIndex + 1 < questions.length) {
      setHistory((prev) => [...prev, currentIndex]);
      setCurrentIndex(currentIndex + 1);
    } else {
      setHistory((prev) => [...prev, currentIndex]);
      setMode(thankYouEnabled ? 'thankYou' : 'completed');
    }
  };

  const handleBack = () => {
    if (history.length === 0) return;
    const prevIdx = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    setCurrentIndex(prevIdx);
    setMode('question');
  };

  const backdropRgba = hexToRgba(appearance.backdropColor, appearance.backdropOpacity ?? 0.45);
  const cardStyle = {
    backgroundColor: appearance.backgroundColor,
    borderRadius: formatRadius(appearance.cornerRadius),
  };

  return (
    <div data-testid="mobile-preview-container" className="flex h-full flex-col items-center gap-4">
      {/* External Controls */}
      <div className="flex w-full flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Smartphone className="h-4 w-4 text-indigo-600" />
            <span className="text-xs font-semibold text-slate-800">Mobile Preview</span>
          </div>
          <button
            type="button"
            onClick={() => startFreshPreview(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restart Preview
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1">
          {questions.map((q, idx) => (
            <button
              key={q.id}
              type="button"
              onClick={() => {
                setCurrentIndex(idx);
                setHistory([]);
                setMode('question');
              }}
              className={`rounded-md px-2 py-1 text-[11px] font-semibold ${
                mode === 'question' && currentIndex === idx
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Q{idx + 1}
            </button>
          ))}
          {thankYouEnabled && (
            <button
              type="button"
              onClick={() => setMode('thankYou')}
              className={`rounded-md px-2 py-1 text-[11px] font-semibold ${
                mode === 'thankYou'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Thank You
            </button>
          )}
        </div>
      </div>

      {/* Phone Mockup */}
      <div className="relative mx-auto w-full max-w-[332px] rounded-[44px] border-[10px] border-slate-900 bg-slate-900 shadow-phone">
        <div className="absolute -left-[13px] top-24 h-8 w-[3px] rounded-l bg-slate-700" />
        <div className="absolute -left-[13px] top-36 h-12 w-[3px] rounded-l bg-slate-700" />
        <div className="absolute -right-[13px] top-28 h-14 w-[3px] rounded-r bg-slate-700" />

        <div className="relative flex h-[600px] w-full flex-col overflow-hidden rounded-[34px] bg-slate-100">
          <div className="relative z-20 flex items-center justify-between bg-white/90 px-6 pb-2 pt-3 text-[11px] font-semibold text-slate-900">
            <span>9:41</span>
            <div className="h-5 w-24 rounded-full bg-slate-900" />
            <div className="flex items-center gap-1.5 text-slate-800">
              <Signal className="h-3 w-3" />
              <Wifi className="h-3 w-3" />
              <Battery className="h-3.5 w-3.5" />
            </div>
          </div>

          {/* Placeholder app screen behind the survey overlay */}
          <div className="relative flex-1 overflow-hidden bg-gradient-to-b from-slate-50 to-slate-200/70">
            <div className="flex flex-col gap-3 p-4 opacity-60 select-none">
              <div className="flex items-center justify-between">
                <div className="h-4 w-28 rounded-full bg-slate-300" />
                <div className="h-7 w-7 rounded-full bg-slate-300" />
              </div>
              <div className="h-24 rounded-2xl bg-white p-3">
                <div className="h-3 w-2/3 rounded bg-slate-200" />
                <div className="mt-2 h-2.5 w-full rounded bg-slate-100" />
                <div className="mt-1.5 h-2.5 w-4/5 rounded bg-slate-100" />
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="h-20 rounded-xl bg-white" />
                <div className="h-20 rounded-xl bg-white" />
              </div>
              <div className="h-32 rounded-2xl bg-white" />
            </div>

            {mode === 'closed' && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-900/10 p-5 text-center">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-lg">
                  <p className="text-sm font-semibold text-slate-900">Survey Closed</p>
                  <p className="mt-1 text-xs text-slate-500">Closed using the cross button.</p>
                  <button
                    type="button"
                    onClick={() => startFreshPreview(false)}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reopen Survey
                  </button>
                </div>
              </div>
            )}

            {mode === 'delay' && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-900/15 p-5 text-center">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-lg">
                  <Clock className="mx-auto h-7 w-7 text-indigo-600 animate-pulse" />
                  <p className="mt-2 text-sm font-semibold text-slate-900">Waiting for Delay</p>
                  <p className="mt-1 text-xs text-slate-500">Opening in {delayRemaining}s</p>
                  <button
                    type="button"
                    onClick={() => setMode('question')}
                    className="mt-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    Show Now
                  </button>
                </div>
              </div>
            )}

            {(mode === 'question' || mode === 'thankYou' || mode === 'completed') && (
              <div
                style={{ backgroundColor: backdropRgba }}
                className="phone-scroll absolute inset-0 z-10 flex items-center justify-center overflow-y-auto p-3.5"
              >
                <div
                  data-testid="mobile-preview-card"
                  style={cardStyle}
                  className="relative my-auto w-full max-h-full overflow-y-auto phone-scroll p-4 shadow-xl"
                >
                  {campaign.styling.crossButton.enabled && (
                    <div className="mb-1 flex justify-end">
                      <CrossButton styling={campaign.styling.crossButton} onClick={() => setMode('closed')} />
                    </div>
                  )}

                  {mode === 'question' && activeQuestion && (
                    <QuestionView
                      question={activeQuestion}
                      questionIndex={currentIndex}
                      totalQuestions={questions.length}
                      selectedIds={responses[activeQuestion.id] || []}
                      commentText={comments[activeQuestion.id] || ''}
                      canGoBack={history.length > 0}
                      styling={campaign.styling}
                      onSelectOption={handleSelectOption}
                      onCommentChange={(txt) =>
                        setComments((prev) => ({ ...prev, [activeQuestion.id]: txt }))
                      }
                      onNext={handleNext}
                      onBack={handleBack}
                    />
                  )}

                  {mode === 'thankYou' && (
                    <ThankYouView
                      thankYou={campaign.content.thankYou}
                      tyStyle={campaign.styling.thankYou}
                      onDone={() => startFreshPreview(false)}
                    />
                  )}

                  {mode === 'completed' && (
                    <div className="flex flex-col items-center py-4 text-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                        <CheckCircle2 className="h-7 w-7" />
                      </div>
                      <h4 className="mt-3 text-base font-semibold text-slate-900">Survey Completed</h4>
                      <p className="mt-1 text-xs text-slate-500">
                        Thank You Page is disabled for this campaign.
                      </p>
                      <button
                        type="button"
                        onClick={() => startFreshPreview(false)}
                        className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Take Again
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-center bg-white/90 py-2">
            <div className="h-1 w-28 rounded-full bg-slate-900/80" />
          </div>
        </div>
      </div>
    </div>
  );
}
