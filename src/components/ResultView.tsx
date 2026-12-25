import { useState } from 'react';
import {
  BookmarkCheck,
  Check,
  Copy,
  Download,
  ExternalLink,
  RotateCcw,
  Users,
} from 'lucide-react';
import {
  BRANCH_RESULTS,
  BranchId,
  extractVisualChoices,
  getOptionLabel,
  PALETTES,
  PATTERNS,
  StepWeights,
} from '../data/campaign';
import { downloadShareCardPng } from '../utils/shareCard';
import { GeometricSwatchTile, LivingGarmentCanvas } from './PatternArtwork';

interface ResultViewProps {
  branchId: BranchId;
  answers: Record<number, string>;
  scores: StepWeights;
  percentages: StepWeights;
  playerName: string;
  onChangePlayerName: (name: string) => void;
  onSaveToCollection: () => void;
  isSaved: boolean;
  onRestart: () => void;
  onOpenLookbook: () => void;
  onViewCollection: () => void;
}

export function ResultView({
  branchId,
  answers,
  scores,
  percentages,
  playerName,
  onChangePlayerName,
  onSaveToCollection,
  isSaved,
  onRestart,
  onOpenLookbook,
  onViewCollection,
}: ResultViewProps) {
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const branch = BRANCH_RESULTS[branchId];
  const visual = extractVisualChoices(answers);
  const patternInfo = PATTERNS[visual.pattern];
  const paletteInfo = PALETTES[visual.palette];

  const handleDownload = () => {
    downloadShareCardPng({
      playerName: playerName.trim() || 'Bạn cùng Canifa',
      branchId,
      answers,
      percentages,
    });
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2600);
  };

  const handleCopyShare = async () => {
    const shareText = `Hồ sơ nhịp sống của ${playerName.trim() || 'mình'} trong chiến dịch Patterns of Life | Canifa by Lê Hà (Thu Đông 2026) là: ${branch.title} (${patternInfo.label} · ${paletteInfo.shortLabel}). “Giữ nhịp sống riêng, nới khung quen để chung nhà thêm trọn vẹn.” Cùng khám phá nhịp sống của bạn và ghép bức tranh chung nhà nhé!`;
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-10 lg:py-14 animate-enter space-y-14">
      {/* Step 8 Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-line pb-6">
        <div className="space-y-2">
          <h1 className="font-display text-3xl lg:text-5xl font-semibold text-ink leading-tight">
            Hồ sơ nhịp sống của bạn
          </h1>
        </div>
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted hover:text-ink transition-colors self-start md:self-auto cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>Khám phá lại từ đầu</span>
        </button>
      </div>

      {/* Main Canifa Branded Result Card */}
      <section className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch bg-surface border border-line-strong border-t-4 border-t-brand p-6 sm:p-8 lg:p-10">
        {/* Left: Live Garment Showcase Card */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-5">
          <LivingGarmentCanvas
            rhythm={visual.rhythm}
            context={visual.context}
            garment={visual.garment}
            pattern={visual.pattern}
            palette={visual.palette}
            shift={visual.shift}
            home={visual.home}
            stepReached={8}
          />
          <div className="flex items-start justify-between gap-2 text-xs text-ink-subtle border-t border-line pt-3">
            <span className="leading-relaxed">
              Patterns of Life | Canifa by Lê Hà
              <br />
              Thu Đông 2026
            </span>
            <span className="font-mono shrink-0">{patternInfo.label} · {paletteInfo.shortLabel}</span>
          </div>
        </div>

        {/* Right: Branch Result & Actions */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-8">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-brand font-medium">
              <span>{branch.branchLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{branch.subtitle}</span>
            </div>

            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ink leading-tight">
              {branch.title}
            </h2>

            <p className="text-base leading-relaxed text-ink-muted max-w-2xl">
              {branch.portrait}
            </p>

            {/* Personalize Name for Share Card */}
            <div className="pt-2 max-w-md space-y-1.5">
              <label htmlFor="player-name-input" className="block text-xs font-medium text-ink-muted">
                Tên hiển thị trên thẻ chia sẻ (hoặc tên thành viên trong nhà)
              </label>
              <input
                id="player-name-input"
                type="text"
                value={playerName}
                onChange={(e) => onChangePlayerName(e.target.value)}
                placeholder="Ví dụ: Minh Anh, Bố Tuấn, Cả nhà..."
                maxLength={40}
                className="w-full px-3.5 py-2.5 bg-canvas border border-line-strong text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:border-brand transition-colors"
              />
            </div>

            {/* Transparent Weighted Distribution Bar (From real B1-B7 weights) */}
            <div className="space-y-2.5 pt-2">
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className="font-medium text-ink">Nhịp điệu lúc này</span>
                <span className="text-ink-subtle font-mono tabular-nums">
                  Tổng điểm: {scores.branch_1 + scores.branch_2 + scores.branch_3}
                </span>
              </div>
              <div className="flex h-3 w-full overflow-hidden border border-line" aria-label="Biểu đồ tỷ trọng 3 nhánh">
                <div
                  style={{ width: `${percentages.branch_1}%`, backgroundColor: '#DA251D' }}
                  className="h-full transition-all duration-300"
                  title={`Bứt phá: ${percentages.branch_1}%`}
                />
                <div
                  style={{ width: `${percentages.branch_2}%`, backgroundColor: '#3B5164' }}
                  className="h-full transition-all duration-300"
                  title={`Cân bằng: ${percentages.branch_2}%`}
                />
                <div
                  style={{ width: `${percentages.branch_3}%`, backgroundColor: '#5A6B57' }}
                  className="h-full transition-all duration-300"
                  title={`Tự do: ${percentages.branch_3}%`}
                />
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs tabular-nums">
                <div className="text-ink-muted">
                  <span className="font-semibold text-[#DA251D]">{percentages.branch_1}%</span> Bứt phá ({scores.branch_1})
                </div>
                <div className="text-ink-muted">
                  <span className="font-semibold text-[#3B5164]">{percentages.branch_2}%</span> Cân bằng ({scores.branch_2})
                </div>
                <div className="text-ink-muted">
                  <span className="font-semibold text-[#5A6B57]">{percentages.branch_3}%</span> Tự do ({scores.branch_3})
                </div>
              </div>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="space-y-3 pt-4 border-t border-line">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand text-white text-sm font-semibold hover:bg-brand-hover transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                {downloaded ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
                <span>{downloaded ? 'Đã tải thẻ PNG' : 'Tải thẻ kết quả (PNG)'}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyShare}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-line-strong text-ink text-sm font-medium hover:bg-surface-muted transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copied ? <Check className="w-4 h-4 text-sage" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Đã sao chép lời mời' : branch.ctaShareLabel}</span>
              </button>

              <button
                type="button"
                onClick={onOpenLookbook}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-line text-ink text-sm font-medium hover:bg-surface-muted transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span>{branch.ctaExploreLabel}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs pt-1">
              {isSaved ? (
                <span className="inline-flex items-center gap-1.5 text-sage font-medium">
                  <BookmarkCheck className="w-4 h-4" aria-hidden="true" />
                  Đã lưu vào bộ sưu tập ghép nhịp nhà mình
                </span>
              ) : (
                <button
                  type="button"
                  onClick={onSaveToCollection}
                  className="text-brand font-medium underline underline-offset-4 hover:text-brand-hover cursor-pointer"
                >
                  Lưu hồ sơ này vào bộ sưu tập
                </button>
              )}
              <span aria-hidden="true" className="text-line-strong">·</span>
              <button
                type="button"
                onClick={onViewCollection}
                className="text-ink-muted hover:text-ink underline underline-offset-4 cursor-pointer"
              >
                Xem bức tranh chung nhà
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Mix & Match Suggestions tailored to this branch */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs text-brand font-medium mb-1">Gợi ý ứng dụng Thu Đông 2026</p>
            <h3 className="font-display text-2xl lg:text-3xl font-semibold text-ink">
              Bản phối dành riêng cho {branch.title}
            </h3>
          </div>
          <p className="text-sm text-ink-muted max-w-md">{branch.stylingDirection}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {branch.outfits.map((outfit) => (
            <div
              key={outfit.title}
              className="bg-surface border border-line p-6 flex flex-col sm:flex-row gap-6"
            >
              <div className="sm:w-36 h-36 sm:h-auto shrink-0 overflow-hidden border border-line">
                <GeometricSwatchTile
                  pattern={outfit.pattern}
                  palette={outfit.palette}
                  scale={0.8}
                />
              </div>
              <div className="space-y-3 flex-1">
                <p className="text-xs text-ink-subtle">
                  {outfit.occasion} <span aria-hidden="true">·</span> {outfit.budgetHint}
                </p>
                <h4 className="font-display text-xl font-semibold text-ink">{outfit.title}</h4>
                <ul className="space-y-1 text-sm text-ink">
                  {outfit.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-brand mt-1.5 w-1.5 h-1.5 bg-brand shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs leading-relaxed text-ink-muted border-t border-line pt-3">
                  {outfit.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Summary of Player's 7 Choices + Family Pairing Prompt */}
      <section className="grid lg:grid-cols-12 gap-8 border-t border-line pt-10">
        <div className="lg:col-span-7 space-y-4">
          <h3 className="font-display text-2xl font-semibold text-ink">Hành trình lựa chọn của bạn</h3>
          <dl className="divide-y divide-line border-t border-b border-line">
            {[
              [1, 'Nhịp đồng hồ hôm nay'],
              [2, 'Bối cảnh thường ngày'],
              [3, 'Món đồ quen'],
              [4, 'Cấu trúc hình học'],
              [5, 'Bảng màu tương phản'],
              [6, 'Biến số đổi gió / đổi lịch'],
              [7, 'Nhịp giao thoa nhà mình'],
            ].map(([num, label]) => (
              <div key={num} className="py-3 flex items-center justify-between gap-4 text-sm">
                <dt className="text-ink-muted">
                  <span className="font-mono text-xs text-ink-subtle mr-2 tabular-nums">B{num}.</span>
                  {label}
                </dt>
                <dd className="font-medium text-ink text-right">
                  {getOptionLabel(Number(num), answers[Number(num)])}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-5 bg-surface-muted border border-line p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-brand text-xs font-medium">
              <Users className="w-4 h-4" aria-hidden="true" />
              <span>Ghép nhịp cùng người thân</span>
            </div>
            <h3 className="font-display text-2xl font-semibold text-ink">
              Để chung nhà thêm trọn vẹn
            </h3>
            <p className="text-sm leading-relaxed text-ink-muted">{branch.familyPairingTip}</p>
            <div className="space-y-3 pt-2 border-t border-line">
              {branch.complements.map((comp) => {
                const target = BRANCH_RESULTS[comp.branchId];
                return (
                  <div key={comp.branchId} className="space-y-0.5">
                    <p className="text-sm font-semibold text-ink">
                      Kết hợp với {target.title}
                    </p>
                    <p className="text-xs leading-relaxed text-ink-muted">{comp.note}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={onRestart}
            className="w-full py-3 border border-ink text-ink text-sm font-semibold hover:bg-ink hover:text-white transition-colors cursor-pointer"
          >
            Thử thêm hồ sơ cho thành viên khác
          </button>
        </div>
      </section>
    </div>
  );
}
