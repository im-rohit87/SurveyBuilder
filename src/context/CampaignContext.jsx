import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import {
  createDefaultCampaign,
  generateId,
  sanitizeCampaign,
  syncQuestionsToCount,
} from '../utils/helpers';

const STORAGE_KEY = 'survey_campaign_builder_v1';

const CampaignContext = createContext(null);

function loadSavedCampaign() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? sanitizeCampaign(JSON.parse(raw)) : createDefaultCampaign();
  } catch {
    return createDefaultCampaign();
  }
}

export function CampaignProvider({ children }) {
  const [campaign, setCampaign] = useState(loadSavedCampaign);
  const [activeTab, setActiveTab] = useState('content');
  const [activeContentSection, setActiveContentSection] = useState('intro');
  const [activeStylingSection, setActiveStylingSection] = useState('appearance');
  const [previewSignal, setPreviewSignal] = useState({ type: 'init', nonce: 0 });
  const [previewStatus, setPreviewStatus] = useState({
    mode: 'question',
    questionIndex: 0,
    totalQuestions: campaign.content.questions.length,
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(campaign));
    } catch (err) {
      console.warn('Could not save campaign to localStorage:', err);
    }
  }, [campaign]);

  const updateCampaignName = useCallback((name) => {
    setCampaign((prev) => ({ ...prev, name }));
  }, []);

  const setQuestionCount = useCallback((newCount) => {
    setCampaign((prev) => {
      const nextQuestions = syncQuestionsToCount(prev.content.questions, newCount);
      return {
        ...prev,
        content: {
          ...prev.content,
          questionCount: nextQuestions.length,
          questions: nextQuestions,
        },
      };
    });
  }, []);

  const updateQuestion = useCallback((questionId, updates) => {
    setCampaign((prev) => ({
      ...prev,
      content: {
        ...prev.content,
        questions: prev.content.questions.map((q) =>
          q.id === questionId
            ? typeof updates === 'function'
              ? updates(q)
              : { ...q, ...updates }
            : q
        ),
      },
    }));
  }, []);

  const deleteQuestion = useCallback((questionId) => {
    setCampaign((prev) => {
      if (prev.content.questions.length <= 1) return prev;
      const remaining = prev.content.questions.filter((q) => q.id !== questionId);
      const remainingIds = new Set(remaining.map((q) => q.id));
      const cleaned = remaining.map((q) => ({
        ...q,
        conditions: (q.conditions || []).filter(
          (c) => c.targetQuestionId === 'thank_you' || remainingIds.has(c.targetQuestionId)
        ),
      }));
      return {
        ...prev,
        content: {
          ...prev.content,
          questionCount: cleaned.length,
          questions: cleaned,
        },
      };
    });
  }, []);

  const addOption = useCallback((questionId) => {
    setCampaign((prev) => ({
      ...prev,
      content: {
        ...prev.content,
        questions: prev.content.questions.map((q) => {
          if (q.id !== questionId) return q;
          return {
            ...q,
            options: [
              ...q.options,
              { id: generateId('opt'), label: `Option ${q.options.length + 1}` },
            ],
          };
        }),
      },
    }));
  }, []);

  const updateOption = useCallback((questionId, optionId, label) => {
    setCampaign((prev) => ({
      ...prev,
      content: {
        ...prev.content,
        questions: prev.content.questions.map((q) =>
          q.id !== questionId
            ? q
            : {
                ...q,
                options: q.options.map((opt) =>
                  opt.id === optionId ? { ...opt, label } : opt
                ),
              }
        ),
      },
    }));
  }, []);

  const deleteOption = useCallback((questionId, optionId) => {
    setCampaign((prev) => ({
      ...prev,
      content: {
        ...prev.content,
        questions: prev.content.questions.map((q) => {
          // Keep at least 2 options per question
          if (q.id !== questionId || q.options.length <= 2) return q;
          return {
            ...q,
            options: q.options.filter((opt) => opt.id !== optionId),
            conditions: (q.conditions || []).filter((c) => c.optionId !== optionId),
          };
        }),
      },
    }));
  }, []);

  const addCondition = useCallback((questionId) => {
    setCampaign((prev) => ({
      ...prev,
      content: {
        ...prev.content,
        questions: prev.content.questions.map((q, qIdx) => {
          if (q.id !== questionId) return q;
          const others = prev.content.questions.filter((item) => item.id !== questionId);
          const nextQ = others[qIdx] || others[0] || null;
          const defaultTargetId = nextQ
            ? nextQ.id
            : prev.content.thankYou.enabled
            ? 'thank_you'
            : '';
          return {
            ...q,
            conditions: [
              ...(q.conditions || []),
              {
                id: generateId('cond'),
                optionId: q.options[0]?.id || '',
                targetQuestionId: defaultTargetId,
              },
            ],
          };
        }),
      },
    }));
  }, []);

  const updateCondition = useCallback((questionId, conditionId, updates) => {
    setCampaign((prev) => ({
      ...prev,
      content: {
        ...prev.content,
        questions: prev.content.questions.map((q) =>
          q.id !== questionId
            ? q
            : {
                ...q,
                conditions: (q.conditions || []).map((c) =>
                  c.id === conditionId ? { ...c, ...updates } : c
                ),
              }
        ),
      },
    }));
  }, []);

  const deleteCondition = useCallback((questionId, conditionId) => {
    setCampaign((prev) => ({
      ...prev,
      content: {
        ...prev.content,
        questions: prev.content.questions.map((q) =>
          q.id !== questionId
            ? q
            : {
                ...q,
                conditions: (q.conditions || []).filter((c) => c.id !== conditionId),
              }
        ),
      },
    }));
  }, []);

  const updateThankYou = useCallback((updates) => {
    setCampaign((prev) => ({
      ...prev,
      content: {
        ...prev.content,
        thankYou: { ...prev.content.thankYou, ...updates },
      },
    }));
  }, []);

  const updateStyling = useCallback((section, updates) => {
    setCampaign((prev) => ({
      ...prev,
      styling: {
        ...prev.styling,
        [section]: { ...prev.styling[section], ...updates },
      },
    }));
  }, []);

  const updateThankYouStyling = useCallback((subSection, updates) => {
    setCampaign((prev) => ({
      ...prev,
      styling: {
        ...prev.styling,
        thankYou: {
          ...prev.styling.thankYou,
          [subSection]: {
            ...prev.styling.thankYou[subSection],
            ...updates,
          },
        },
      },
    }));
  }, []);

  const restartPreview = useCallback((target = null) => {
    setPreviewSignal((prev) => ({
      type: target ? 'jump' : 'restart',
      target,
      nonce: prev.nonce + 1,
    }));
  }, []);

  const resetCampaign = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    setCampaign(createDefaultCampaign());
    setActiveContentSection('intro');
    setActiveStylingSection('appearance');
    setPreviewSignal((prev) => ({ type: 'restart', target: null, nonce: prev.nonce + 1 }));
  }, []);

  const value = useMemo(
    () => ({
      campaign,
      activeTab,
      setActiveTab,
      activeContentSection,
      setActiveContentSection,
      activeStylingSection,
      setActiveStylingSection,
      previewSignal,
      previewStatus,
      setPreviewStatus,
      restartPreview,
      updateCampaignName,
      setQuestionCount,
      updateQuestion,
      deleteQuestion,
      addOption,
      updateOption,
      deleteOption,
      addCondition,
      updateCondition,
      deleteCondition,
      updateThankYou,
      updateStyling,
      updateThankYouStyling,
      resetCampaign,
    }),
    [
      campaign,
      activeTab,
      activeContentSection,
      activeStylingSection,
      previewSignal,
      previewStatus,
      restartPreview,
      updateCampaignName,
      setQuestionCount,
      updateQuestion,
      deleteQuestion,
      addOption,
      updateOption,
      deleteOption,
      addCondition,
      updateCondition,
      deleteCondition,
      updateThankYou,
      updateStyling,
      updateThankYouStyling,
      resetCampaign,
    ]
  );

  return <CampaignContext.Provider value={value}>{children}</CampaignContext.Provider>;
}

export function useCampaign() {
  const ctx = useContext(CampaignContext);
  if (!ctx) {
    throw new Error('useCampaign must be used inside CampaignProvider');
  }
  return ctx;
}
