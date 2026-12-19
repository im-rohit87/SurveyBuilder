import React, { useRef, useState } from 'react';
import {
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  Italic,
  Underline,
  Upload,
  Trash2,
  X,
  AlertCircle,
} from 'lucide-react';
import {
  ColorPicker,
  Input,
  Select,
  Toggle,
  RadiusControl,
  MarginControl,
} from './FormControls';
import {
  FONT_FAMILIES,
  FONT_WEIGHTS,
  CROSS_ICON_STYLES,
  OPTION_LAYOUT_STYLES,
  validateCrossIconFile,
} from '../utils/helpers';

const FONT_STYLES = [
  { label: 'Normal', value: 'normal' },
  { label: 'Italic', value: 'italic' },
];

const ALIGNMENTS = [
  { value: 'left', icon: AlignLeft, label: 'Align Left' },
  { value: 'center', icon: AlignCenter, label: 'Align Center' },
  { value: 'right', icon: AlignRight, label: 'Align Right' },
];

export function AppearancePanel({ value, onChange }) {
  const opacityPct = Math.round((value.backdropOpacity ?? 0.45) * 100);
  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <ColorPicker
          label="Background Color"
          value={value.backgroundColor}
          showPresets
          onChange={(backgroundColor) => onChange({ backgroundColor })}
        />
        <ColorPicker
          label="Backdrop Color"
          value={value.backdropColor}
          showPresets
          onChange={(backdropColor) => onChange({ backdropColor })}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="backdrop-opacity-range" className="text-xs font-medium text-slate-700">
              Backdrop Opacity
            </label>
            <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-slate-700">
              {opacityPct}%
            </span>
          </div>
          <div className="flex items-center rounded-lg border border-slate-200 bg-white px-3 py-2.5">
            <input
              id="backdrop-opacity-range"
              type="range"
              min={0}
              max={100}
              value={opacityPct}
              onChange={(e) => onChange({ backdropOpacity: Number(e.target.value) / 100 })}
              className="h-1.5 w-full cursor-pointer accent-indigo-600"
            />
          </div>
        </div>

        <Input
          label="Display Delay"
          type="number"
          min={0}
          max={30}
          step={0.5}
          suffix="sec"
          value={value.displayDelay ?? 0}
          onChange={(e) =>
            onChange({ displayDelay: Math.max(0, Math.min(30, Number(e.target.value) || 0)) })
          }
        />
      </div>

      <RadiusControl
        label="Corner Radius"
        value={value.cornerRadius}
        onChange={(cornerRadius) => onChange({ cornerRadius })}
      />
    </div>
  );
}

export function TypographyPanel({
  value,
  onChange,
  showDecorations = false,
  showFontStyle = true,
  showBorderAndBg = false,
  showMargins = true,
}) {
  return (
    <div className="flex flex-col gap-4">
      <div className={`grid grid-cols-1 gap-4 ${showBorderAndBg ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
        <ColorPicker
          label="Text Color"
          value={value.color}
          onChange={(color) => onChange({ color })}
        />

        {showBorderAndBg ? (
          <>
            <ColorPicker
              label="Background Color"
              value={value.backgroundColor}
              onChange={(backgroundColor) => onChange({ backgroundColor })}
            />
            <ColorPicker
              label="Border Color"
              value={value.borderColor}
              onChange={(borderColor) => onChange({ borderColor })}
            />
          </>
        ) : (
          <Select
            label="Font Family"
            value={value.fontFamily}
            options={FONT_FAMILIES}
            onChange={(fontFamily) => onChange({ fontFamily })}
          />
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {showBorderAndBg && (
          <Select
            label="Font Family"
            value={value.fontFamily}
            options={FONT_FAMILIES}
            onChange={(fontFamily) => onChange({ fontFamily })}
          />
        )}

        <Input
          label="Font Size"
          type="number"
          min={10}
          max={48}
          suffix="px"
          value={value.fontSize ?? 14}
          onChange={(e) =>
            onChange({ fontSize: Math.max(10, Math.min(48, Number(e.target.value) || 10)) })
          }
        />

        <Select
          label="Font Weight"
          value={String(value.fontWeight || '400')}
          options={FONT_WEIGHTS}
          onChange={(fontWeight) =>
            onChange({
              fontWeight,
              ...(showDecorations ? { bold: Number(fontWeight) >= 600 } : {}),
            })
          }
        />

        {showFontStyle && (
          <Select
            label="Font Style"
            value={value.fontStyle || 'normal'}
            options={FONT_STYLES}
            onChange={(fontStyle) => onChange({ fontStyle })}
          />
        )}

        {showBorderAndBg && (
          <Input
            label="Border Width"
            type="number"
            min={0}
            max={10}
            step={0.5}
            suffix="px"
            value={value.borderWidth ?? 1}
            onChange={(e) =>
              onChange({ borderWidth: Math.max(0, Math.min(10, Number(e.target.value) || 0)) })
            }
          />
        )}
      </div>

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-slate-700">Text Alignment</span>
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1">
            {ALIGNMENTS.map((align) => {
              const Icon = align.icon;
              const active = (value.textAlign || 'left') === align.value;
              return (
                <button
                  key={align.value}
                  type="button"
                  onClick={() => onChange({ textAlign: align.value })}
                  aria-label={align.label}
                  className={`flex h-7 w-9 items-center justify-center rounded-md ${
                    active ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                </button>
              );
            })}
          </div>
        </div>

        {showDecorations && (
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-slate-700">Formatting</span>
            <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1">
              <button
                type="button"
                onClick={() =>
                  onChange({ bold: !value.bold, fontWeight: !value.bold ? '700' : '400' })
                }
                aria-label="Toggle bold"
                className={`flex h-7 w-9 items-center justify-center rounded-md ${
                  value.bold ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:bg-slate-100'
                }`}
              >
                <Bold className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onChange({ italic: !value.italic })}
                aria-label="Toggle italic"
                className={`flex h-7 w-9 items-center justify-center rounded-md ${
                  value.italic ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:bg-slate-100'
                }`}
              >
                <Italic className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onChange({ underline: !value.underline })}
                aria-label="Toggle underline"
                className={`flex h-7 w-9 items-center justify-center rounded-md ${
                  value.underline ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:bg-slate-100'
                }`}
              >
                <Underline className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {showMargins && <MarginControl value={value.margin} onChange={(margin) => onChange({ margin })} />}
    </div>
  );
}

