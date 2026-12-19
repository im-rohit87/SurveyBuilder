export const FONT_FAMILIES = [
  { label: 'Inter', value: 'Inter, sans-serif' },
  { label: 'Plus Jakarta Sans', value: '"Plus Jakarta Sans", sans-serif' },
  { label: 'DM Sans', value: '"DM Sans", sans-serif' },
  { label: 'Poppins', value: 'Poppins, sans-serif' },
  { label: 'Roboto', value: 'Roboto, sans-serif' },
  { label: 'Lora (Serif)', value: 'Lora, Georgia, serif' },
  { label: 'System UI', value: 'system-ui, -apple-system, sans-serif' },
];

export const FONT_WEIGHTS = [
  { label: 'Regular (400)', value: '400' },
  { label: 'Medium (500)', value: '500' },
  { label: 'SemiBold (600)', value: '600' },
  { label: 'Bold (700)', value: '700' },
];

export const CROSS_ICON_STYLES = [
  { id: 'simple', label: 'Minimal' },
  { id: 'circle-filled', label: 'Soft Circle' },
  { id: 'circle-outline', label: 'Outlined' },
  { id: 'square-rounded', label: 'Rounded Box' },
];

export const OPTION_LAYOUT_STYLES = [
  { id: 'radio', label: 'Radio Style', description: 'Circular indicator on the left' },
  { id: 'checkbox', label: 'Checkbox Style', description: 'Square check indicator on the left' },
  { id: 'filled', label: 'Filled Option', description: 'Full pill with trailing checkmark' },
  { id: 'alternative', label: 'Alternative Layout', description: '2-column grid cards' },
];

export const createDefaultCampaign = () => ({
  name: 'Quick Product Feedback',
  content: {
    questionCount: 2,
    questions: [
      {
        id: 'q_1',
        title: 'What is your favorite technology stack?',
        description: 'Pick the stack you feel most productive working with.',
        selectionType: 'radio',
        options: [
          { id: 'opt_1', label: 'React & TypeScript' },
          { id: 'opt_2', label: 'Python & FastAPI' },
          { id: 'opt_3', label: 'Node.js & Express' },
        ],
        additionalComments: {
          enabled: false,
          placeholder: 'Enter your comments...',
        },
        conditions: [],
        buttonText: 'Next',
      },
      {
        id: 'q_2',
        title: 'Which features do you use most often?',
        description: 'Select all options that apply to your daily workflow.',
        selectionType: 'checkbox',
        options: [
          { id: 'opt_4', label: 'Live Mobile Preview' },
          { id: 'opt_5', label: 'Conditional Branching' },
          { id: 'opt_6', label: 'Custom Styling Controls' },
        ],
        additionalComments: {
          enabled: true,
          placeholder: 'Anything else we should know?',
        },
        conditions: [],
        buttonText: 'Submit',
      },
    ],
    thankYou: {
      enabled: true,
      title: 'Thank You!',
      subtitle: 'Thanks for taking a minute to share your feedback with us.',
      media: null,
      buttonText: 'Done',
      redirectType: 'none',
      redirectUrl: '',
    },
  },
  styling: {
    appearance: {
      backgroundColor: '#ffffff',
      cornerRadius: { topLeft: 20, topRight: 20, bottomLeft: 20, bottomRight: 20 },
      displayDelay: 0,
      backdropColor: '#0f172a',
      backdropOpacity: 0.45,
    },
    questionTitle: {
      color: '#0f172a',
      fontFamily: 'Inter, sans-serif',
      fontSize: 18,
      fontWeight: '700',
      bold: true,
      italic: false,
      underline: false,
      textAlign: 'left',
      margin: { top: 0, right: 0, bottom: 6, left: 0 },
    },
    subtitle: {
      color: '#64748b',
      fontFamily: 'Inter, sans-serif',
      fontSize: 13,
      fontWeight: '400',
      fontStyle: 'normal',
      textAlign: 'left',
      margin: { top: 0, right: 0, bottom: 16, left: 0 },
    },
    optionList: {
      layout: 'radio',
      optionHeight: 44,
      bulletSpacing: 10,
      optionSpacing: 10,
      cornerRadius: { topLeft: 10, topRight: 10, bottomLeft: 10, bottomRight: 10 },
    },
    selectedOption: {
      borderColor: '#4f46e5',
      color: '#312e81',
      backgroundColor: '#eef2ff',
      borderWidth: 1.5,
      fontFamily: 'Inter, sans-serif',
      fontSize: 14,
      fontWeight: '600',
      fontStyle: 'normal',
      textAlign: 'left',
    },
    unselectedOption: {
      borderColor: '#e2e8f0',
      color: '#334155',
      backgroundColor: '#ffffff',
      borderWidth: 1,
      fontFamily: 'Inter, sans-serif',
      fontSize: 14,
      fontWeight: '500',
      fontStyle: 'normal',
      textAlign: 'left',
    },
    additionalComments: {
      borderColor: '#cbd5e1',
      color: '#0f172a',
      backgroundColor: '#f8fafc',
      borderWidth: 1,
      fontFamily: 'Inter, sans-serif',
      fontSize: 13,
      fontWeight: '400',
      fontStyle: 'normal',
      textAlign: 'left',
    },
    ctaButton: {
      fullWidth: true,
      borderColor: '#4f46e5',
      color: '#ffffff',
      backgroundColor: '#4f46e5',
      fontFamily: 'Inter, sans-serif',
      fontSize: 14,
      fontWeight: '600',
      fontStyle: 'normal',
      height: 44,
      width: 160,
      borderWidth: 1,
      cornerRadius: { topLeft: 10, topRight: 10, bottomLeft: 10, bottomRight: 10 },
      alignment: 'center',
      margin: { top: 16, right: 0, bottom: 0, left: 0 },
    },
    crossButton: {
      enabled: true,
      iconStyle: 'circle-filled',
      customIcon: null,
      crossColor: '#475569',
      fillColor: '#f1f5f9',
      strokeColor: '#cbd5e1',
      iconSize: 28,
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
    },
    thankYou: {
      title: {
        color: '#0f172a',
        fontFamily: 'Inter, sans-serif',
        fontSize: 20,
        fontWeight: '700',
        fontStyle: 'normal',
        textAlign: 'center',
        margin: { top: 8, right: 0, bottom: 6, left: 0 },
      },
      subtitle: {
        color: '#64748b',
        fontFamily: 'Inter, sans-serif',
        fontSize: 13,
        fontWeight: '400',
        fontStyle: 'normal',
        textAlign: 'center',
        margin: { top: 0, right: 0, bottom: 18, left: 0 },
      },
      image: {
        width: 112,
        height: 112,
        margin: { top: 4, right: 0, bottom: 12, left: 0 },
      },
      button: {
        fullWidth: true,
        borderColor: '#4f46e5',
        color: '#ffffff',
        backgroundColor: '#4f46e5',
        fontFamily: 'Inter, sans-serif',
        fontSize: 14,
        fontWeight: '600',
        fontStyle: 'normal',
        height: 44,
        width: 160,
        borderWidth: 1,
        cornerRadius: { topLeft: 10, topRight: 10, bottomLeft: 10, bottomRight: 10 },
        alignment: 'center',
        margin: { top: 8, right: 0, bottom: 0, left: 0 },
      },
    },
  },
});

