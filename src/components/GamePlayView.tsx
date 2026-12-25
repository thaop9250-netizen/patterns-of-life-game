import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Check, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import {
  extractVisualChoices,
  GAME_STEPS,
  getOptionLabel,
  PALETTES,
  PATTERNS,
} from '../data/campaign';
import { LivingGarmentCanvas } from './PatternArtwork';

interface GamePlayViewProps {
  currentStepIndex: number; // 0..6 (representing B1..B7)
  answers: Record<number, string>;
  onSelectOption: (stepNumber: number, optionId: string) => void;
  onNext: () => void;
  onBack: () => void;
  onRestart: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function GamePlayView({
  currentStepIndex,
  answers,
  onSelectOption,
  onNext,
  onBack,
  onRestart,
  soundEnabled,
  onToggleSound,
}: GamePlayViewProps) {
  const step = GAME_STEPS[currentStepIndex];
  const selectedId = answers[step.number];
  const selectedOption = step.options.find((o) => o.id === selectedId);
  const visual = extractVisualChoices(answers);
  const stepReached = Math.max(
    step.number,
    ...Object.keys(answers).map((k) => Number(k))
  );
  const progressPercent = Math.round(((currentStepIndex + (selectedId ? 1 : 0)) / 8) * 100);
  const isLastQuestion = currentStepIndex === GAME_STEPS.length - 1;

  // Keyboard shortcuts: 1-6 select, Enter advance, ArrowLeft go back
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (['1', '2', '3', '4', '5', '6'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (step.options[idx]) {
          onSelectOption(step.number, step.options[idx].id);
        }
      } else if (e.key === 'Enter' && selectedId) {
        onNext();
      } else if (e.key === 'ArrowLeft' && currentStepIndex > 0) {
        onBack();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [step, selectedId, currentStepIndex, onSelectOption, onNext, onBack]);

  return (
    <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-8 lg:py-12 animate-enter">
      {/* Progress Bar & Step Controls */}
      <div className="border-b border-line pb-5 mb-8 lg:mb-10 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs text-ink-muted">
            <span className="font-mono font-medium text-brand tabular-nums">
              Bước 0{step.number} / 08
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-ink">{step.messageGroup}</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onToggleSound}
              className="inline-flex items-center gap-1.5 text-xs text-ink-muted hover:text-ink transition-colors cursor-pointer whitespace-nowrap"
              aria-label={soundEnabled ? 'Tắt âm thanh phản hồi' : 'Bật âm thanh phản hồi'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <span className="hidden sm:inline">{soundEnabled ? 'Âm thanh: Bật' : 'Âm thanh: Tắt'}</span>
            </button>
            <button
              type="button"
              onClick={onRestart}
              className="inline-flex items-center gap-1.5 text-xs text-ink-muted hover:text-ink transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Làm lại</span>
            </button>
          </div>
        </div>

        {/* Hairline stepped progress bar */}
        <div className="grid grid-cols-8 gap-1.5" role="progressbar" aria-valuenow={progressPercent} aria-valuemin={0} aria-valuemax={100}>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
            const done = n <= currentStepIndex;
            const active = n === step.number;
            return (
              <div
                key={n}
                className={`h-1 transition-colors duration-200 ${
                  done || (active && selectedId)
                    ? 'bg-brand'
                    : active
                    ? 'bg-brand/45'
                    : 'bg-line'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Main Split Game Canvas */}
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Question, Options & Instant 2-Tier Feedback */}
        <div className="lg:col-span-7 space-y-7">
          <div key={step.code} className="animate-enter space-y-3">
            <h1 className="font-display text-3xl lg:text-[38px] font-semibold text-ink leading-tight">
              {step.title}
            </h1>
            <p className="text-base leading-relaxed text-ink-muted max-w-xl">{step.prompt}</p>
          </div>

          {/* Options Grid */}
          <div
            className={`grid gap-3.5 ${
              step.options.length >= 4 ? 'sm:grid-cols-2' : 'grid-cols-1'
            }`}
            role="radiogroup"
            aria-label={step.title}
          >
            {step.options.map((opt, idx) => {
              const isSelected = selectedId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onSelectOption(step.number, opt.id)}
                  className={`group text-left p-5 border transition-all duration-150 cursor-pointer flex items-start justify-between gap-4 min-h-[72px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                    isSelected
                      ? 'bg-brand-soft border-brand'
                      : 'bg-surface border-line hover:border-line-strong hover:bg-surface-muted/40'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`text-xs font-mono tabular-nums ${
                          isSelected ? 'text-brand font-medium' : 'text-ink-subtle'
                        }`}
                      >
                        0{idx + 1}.
                      </span>
                      <span className="text-base font-semibold text-ink">{opt.label}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-ink-muted pl-7">
                      {opt.shortDesc}
                    </p>
                  </div>

                  <span
                    className={`w-6 h-6 shrink-0 flex items-center justify-center border mt-0.5 transition-colors ${
                      isSelected
                        ? 'bg-brand border-brand text-white'
                        : 'border-line-strong bg-surface text-transparent'
                    }`}
                    aria-hidden="true"
                  >
                    <Check className="w-3.5 h-3.5" />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Instant 2-Tier Editorial Feedback (PDF requirement) */}
          <div className="min-h-[126px]">
            {selectedOption ? (
              <div
                key={selectedOption.id}
                className="animate-enter bg-surface border border-line-strong p-5 sm:p-6 space-y-2.5"
              >
                <p className="text-xs font-medium text-brand">
                  {selectedOption.label}
                </p>
                <p className="text-sm font-medium text-ink leading-relaxed">
                  {selectedOption.feedbackLayer1}
                </p>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {selectedOption.feedbackLayer2}
                </p>
              </div>
            ) : (
              <div className="border border-dashed border-line p-5 text-sm text-ink-subtle">
                Chọn một phương án bên trên (hoặc nhấn phím 1–{step.options.length}) để xem phản hồi tức thì và cập nhật khung vải trực tiếp.
              </div>
            )}
          </div>

          {/* Step Navigation Footer */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-line">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-ink-muted hover:text-ink transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{currentStepIndex === 0 ? 'Về mở đầu' : 'Quay lại'}</span>
            </button>

            <button
              type="button"
              disabled={!selectedId}
              onClick={onNext}
              className={`inline-flex items-center justify-center gap-2.5 px-7 py-3 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                selectedId
                  ? 'bg-brand text-white hover:bg-brand-hover cursor-pointer'
                  : 'bg-line text-ink-subtle cursor-not-allowed'
              }`}
            >
              <span>{isLastQuestion ? 'Xem hồ sơ nhịp sống (Bước 8)' : 'Bước tiếp theo'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Right: Sticky Living Garment Swatch Visualizer */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-sm font-semibold text-ink">Khung vải nhịp sống</h2>
            <p className="text-xs text-ink-subtle">
              {stepReached >= 4
                ? PATTERNS[visual.pattern].viName
                : stepReached >= 2 && answers[2]
                ? getOptionLabel(2, answers[2])
                : 'Đang phác thảo'}
            </p>
          </div>

          <LivingGarmentCanvas
            rhythm={visual.rhythm}
            context={answers[2] ? visual.context : undefined}
            garment={visual.garment}
            pattern={visual.pattern}
            palette={visual.palette}
            shift={visual.shift}
            home={visual.home}
            stepReached={stepReached}
          />

          {/* Compact Readout of Choices Made So Far */}
          <dl className="grid grid-cols-2 gap-x-6 gap-y-2.5 border-t border-line pt-4 text-xs">
            {[
              { step: 1, label: 'Nhịp đồng hồ' },
              { step: 2, label: 'Bối cảnh' },
              { step: 3, label: 'Món đồ quen' },
              { step: 4, label: 'Họa tiết' },
              { step: 5, label: 'Bảng màu' },
              { step: 6, label: 'Đổi gió / đổi lịch' },
              { step: 7, label: 'Nhịp nhà mình' },
            ].map((row) => {
              const chosen = answers[row.step];
              return (
                <div key={row.step} className="flex flex-col gap-0.5">
                  <dt className="text-ink-subtle">{row.label}</dt>
                  <dd className={chosen ? 'font-medium text-ink truncate' : 'text-line-strong'}>
                    {chosen
                      ? row.step === 5
                        ? PALETTES[visual.palette].shortLabel
                        : getOptionLabel(row.step, chosen)
                      : 'Chưa chọn'}
                  </dd>
                </div>
              );
            })}
          </dl>
        </aside>
      </div>
    </div>
  );
}
