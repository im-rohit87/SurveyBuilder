import React, { useId } from 'react';
import { ChevronDown, AlertTriangle, X } from 'lucide-react';

export function Input({
  label,
  value,
  onChange,
  type = 'text',
  placeholder = '',
  error = '',
  hint = '',
  min,
  max,
  step,
  suffix = '',
  disabled = false,
  className = '',
  ...props
}) {
  const id = useId();
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="text-xs font-medium text-slate-700">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          className={`w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500 ${
            error
              ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
              : 'border-slate-200 hover:border-slate-300 focus:border-indigo-500'
          } ${suffix ? 'pr-10' : ''}`}
          {...props}
        />
        {suffix && (
          <span className="pointer-events-none absolute right-3 text-xs font-medium text-slate-400">
            {suffix}
          </span>
        )}
      </div>
      {error && <p className="text-xs text-rose-600">{error}</p>}
      {!error && hint && <p className="text-xs text-slate-500">{hint}</p>}
    </div>
  );
}

export function Textarea({
  label,
  value,
  onChange,
  placeholder = '',
  rows = 3,
  error = '',
  hint = '',
  className = '',
  ...props
}) {
  const id = useId();
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="text-xs font-medium text-slate-700">
          {label}
        </label>
      )}
      <textarea
        id={id}
        rows={rows}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full resize-y rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/20 ${
          error
            ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
            : 'border-slate-200 hover:border-slate-300 focus:border-indigo-500'
        }`}
        {...props}
      />
      {error && <p className="text-xs text-rose-600">{error}</p>}
      {!error && hint && <p className="text-xs text-slate-500">{hint}</p>}
    </div>
  );
}

export function Toggle({ label, description = '', checked, onChange, disabled = false, className = '' }) {
  const id = useId();
  return (
    <div className={`flex items-center justify-between gap-4 ${className}`}>
      {(label || description) && (
        <div className="flex flex-col">
          {label && (
            <label htmlFor={id} className="cursor-pointer text-sm font-medium text-slate-800 select-none">
              {label}
            </label>
          )}
          {description && <span className="text-xs text-slate-500">{description}</span>}
        </div>
      )}
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={Boolean(checked)}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 disabled:cursor-not-allowed disabled:opacity-50 ${
          checked ? 'bg-indigo-600' : 'bg-slate-200 hover:bg-slate-300'
        }`}
      >
        <span
          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition duration-200 ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );
}

const COLOR_SWATCHES = [
  '#ffffff',
  '#f8fafc',
  '#0f172a',
  '#4f46e5',
  '#0ea5e9',
  '#10b981',
  '#f59e0b',
  '#ef4444',
];