let counter = 0;
export function generateId(prefix = 'id') {
  counter += 1;
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `${prefix}_${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}_${Date.now().toString(36)}_${counter}`;
}

export function createDefaultQuestion(index) {
  return {
    id: generateId('q'),
    title: `Question ${index + 1}`,
    description: 'Choose the option that fits best.',
    selectionType: 'radio',
    options: [
      { id: generateId('opt'), label: 'Option 1' },
      { id: generateId('opt'), label: 'Option 2' },
    ],
    additionalComments: {
      enabled: false,
      placeholder: 'Enter your comments...',
    },
    conditions: [],
    buttonText: 'Next',
  };
}

export function syncQuestionsToCount(existingQuestions, targetCount) {
  const count = Math.max(1, Math.min(25, Number(targetCount) || 1));
  if (count === existingQuestions.length) return existingQuestions;

  if (count > existingQuestions.length) {
    const extra = Array.from(
      { length: count - existingQuestions.length },
      (_, i) => createDefaultQuestion(existingQuestions.length + i)
    );
    return [...existingQuestions, ...extra];
  }

  // Drop trailing questions and strip any conditions pointing to removed IDs
  const kept = existingQuestions.slice(0, count);
  const keptIds = new Set(kept.map((q) => q.id));

  return kept.map((q) => ({
    ...q,
    conditions: (q.conditions || []).filter(
      (c) => c.targetQuestionId === 'thank_you' || keptIds.has(c.targetQuestionId)
    ),
  }));
}

function mergeDeep(base, override) {
  if (!override || typeof override !== 'object') return base;
  const out = { ...base };
  for (const key of Object.keys(base)) {
    if (
      base[key] &&
      typeof base[key] === 'object' &&
      !Array.isArray(base[key]) &&
      override[key] &&
      typeof override[key] === 'object'
    ) {
      out[key] = mergeDeep(base[key], override[key]);
    } else if (override[key] !== undefined) {
      out[key] = override[key];
    }
  }
  return out;
}