export function OptionStylePanel({ value, onChange }) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-medium text-slate-700">Option Layout</span>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {OPTION_LAYOUT_STYLES.map((layout) => {
            const active = (value.layout || 'radio') === layout.id;
            return (
              <button
                key={layout.id}
                type="button"
                onClick={() => onChange({ layout: layout.id })}
                className={`flex flex-col rounded-xl border px-3.5 py-2.5 text-left ${
                  active
                    ? 'border-indigo-500 bg-indigo-50/70 ring-1 ring-indigo-500/20'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <span className={`text-xs font-semibold ${active ? 'text-indigo-900' : 'text-slate-800'}`}>
                  {layout.label}
                </span>
                <span className="text-[11px] text-slate-500">{layout.description}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Input
          label="Option Height"
          type="number"
          min={30}
          max={100}
          suffix="px"
          value={value.optionHeight ?? 44}
          onChange={(e) =>
            onChange({ optionHeight: Math.max(30, Math.min(100, Number(e.target.value) || 30)) })
          }
        />
        <Input
          label="Bullet Spacing"
          type="number"
          min={0}
          max={40}
          suffix="px"
          value={value.bulletSpacing ?? 10}
          onChange={(e) =>
            onChange({ bulletSpacing: Math.max(0, Math.min(40, Number(e.target.value) || 0)) })
          }
        />
        <Input
          label="Option Spacing"
          type="number"
          min={0}
          max={40}
          suffix="px"
          value={value.optionSpacing ?? 10}
          onChange={(e) =>
            onChange({ optionSpacing: Math.max(0, Math.min(40, Number(e.target.value) || 0)) })
          }
        />
      </div>

      <RadiusControl
        label="Option Corner Radius"
        value={value.cornerRadius}
        onChange={(cornerRadius) => onChange({ cornerRadius })}
      />
    </div>
  );
}

export function ButtonPanel({ value, onChange }) {
  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5">
        <Toggle
          label="Full Width Button"
          description="Stretch button across the full width"
          checked={value.fullWidth}
          onChange={(fullWidth) => onChange({ fullWidth })}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ColorPicker
          label="Background Color"
          value={value.backgroundColor}
          onChange={(backgroundColor) => onChange({ backgroundColor })}
        />
        <ColorPicker
          label="Text Color"
          value={value.color}
          onChange={(color) => onChange({ color })}
        />
        <ColorPicker
          label="Border Color"
          value={value.borderColor}
          onChange={(borderColor) => onChange({ borderColor })}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Select
          label="Font Family"
          value={value.fontFamily}
          options={FONT_FAMILIES}
          onChange={(fontFamily) => onChange({ fontFamily })}
        />
        <Input
          label="Font Size"
          type="number"
          min={10}
          max={32}
          suffix="px"
          value={value.fontSize ?? 14}
          onChange={(e) =>
            onChange({ fontSize: Math.max(10, Math.min(32, Number(e.target.value) || 10)) })
          }
        />
        <Select
          label="Font Weight"
          value={String(value.fontWeight || '600')}
          options={FONT_WEIGHTS}
          onChange={(fontWeight) => onChange({ fontWeight })}
        />
        <Select
          label="Font Style"
          value={value.fontStyle || 'normal'}
          options={FONT_STYLES}
          onChange={(fontStyle) => onChange({ fontStyle })}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Input
          label="Height"
          type="number"
          min={28}
          max={80}
          suffix="px"
          value={value.height ?? 44}
          onChange={(e) =>
            onChange({ height: Math.max(28, Math.min(80, Number(e.target.value) || 28)) })
          }
        />
        <Input
          label="Width"
          type="number"
          min={60}
          max={360}
          suffix="px"
          disabled={Boolean(value.fullWidth)}
          value={value.width ?? 160}
          onChange={(e) =>
            onChange({ width: Math.max(60, Math.min(360, Number(e.target.value) || 60)) })
          }
          hint={value.fullWidth ? 'Full width enabled' : ''}
        />
        <Input
          label="Border Width"
          type="number"
          min={0}
          max={10}
          step={0.5}
          suffix="px"
          value={value.borderWidth ?? 1}
          onChange={(e) =>
            onChange({ borderWidth: Math.max(0, Math.min(10, Number(e.target.value) || 0)) })
          }
        />
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-slate-700">Alignment</span>
          <div className="inline-flex h-[38px] items-center rounded-lg border border-slate-200 bg-white p-1">
            {ALIGNMENTS.map((align) => {
              const Icon = align.icon;
              const active = (value.alignment || 'center') === align.value;
              return (
                <button
                  key={align.value}
                  type="button"
                  onClick={() => onChange({ alignment: align.value })}
                  aria-label={align.label}
                  className={`flex h-full flex-1 items-center justify-center rounded-md ${
                    active ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <RadiusControl
        label="Corner Radius"
        value={value.cornerRadius}
        onChange={(cornerRadius) => onChange({ cornerRadius })}
      />
      <MarginControl
        label="Margins"
        value={value.margin}
        onChange={(margin) => onChange({ margin })}
      />
    </div>
  );
}

export function CrossButtonPanel({ value, onChange }) {
  const fileInputRef = useRef(null);
  const [uploadError, setUploadError] = useState('');

  const handleFileChange = (e) => {
    setUploadError('');
    const file = e.target.files?.[0];
    if (!file) return;
    const check = validateCrossIconFile(file);
    if (!check.valid) {
      setUploadError(check.error);
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => onChange({ customIcon: { name: file.name, dataUrl: reader.result } });
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const renderPresetThumb = (styleId) => {
    if (styleId === 'simple') return <X className="h-4 w-4 text-slate-700" />;
    if (styleId === 'circle-filled') {
      return (
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-200 text-slate-700">
          <X className="h-3.5 w-3.5" />
        </span>
      );
    }
    if (styleId === 'circle-outline') {
      return (
        <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-slate-400 text-slate-700">
          <X className="h-3.5 w-3.5" />
        </span>
      );
    }
    return (
      <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-300 bg-slate-100 text-slate-700">
        <X className="h-3.5 w-3.5" />
      </span>
    );
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5">
        <Toggle
          label="Enable Close Button"
          description="Show a close button that dismisses the survey in preview"
          checked={value.enabled}
          onChange={(enabled) => onChange({ enabled })}
        />
      </div>

      {value.enabled && (
        <>
          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium text-slate-700">Icon Style</span>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {CROSS_ICON_STYLES.map((style) => {
                const active = !value.customIcon && (value.iconStyle || 'circle-filled') === style.id;
                return (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => onChange({ iconStyle: style.id, customIcon: null })}
                    className={`flex flex-col items-center gap-1.5 rounded-xl border px-3 py-2.5 ${
                      active
                        ? 'border-indigo-500 bg-indigo-50/70 ring-1 ring-indigo-500/20'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <span className="flex h-7 w-7 items-center justify-center">
                      {renderPresetThumb(style.id)}
                    </span>
                    <span className="text-[11px] font-medium text-slate-700">{style.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium text-slate-700">Custom Cross Icon</span>
            <input
              ref={fileInputRef}
              type="file"
              accept=".svg,.png,.jpg,.jpeg,.gif,image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            {!value.customIcon ? (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-white px-4 py-3 text-xs font-semibold text-slate-700 hover:border-indigo-400 hover:bg-indigo-50/40"
              >
                <Upload className="h-4 w-4" />
                Upload Custom Icon (SVG, PNG, JPG, GIF)
              </button>
            ) : (
              <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={value.customIcon.dataUrl}
                    alt="Custom close icon"
                    className="h-8 w-8 rounded border border-slate-100 object-contain p-0.5"
                  />
                  <span className="truncate text-xs font-medium text-slate-800">
                    {value.customIcon.name}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Replace
                  </button>
                  <button
                    type="button"
                    onClick={() => onChange({ customIcon: null })}
                    aria-label="Remove custom cross icon"
                    className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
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

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <ColorPicker
              label="Cross Color"
              value={value.crossColor}
              onChange={(crossColor) => onChange({ crossColor })}
            />
            <ColorPicker
              label="Fill Color"
              value={value.fillColor}
              onChange={(fillColor) => onChange({ fillColor })}
            />
            <ColorPicker
              label="Stroke Color"
              value={value.strokeColor}
              onChange={(strokeColor) => onChange({ strokeColor })}
            />
            <Input
              label="Icon Size"
              type="number"
              min={16}
              max={56}
              suffix="px"
              value={value.iconSize ?? 28}
              onChange={(e) =>
                onChange({ iconSize: Math.max(16, Math.min(56, Number(e.target.value) || 16)) })
              }
            />
          </div>

          <MarginControl
            label="Margins"
            value={value.margin}
            onChange={(margin) => onChange({ margin })}
          />
        </>
      )}
    </div>
  );
}