export function ColorPicker({ label, value = '#ffffff', onChange, showPresets = false, className = '' }) {
  const id = useId();
  const safeHex = /^#[0-9a-fA-F]{6}$/.test(value) ? value : '#4f46e5';

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="text-xs font-medium text-slate-700">
          {label}
        </label>
      )}
      <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 hover:border-slate-300 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/20">
        <label
          htmlFor={id}
          className="relative h-6 w-6 shrink-0 cursor-pointer overflow-hidden rounded-md border border-slate-200"
          style={{ backgroundColor: value || '#ffffff' }}
        >
          <input
            id={id}
            type="color"
            value={safeHex}
            onChange={(e) => onChange(e.target.value)}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </label>
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder="#000000"
          aria-label={`${label || 'Color'} hex value`}
          className="w-full min-w-0 bg-transparent font-mono text-xs text-slate-800 uppercase focus:outline-none"
        />
      </div>
      {showPresets && (
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {COLOR_SWATCHES.map((swatch) => (
            <button
              key={swatch}
              type="button"
              onClick={() => onChange(swatch)}
              title={swatch}
              className={`h-4 w-4 rounded-full border transition-transform hover:scale-110 ${
                value?.toLowerCase() === swatch
                  ? 'border-indigo-600 ring-2 ring-indigo-500/30'
                  : 'border-slate-300'
              }`}
              style={{ backgroundColor: swatch }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function Select({ label, value, onChange, options = [], placeholder, disabled = false, className = '' }) {
  const id = useId();
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="text-xs font-medium text-slate-700">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-2 pl-3 pr-9 text-sm text-slate-900 hover:border-slate-300 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:bg-slate-100"
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      </div>
    </div>
  );
}

export function Accordion({ id, title, subtitle = '', icon: Icon, isOpen, onToggle, badge = null, children }) {
  return (
    <div
      id={id}
      className={`overflow-hidden rounded-xl border bg-white transition-all ${
        isOpen ? 'border-indigo-200 shadow-soft' : 'border-slate-200 hover:border-slate-300'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left hover:bg-slate-50/70"
      >
        <div className="flex items-center gap-3 min-w-0">
          {Icon && (
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                isOpen ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-500'
              }`}
            >
              <Icon className="h-4 w-4" />
            </div>
          )}
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="truncate text-sm font-semibold text-slate-900">{title}</h3>
              {badge}
            </div>
            {subtitle && <p className="truncate text-xs text-slate-500">{subtitle}</p>}
          </div>
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-indigo-600' : ''
          }`}
        />
      </button>
      {isOpen && <div className="border-t border-slate-100 bg-slate-50/40 px-4 py-4">{children}</div>}
    </div>
  );
}

const CORNERS = [
  { key: 'topLeft', label: 'Top Left' },
  { key: 'topRight', label: 'Top Right' },
  { key: 'bottomLeft', label: 'Bottom Left' },
  { key: 'bottomRight', label: 'Bottom Right' },
];

export function RadiusControl({ label = 'Corner Radius (px)', value, onChange }) {
  const safe = value || { topLeft: 0, topRight: 0, bottomLeft: 0, bottomRight: 0 };
  const handleChange = (key, raw) => {
    const num = raw === '' ? 0 : Math.max(0, Math.min(100, Number(raw) || 0));
    onChange({ ...safe, [key]: num });
  };

  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-slate-700">{label}</span>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {CORNERS.map((corner) => (
          <label
            key={corner.key}
            className="flex flex-col gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/20"
          >
            <span className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
              {corner.label}
            </span>
            <div className="flex items-center gap-1">
              <input
                type="number"
                min={0}
                max={100}
                value={safe[corner.key] ?? 0}
                onChange={(e) => handleChange(corner.key, e.target.value)}
                className="w-full bg-transparent text-xs font-medium text-slate-800 focus:outline-none"
              />
              <span className="text-[10px] text-slate-400">px</span>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}

const SIDES = [
  { key: 'top', label: 'Top' },
  { key: 'right', label: 'Right' },
  { key: 'bottom', label: 'Bottom' },
  { key: 'left', label: 'Left' },
];

export function MarginControl({ label = 'Margins (px)', value, onChange }) {
  const safe = value || { top: 0, right: 0, bottom: 0, left: 0 };
  const handleChange = (key, raw) => {
    const num = raw === '' ? 0 : Math.max(-40, Math.min(120, Number(raw) || 0));
    onChange({ ...safe, [key]: num });
  };

  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-slate-700">{label}</span>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {SIDES.map((side) => (
          <label
            key={side.key}
            className="flex flex-col gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/20"
          >
            <span className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
              {side.label}
            </span>
            <div className="flex items-center gap-1">
              <input
                type="number"
                min={-40}
                max={120}
                value={safe[side.key] ?? 0}
                onChange={(e) => handleChange(side.key, e.target.value)}
                className="w-full bg-transparent text-xs font-medium text-slate-800 focus:outline-none"
              />
              <span className="text-[10px] text-slate-400">px</span>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}

export function ConfirmModal({
  isOpen,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'danger',
  onConfirm,
  onCancel,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
    >
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                variant === 'danger' ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'
              }`}
            >
              <AlertTriangle className="h-5 w-5" />
            </div>
            <h3 id="confirm-modal-title" className="text-base font-semibold text-slate-900">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close dialog"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-5 py-4">
          <p className="text-sm leading-relaxed text-slate-600">{message}</p>
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 bg-slate-50 px-5 py-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold text-white ${
              variant === 'danger' ? 'bg-rose-600 hover:bg-rose-700' : 'bg-amber-600 hover:bg-amber-700'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