export function sanitizeCampaign(raw) {
  const defaults = createDefaultCampaign();
  if (!raw || typeof raw !== 'object') return defaults;

  const rawQuestions =
    Array.isArray(raw.content?.questions) && raw.content.questions.length > 0
      ? raw.content.questions
      : defaults.content.questions;

  const questions = rawQuestions.map((q, idx) => ({
    id: q?.id || generateId('q'),
    title: typeof q?.title === 'string' ? q.title : `Question ${idx + 1}`,
    description: typeof q?.description === 'string' ? q.description : '',
    selectionType: q?.selectionType === 'checkbox' ? 'checkbox' : 'radio',
    options:
      Array.isArray(q?.options) && q.options.length >= 2
        ? q.options.map((opt, optIdx) => ({
            id: opt?.id || generateId('opt'),
            label: typeof opt?.label === 'string' ? opt.label : `Option ${optIdx + 1}`,
          }))
        : [
            { id: generateId('opt'), label: 'Option 1' },
            { id: generateId('opt'), label: 'Option 2' },
          ],
    additionalComments: {
      enabled: Boolean(q?.additionalComments?.enabled),
      placeholder:
        typeof q?.additionalComments?.placeholder === 'string'
          ? q.additionalComments.placeholder
          : 'Enter your comments...',
    },
    conditions: Array.isArray(q?.conditions) ? q.conditions : [],
    buttonText: typeof q?.buttonText === 'string' && q.buttonText.length > 0 ? q.buttonText : 'Next',
  }));

  return {
    name: typeof raw.name === 'string' ? raw.name : defaults.name,
    content: {
      questionCount: questions.length,
      questions,
      thankYou: mergeDeep(defaults.content.thankYou, raw.content?.thankYou),
    },
    styling: mergeDeep(defaults.styling, raw.styling),
  };
}

export function formatMargin(margin) {
  const m = margin || { top: 0, right: 0, bottom: 0, left: 0 };
  return `${Number(m.top) || 0}px ${Number(m.right) || 0}px ${Number(m.bottom) || 0}px ${Number(m.left) || 0}px`;
}

export function formatRadius(radius) {
  const r = radius || { topLeft: 0, topRight: 0, bottomRight: 0, bottomLeft: 0 };
  return `${Number(r.topLeft) || 0}px ${Number(r.topRight) || 0}px ${Number(r.bottomRight) || 0}px ${Number(r.bottomLeft) || 0}px`;
}

export function hexToRgba(hex, opacity = 1) {
  if (!hex || typeof hex !== 'string') return `rgba(15, 23, 42, ${opacity})`;
  const clean = hex.replace('#', '');
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  }
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  }
  return hex;
}

// Validation helpers — cap media at 2MB so localStorage doesn't overflow
const MEDIA_EXTS = ['png', 'jpg', 'jpeg', 'gif', 'json'];
const ICON_EXTS = ['png', 'jpg', 'jpeg', 'gif', 'svg'];

export function validateThankYouMediaFile(file) {
  if (!file) return { valid: false, error: 'No file selected.' };
  const ext = file.name.toLowerCase().split('.').pop();
  if (!MEDIA_EXTS.includes(ext)) {
    return {
      valid: false,
      error: 'Unsupported format. Use PNG, JPG, JPEG, GIF, or Lottie JSON.',
    };
  }
  if (file.size > 2 * 1024 * 1024) {
    return {
      valid: false,
      error: 'File must be under 2 MB so it can be saved in browser storage.',
    };
  }
  return { valid: true, ext };
}

export function validateCrossIconFile(file) {
  if (!file) return { valid: false, error: 'No file selected.' };
  const ext = file.name.toLowerCase().split('.').pop();
  if (!ICON_EXTS.includes(ext)) {
    return { valid: false, error: 'Unsupported icon format. Use SVG, PNG, JPG, or GIF.' };
  }
  if (file.size > 512 * 1024) {
    return { valid: false, error: 'Icon must be smaller than 512 KB.' };
  }
  return { valid: true, ext };
}

export function validateLottieJson(text) {
  try {
    const parsed = JSON.parse(text);
    const looksLikeLottie =
      parsed &&
      typeof parsed === 'object' &&
      Array.isArray(parsed.layers) &&
      (typeof parsed.v === 'string' || typeof parsed.fr === 'number');
    if (!looksLikeLottie) {
      return {
        valid: false,
        error: 'This JSON does not look like a valid Lottie animation.',
      };
    }
    return { valid: true, data: parsed };
  } catch {
    return { valid: false, error: 'Could not parse JSON file.' };
  }
}

export function validateUrl(url) {
  if (!url || !url.trim()) {
    return { valid: false, error: 'Redirect URL is required.' };
  }
  try {
    const withProto = url.trim().match(/^https?:\/\//i)
      ? url.trim()
      : `https://${url.trim()}`;
    const parsed = new URL(withProto);
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      return { valid: false, error: 'URL must use http:// or https://.' };
    }
    return { valid: true, normalizedUrl: parsed.toString() };
  } catch {
    return { valid: false, error: 'Enter a valid URL (e.g. https://example.com).' };
  }
}

export function formatFileSize(bytes) {
  if (!bytes || bytes < 1024) return `${bytes || 0} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
