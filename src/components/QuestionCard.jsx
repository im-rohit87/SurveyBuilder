import React, { useState } from 'react';
import {
  ChevronDown,
  GitBranch,
  Plus,
  Trash2,
  Eye,
  CircleDot,
  CheckSquare,
  GripVertical,
} from 'lucide-react';
import { useCampaign } from '../context/CampaignContext';
import { Input, Textarea, Toggle, Select, ConfirmModal } from './FormControls';

export function QuestionCard({ question, index, totalQuestions }) {
  const {
    campaign,
    activeContentSection,
    setActiveContentSection,
    updateQuestion,
    deleteQuestion,
    addOption,
    updateOption,
    deleteOption,
    addCondition,
    updateCondition,
    deleteCondition,
    restartPreview,
  } = useCampaign();

  const [collapsed, setCollapsed] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const isActive = activeContentSection === question.id;
  const canDeleteOption = question.options.length > 2;

  const targetChoices = [
    ...campaign.content.questions
      .map((q, qIdx) => ({ q, qIdx }))
      .filter(({ q }) => q.id !== question.id)
      .map(({ q, qIdx }) => ({
        value: q.id,
        label: `Go to Q${qIdx + 1}: ${q.title?.slice(0, 32) || `Question ${qIdx + 1}`}`,
      })),
    ...(campaign.content.thankYou.enabled
      ? [{ value: 'thank_you', label: 'Skip to Thank You Page' }]
      : [{ value: 'completed', label: 'End Survey Immediately' }]),
  ];

  const optionChoices = question.options.map((opt, idx) => ({
    value: opt.id,
    label: opt.label?.trim() || `Option ${idx + 1}`,
  }));

  const isLast = index === totalQuestions - 1;
  const defaultFlowNote = isLast
    ? campaign.content.thankYou.enabled
      ? 'Default flow: goes to Thank You Page'
      : 'Default flow: completes the survey'
    : `Default flow: goes to Question ${index + 2}`;

  return (
    <>
      <section
        id={`content-section-${question.id}`}
        onClick={() => setActiveContentSection(question.id)}
        className={`overflow-hidden rounded-2xl border bg-white transition-all ${
          isActive
            ? 'border-indigo-300 shadow-card ring-1 ring-indigo-500/10'
            : 'border-slate-200 shadow-soft hover:border-slate-300'
        }`}
      >
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/60 px-5 py-3.5">
          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            className="flex flex-1 items-center gap-3 text-left min-w-0"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white">
              Q{index + 1}
            </span>
            <div className="min-w-0">
              <h3 className="truncate text-sm font-semibold text-slate-900">
                {question.title?.trim() || `Question ${index + 1}`}
              </h3>
              <p className="text-[11px] text-slate-500">
                {question.selectionType === 'checkbox' ? 'Multiple Choice' : 'Single Choice'} •{' '}
                {question.options.length} options
                {(question.conditions?.length || 0) > 0
                  ? ` • ${question.conditions.length} condition${
                      question.conditions.length > 1 ? 's' : ''
                    }`
                  : ''}
              </p>
            </div>
          </button>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                restartPreview({ mode: 'question', questionIndex: index });
              }}
              title="Jump preview to this question"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
            >
              <Eye className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Preview</span>
            </button>

            {totalQuestions > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setConfirmDelete(true);
                }}
                aria-label={`Delete Question ${index + 1}`}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            )}

            <button
              type="button"
              onClick={() => setCollapsed((prev) => !prev)}
              aria-label={collapsed ? 'Expand question' : 'Collapse question'}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-200/60 hover:text-slate-700"
            >
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${collapsed ? '-rotate-90' : ''}`}
              />
            </button>
          </div>
        </div>

        {!collapsed && (
          <div className="flex flex-col gap-5 p-5">
            <div className="grid gap-4">
              <Input
                label="Question Title"
                value={question.title}
                onChange={(e) => updateQuestion(question.id, { title: e.target.value })}
                placeholder="Enter your question..."
                error={!question.title.trim() ? 'Question title cannot be empty.' : ''}
              />

              <Textarea
                label="Question Description"
                rows={2}
                value={question.description}
                onChange={(e) => updateQuestion(question.id, { description: e.target.value })}
                placeholder="Optional subtitle or instructions..."
              />
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-xs font-medium text-slate-700">Option Selection Type</span>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => updateQuestion(question.id, { selectionType: 'radio' })}
                  className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left ${
                    question.selectionType === 'radio'
                      ? 'border-indigo-500 bg-indigo-50/70 text-indigo-900 ring-1 ring-indigo-500/20'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <CircleDot
                    className={`h-4 w-4 shrink-0 ${
                      question.selectionType === 'radio' ? 'text-indigo-600' : 'text-slate-400'
                    }`}
                  />
                  <div>
                    <p className="text-xs font-semibold">Radio Button</p>
                    <p className="text-[11px] text-slate-500">Single choice</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => updateQuestion(question.id, { selectionType: 'checkbox' })}
                  className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left ${
                    question.selectionType === 'checkbox'
                      ? 'border-indigo-500 bg-indigo-50/70 text-indigo-900 ring-1 ring-indigo-500/20'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <CheckSquare
                    className={`h-4 w-4 shrink-0 ${
                      question.selectionType === 'checkbox' ? 'text-indigo-600' : 'text-slate-400'
                    }`}
                  />
                  <div>
                    <p className="text-xs font-semibold">Checkbox</p>
                    <p className="text-[11px] text-slate-500">Multiple choices</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Options */}
            <div className="flex flex-col gap-2.5 rounded-xl border border-slate-100 bg-slate-50/60 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-slate-700">
                    Options ({question.options.length})
                  </span>
                  <p className="text-[11px] text-slate-500">At least 2 options are required.</p>
                </div>
                <button
                  type="button"
                  onClick={() => addOption(question.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Option
                </button>
              </div>

              <div className="flex flex-col gap-2">
                {question.options.map((opt, optIdx) => {
                  const isBlank = !opt.label.trim();
                  return (
                    <div key={opt.id} className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span className="flex h-8 w-5 shrink-0 items-center justify-center text-slate-300">
                          <GripVertical className="h-4 w-4" />
                        </span>
                        <div className="relative flex-1">
                          <input
                            type="text"
                            value={opt.label}
                            onChange={(e) => updateOption(question.id, opt.id, e.target.value)}
                            placeholder={`Option ${optIdx + 1}`}
                            aria-label={`Option ${optIdx + 1} label`}
                            className={`w-full rounded-lg border bg-white px-3 py-2 pr-20 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 ${
                              isBlank
                                ? 'border-amber-400 focus:border-amber-500'
                                : 'border-slate-200 hover:border-slate-300 focus:border-indigo-500'
                            }`}
                          />
                          <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                            {opt.id.slice(0, 10)}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => deleteOption(question.id, opt.id)}
                          disabled={!canDeleteOption}
                          title={canDeleteOption ? 'Delete option' : 'Minimum 2 options required'}
                          aria-label={`Delete option ${optIdx + 1}`}
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      {isBlank && <p className="pl-7 text-[11px] text-amber-600">Option label is empty.</p>}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Additional Comments */}
            <div className="flex flex-col gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-4">
              <Toggle
                label="Additional Comments"
                description="Show a text area below the options for extra notes"
                checked={question.additionalComments?.enabled}
                onChange={(enabled) =>
                  updateQuestion(question.id, {
                    additionalComments: { ...question.additionalComments, enabled },
                  })
                }
              />

              {question.additionalComments?.enabled && (
                <Input
                  label="Comments Placeholder"
                  value={question.additionalComments?.placeholder || ''}
                  onChange={(e) =>
                    updateQuestion(question.id, {
                      additionalComments: {
                        ...question.additionalComments,
                        placeholder: e.target.value,
                      },
                    })
                  }
                  placeholder="Enter your comments..."
                />
              )}
            </div>

            {/* Conditional Logic */}
            <div className="flex flex-col gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <GitBranch className="h-4 w-4 text-indigo-600" />
                  <div>
                    <span className="text-xs font-semibold text-slate-800">Conditional Logic</span>
                    <p className="text-[11px] text-slate-500">{defaultFlowNote}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => addCondition(question.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-50"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Condition
                </button>
              </div>

              {(question.conditions?.length || 0) === 0 ? (
                <p className="rounded-lg border border-dashed border-slate-200 bg-white/70 px-3 py-2.5 text-xs text-slate-500">
                  No rules set — clicking Next follows the default question order.
                </p>
              ) : (
                <div className="flex flex-col gap-2.5">
                  {question.conditions.map((cond) => (
                    <div
                      key={cond.id}
                      className="grid grid-cols-1 items-end gap-2 rounded-xl border border-slate-200 bg-white p-3 sm:grid-cols-[1fr_1fr_auto]"
                    >
                      <Select
                        label="If Option Selected"
                        value={cond.optionId}
                        options={optionChoices}
                        onChange={(optionId) => updateCondition(question.id, cond.id, { optionId })}
                      />
                      <Select
                        label="Redirect To"
                        value={cond.targetQuestionId}
                        options={targetChoices}
                        placeholder="Select destination"
                        onChange={(targetQuestionId) =>
                          updateCondition(question.id, cond.id, { targetQuestionId })
                        }
                      />
                      <button
                        type="button"
                        onClick={() => deleteCondition(question.id, cond.id)}
                        aria-label="Remove condition"
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                label="CTA Button Text"
                value={question.buttonText || ''}
                onChange={(e) => updateQuestion(question.id, { buttonText: e.target.value })}
                placeholder="Next"
                hint={
                  isLast
                    ? 'On the final question, this opens the Thank You Page (if enabled).'
                    : 'Moves to the next question or conditional target.'
                }
              />
            </div>
          </div>
        )}
      </section>

      <ConfirmModal
        isOpen={confirmDelete}
        title={`Delete Question ${index + 1}?`}
        message={`Delete "${question.title || `Question ${index + 1}`}"? Any conditional rules pointing to it will also be cleared.`}
        confirmLabel="Delete Question"
        cancelLabel="Cancel"
        variant="danger"
        onConfirm={() => {
          deleteQuestion(question.id);
          setConfirmDelete(false);
        }}
        onCancel={() => setConfirmDelete(false)}
      />
    </>
  );
}
