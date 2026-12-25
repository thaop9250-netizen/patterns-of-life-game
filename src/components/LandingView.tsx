import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  BRANCH_RESULTS,
  MESSAGE_PHASES,
  PALETTES,
  PaletteKey,
  PATTERNS,
  PatternKey,
} from '../data/campaign';
import { GeometricSwatchTile } from './PatternArtwork';

interface LandingViewProps {
  onStart: () => void;
  onExplorePatterns: () => void;
  onViewBranches: () => void;
  savedCount: number;
  onViewCollection: () => void;
}

const PATTERN_KEYS: PatternKey[] = ['dot', 'line', 'grid', 'checker'];

export function LandingView({
  onStart,
  onExplorePatterns,
  onViewBranches,
  savedCount,
  onViewCollection,
}: LandingViewProps) {
  const [activeSwatch, setActiveSwatch] = useState<PatternKey>('checker');
  const [paletteKey, setPaletteKey] = useState<PaletteKey>('bold');

  const currentPattern = PATTERNS[activeSwatch];

  return (
    <div className="animate-enter">
      {/* Hero Section */}
      <section className="max-w-[1200px] mx-auto px-6 lg:px-10 pt-10 pb-16 lg:pt-14 lg:pb-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Editorial Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <p className="text-xs tracking-wide text-ink-muted">
                Canifa by Lê Hà <span aria-hidden="true">·</span> Thu Đông 2026 <span aria-hidden="true">·</span> Trải nghiệm tương tác
              </p>

              <h1
                className="font-display font-semibold uppercase text-ink leading-[1.14] tracking-wide"
                style={{ fontSize: 'clamp(2.25rem, 4.1vw, 3.6rem)' }}
              >
                Patterns of Life
                <span className="block italic normal-case tracking-normal font-medium text-brand mt-2" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.4rem)' }}>
                  Nới khung quen, chen nhịp mới
                </span>
              </h1>

              <p className="text-base lg:text-[17px] leading-relaxed text-ink-muted max-w-xl">
                Không phá bỏ thói quen mặc đẹp mỗi ngày, bộ sưu tập mở rộng biên độ sáng tạo
                trên áo sơ mi, áo khoác gió và đồ Thu Đông bằng bốn nhịp hình học Dot, Line,
                Grid và Checker, kết hợp các gam màu nổi bật, những cặp sắc độ tương phản và
                cách phối màu mới mẻ.
              </p>

              <p className="text-sm leading-relaxed text-ink-muted border-t border-line pt-5 max-w-lg">
                “Giữ nhịp sống riêng, nới khung quen để chung nhà thêm trọn vẹn.”
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onStart}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-brand text-white text-sm font-semibold hover:bg-brand-hover transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <span>Bắt đầu khám phá nhịp sống</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onExplorePatterns}
                  className="inline-flex items-center justify-center px-5 py-3.5 border border-line-strong text-ink text-sm font-medium hover:bg-surface-muted transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Thử họa tiết tự do
                </button>
              </div>

              {savedCount > 0 && (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-subtle tabular-nums">
                  <button
                    type="button"
                    onClick={onViewCollection}
                    className="text-brand underline underline-offset-4 hover:text-brand-hover cursor-pointer"
                  >
                    {savedCount} hồ sơ đã lưu
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Interactive 2x2 Woven Textile Showcase */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 flex-1">
              {PATTERN_KEYS.map((key) => {
                const info = PATTERNS[key];
                const isSelected = activeSwatch === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveSwatch(key)}
                    className={`group relative overflow-hidden border text-left transition-all cursor-pointer aspect-[4/3.6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                      isSelected
                        ? 'border-ink ring-1 ring-ink'
                        : 'border-line hover:border-line-strong'
                    }`}
                  >
                    <GeometricSwatchTile
                      pattern={key}
                      palette={paletteKey}
                      scale={key === 'checker' ? 1.05 : 0.95}
                      className="transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-3.5 sm:p-4">
                      <p className="text-xs text-white/80 font-mono">{info.label}</p>
                      <p className="text-sm font-semibold text-white">{info.viName}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Swatch Editorial Note + Palette Switcher */}
            <div className="border-t border-line pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="max-w-sm">
                <p className="text-xs text-brand font-medium">
                  {currentPattern.label} · {currentPattern.rhythmNote}
                </p>
                <p className="text-xs text-ink-muted mt-1 leading-relaxed">
                  {currentPattern.visualEffect}
                </p>
              </div>
              <div className="flex items-center gap-1 p-1 bg-surface-muted shrink-0 self-start sm:self-center">
                {(['bold', 'balanced', 'soft'] as PaletteKey[]).map((pk) => {
                  const p = PALETTES[pk];
                  return (
                    <button
                      key={pk}
                      type="button"
                      onClick={() => setPaletteKey(pk)}
                      className={`px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        paletteKey === pk
                          ? 'bg-surface text-ink shadow-xs'
                          : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      {p.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Campaign Message Journey (3 Clusters from PDF Page 2) */}
      <section className="bg-brand text-white">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-16 lg:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs text-white/85 font-medium mb-2">Cơ chế dẫn dắt thông điệp</p>
              <h2 className="font-display text-3xl lg:text-4xl font-semibold text-white">
                Hành trình 8 bước khám phá nhịp sống
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
            {MESSAGE_PHASES.map((phase, idx) => (
              <div
                key={phase.range}
                className="border-t border-white/35 pt-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <p className="text-xs font-mono text-white/80 tabular-nums">
                    0{idx + 1}. {phase.range}
                  </p>
                  <h3 className="font-display text-xl lg:text-2xl font-semibold text-white leading-snug">
                    {phase.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/85">{phase.goal}</p>
                </div>
                <p className="text-xs text-white/80 pt-3 border-t border-white/25">{phase.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 Output Branches Preview */}
      <section className="border-t border-line bg-canvas">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-16 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs text-brand font-medium mb-2">Ba nhánh kết quả cuối cùng</p>
              <h2 className="font-display text-3xl font-semibold text-ink">
                Bạn thuộc nhịp sống nào?
              </h2>
            </div>
            <button
              type="button"
              onClick={onViewBranches}
              className="text-sm font-medium text-brand hover:text-brand-hover underline underline-offset-4 self-start sm:self-auto cursor-pointer whitespace-nowrap"
            >
              Xem chi tiết 3 nhánh nhịp
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {(['branch_1', 'branch_2', 'branch_3'] as const).map((id) => {
              const b = BRANCH_RESULTS[id];
              return (
                <div
                  key={id}
                  className="bg-surface border border-line p-6 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="h-28 overflow-hidden border border-line">
                      <GeometricSwatchTile
                        pattern={b.defaultPattern}
                        palette={b.defaultPalette}
                        scale={0.85}
                      />
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs text-ink-subtle">
                        {b.branchLabel} <span aria-hidden="true">·</span> {b.subtitle}
                      </p>
                      <h3 className="font-display text-xl font-semibold text-ink">{b.title}</h3>
                      <p className="text-sm leading-relaxed text-ink-muted">{b.campaignRole}</p>
                    </div>
                  </div>
                  <p className="text-xs text-ink-muted border-t border-line pt-4">
                    Gợi ý chủ đạo: {PATTERNS[b.defaultPattern].label} · {PALETTES[b.defaultPalette].shortLabel}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
