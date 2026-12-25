import { useState } from 'react';
import { ArrowRight, Download, Trash2, X } from 'lucide-react';
import {
  BRANCH_RESULTS,
  BranchId,
  extractVisualChoices,
  GarmentKey,
  getOptionLabel,
  PALETTES,
  PaletteKey,
  PATTERNS,
  PatternKey,
  SavedResultRecord,
} from '../data/campaign';
import { downloadShareCardPng } from '../utils/shareCard';
import {
  GeometricSwatchTile,
  LivingGarmentCanvas,
  REAL_PRODUCT_EDITIONS,
} from './PatternArtwork';

/* ======================== 1. Pattern Studio View ======================== */
export function PatternStudioView({ onStartQuiz }: { onStartQuiz: () => void }) {
  const [pattern, setPattern] = useState<PatternKey>('checker');
  const [palette, setPalette] = useState<PaletteKey>('bold');
  const [garment, setGarment] = useState<GarmentKey>('windbreaker');

  const patInfo = PATTERNS[pattern];
  const palInfo = PALETTES[palette];

  return (
    <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-10 lg:py-14 animate-enter space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-line pb-6">
        <div className="space-y-2">
          <p className="text-xs text-brand font-medium">Ngôn ngữ thiết kế Canifa by Lê Hà</p>
          <h1 className="font-display text-3xl lg:text-4xl font-semibold text-ink">
            Thử nghiệm họa tiết & phom dáng
          </h1>
        </div>
        <button
          type="button"
          onClick={onStartQuiz}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand text-white text-sm font-semibold hover:bg-brand-hover transition-colors cursor-pointer self-start md:self-auto whitespace-nowrap"
        >
          <span>Khám phá nhịp sống của bạn</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5">
          <LivingGarmentCanvas
            garment={garment}
            pattern={pattern}
            palette={palette}
            stepReached={6}
            shift="add_layer"
            rhythm={pattern === 'checker' ? 'break' : pattern === 'dot' ? 'slow' : 'balance'}
          />
        </div>

        <div className="lg:col-span-7 space-y-8">
          {/* Select Pattern */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-ink">1. Chọn cấu trúc hình học</h2>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {(['dot', 'line', 'grid', 'checker', 'plain'] as PatternKey[]).map((pk) => {
                const info = PATTERNS[pk];
                const active = pattern === pk;
                return (
                  <button
                    key={pk}
                    type="button"
                    onClick={() => setPattern(pk)}
                    className={`border p-2.5 text-left transition-colors cursor-pointer ${
                      active ? 'border-brand bg-brand-soft' : 'border-line bg-surface hover:border-line-strong'
                    }`}
                  >
                    <div className="aspect-square overflow-hidden border border-line mb-2">
                      <GeometricSwatchTile pattern={pk} palette={palette} scale={0.65} />
                    </div>
                    <p className="text-xs font-mono text-ink-subtle">{info.label}</p>
                    <p className="text-xs font-semibold text-ink truncate">{info.viName}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Select Garment */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-ink">2. Chọn món đồ quen</h2>
            <div className="flex flex-wrap gap-2.5">
              {(
                [
                  ['shirt', 'Áo sơ mi'],
                  ['windbreaker', 'Áo khoác gió'],
                  ['set', 'Set đồ ứng dụng Thu Đông'],
                  ['hoodie', 'Áo hoodie'],
                  ['polo', 'Áo polo dài tay'],
                  ['puffer', 'Áo phao'],
                ] as [GarmentKey, string][]
              ).map(([gk, label]) => (
                <button
                  key={gk}
                  type="button"
                  onClick={() => setGarment(gk)}
                  className={`px-4 py-2.5 text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    garment === gk
                      ? 'bg-ink text-white border-ink'
                      : 'bg-surface text-ink border-line-strong hover:bg-surface-muted'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Select Palette */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-ink">3. Chọn bảng màu tương phản</h2>
            <div className="grid sm:grid-cols-3 gap-3">
              {(['bold', 'balanced', 'soft'] as PaletteKey[]).map((pk) => {
                const p = PALETTES[pk];
                const active = palette === pk;
                return (
                  <button
                    key={pk}
                    type="button"
                    onClick={() => setPalette(pk)}
                    className={`p-4 border text-left transition-colors cursor-pointer space-y-2.5 ${
                      active ? 'border-brand bg-brand-soft' : 'border-line bg-surface hover:border-line-strong'
                    }`}
                  >
                    <div className="flex h-5 overflow-hidden border border-line">
                      {p.swatches.map((hex) => (
                        <span key={hex} className="flex-1" style={{ backgroundColor: hex }} />
                      ))}
                    </div>
                    <p className="text-sm font-semibold text-ink">{p.label}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Editorial Note */}
          <div className="border-t border-line pt-6 space-y-2">
            <p className="text-xs font-medium text-brand">
              {patInfo.label} · {palInfo.label}
            </p>
            <p className="text-sm leading-relaxed text-ink">{patInfo.visualEffect}</p>
            <p className="text-sm leading-relaxed text-ink-muted">{patInfo.pairingTip}</p>
            <p className="text-xs text-ink-subtle pt-1">Phù hợp nhất cho: {patInfo.idealFor}</p>
          </div>
        </div>
      </div>

      {/* Curated Real-Fabric Product Editions Strip */}
      <section className="border-t border-line pt-10 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-xs text-brand font-medium">Bản phối minh họa thực tế</p>
            <h2 className="font-display text-2xl font-semibold text-ink mt-1">
              30 thiết kế mẫu từ phom dáng quen thuộc
            </h2>
          </div>
          <p className="text-xs text-ink-subtle">Chọn một mẫu để xem chi tiết trên khung thử nghiệm</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {REAL_PRODUCT_EDITIONS.map((ed) => {
            const isActive =
              garment === ed.garment && pattern === ed.pattern && palette === ed.palette;
            return (
              <button
                key={ed.id}
                type="button"
                onClick={() => {
                  setGarment(ed.garment);
                  setPattern(ed.pattern);
                  setPalette(ed.palette);
                }}
                className={`group text-left border transition-colors cursor-pointer bg-surface ${
                  isActive
                    ? 'border-brand'
                    : 'border-line hover:border-line-strong'
                }`}
              >
                <div className="aspect-[3/4] overflow-hidden bg-[#F5F5F5]">
                  <img
                    src={ed.src}
                    alt={ed.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-2.5 space-y-0.5">
                  <p className="text-xs font-semibold text-ink truncate">{ed.label}</p>
                  <p className="text-[11px] text-ink-subtle truncate">
                    {PALETTES[ed.palette].shortLabel}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

/* ======================== 2. Three Branches View ======================== */
export function BranchesGuideView({ onStartQuiz }: { onStartQuiz: () => void }) {
  return (
    <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-10 lg:py-14 animate-enter space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-line pb-6">
        <div className="space-y-2">
          <p className="text-xs text-brand font-medium">3 nhánh kết quả cuối cùng</p>
          <h1 className="font-display text-3xl lg:text-4xl font-semibold text-ink">
            Ba nhịp sống của Patterns of Life
          </h1>
        </div>
        <button
          type="button"
          onClick={onStartQuiz}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand text-white text-sm font-semibold hover:bg-brand-hover transition-colors cursor-pointer self-start md:self-auto whitespace-nowrap"
        >
          <span>Tìm nhánh của bạn</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {(['branch_1', 'branch_2', 'branch_3'] as BranchId[]).map((id) => {
          const b = BRANCH_RESULTS[id];
          return (
            <article key={id} className="bg-surface border border-line flex flex-col">
              <div className="h-44 overflow-hidden border-b border-line">
                <GeometricSwatchTile pattern={b.defaultPattern} palette={b.defaultPalette} scale={0.95} />
              </div>
              <div className="p-6 space-y-5 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <p className="text-xs text-brand font-medium">
                    {b.branchLabel} · {b.subtitle}
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-ink">{b.title}</h2>
                  <p className="text-sm leading-relaxed text-ink-muted">{b.portrait}</p>
                </div>
                <div className="border-t border-line pt-4 space-y-1.5">
                  <p className="text-xs font-semibold text-ink">Định hướng phối đồ</p>
                  <p className="text-xs leading-relaxed text-ink-muted">{b.stylingDirection}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

/* ======================== 3. Family Collection View ======================== */
export function CollectionView({
  records,
  onDelete,
  onStartQuiz,
}: {
  records: SavedResultRecord[];
  onDelete: (id: string) => void;
  onStartQuiz: () => void;
}) {
  const counts: Record<BranchId, number> = { branch_1: 0, branch_2: 0, branch_3: 0 };
  records.forEach((r) => {
    counts[r.branchId] += 1;
  });
  const distinctBranches = Object.values(counts).filter((c) => c > 0).length;

  return (
    <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-10 lg:py-14 animate-enter space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-line pb-6">
        <div className="space-y-2">
          <p className="text-xs text-brand font-medium">Bức tranh chung nhà (lưu trên trình duyệt)</p>
          <h1 className="font-display text-3xl lg:text-4xl font-semibold text-ink">
            Bộ sưu tập hồ sơ nhịp sống
          </h1>
        </div>
        <button
          type="button"
          onClick={onStartQuiz}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand text-white text-sm font-semibold hover:bg-brand-hover transition-colors cursor-pointer self-start md:self-auto whitespace-nowrap"
        >
          <span>Thêm thành viên mới</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {records.length === 0 ? (
        <div className="bg-surface border border-line p-10 text-center space-y-4">
          <h2 className="font-display text-2xl font-semibold text-ink">Chưa có hồ sơ nào được lưu</h2>
          <p className="text-sm text-ink-muted max-w-md mx-auto leading-relaxed">
            Hoàn thành trải nghiệm 8 bước để lưu hồ sơ nhịp sống của riêng bạn và rủ thêm bố, mẹ, người thân cùng ghép thành bức tranh chung nhà.
          </p>
          <button
            type="button"
            onClick={onStartQuiz}
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand text-white text-sm font-semibold hover:bg-brand-hover transition-colors cursor-pointer"
          >
            <span>Bắt đầu ngay</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <>
          {/* Family Harmony Strip */}
          <div className="grid sm:grid-cols-4 gap-4 border-b border-line pb-8">
            <div>
              <p className="text-xs text-ink-subtle">Tổng hồ sơ đã ghép</p>
              <p className="font-display text-3xl font-semibold text-ink tabular-nums mt-1">{records.length}</p>
            </div>
            <div>
              <p className="text-xs text-ink-subtle">Nhánh Bứt phá</p>
              <p className="font-display text-3xl font-semibold text-[#DA251D] tabular-nums mt-1">{counts.branch_1}</p>
            </div>
            <div>
              <p className="text-xs text-ink-subtle">Nhánh Cân bằng</p>
              <p className="font-display text-3xl font-semibold text-[#3B5164] tabular-nums mt-1">{counts.branch_2}</p>
            </div>
            <div>
              <p className="text-xs text-ink-subtle">Nhánh Tự do</p>
              <p className="font-display text-3xl font-semibold text-[#5A6B57] tabular-nums mt-1">{counts.branch_3}</p>
            </div>
          </div>

          <p className="text-sm text-ink-muted">
            {distinctBranches === 3
              ? 'Tuyệt vời! Bộ sưu tập nhà bạn đã hội tụ đủ cả 3 nhịp sống — sự giao thoa trọn vẹn giữa năng động, cân bằng và sáng tạo.'
              : distinctBranches === 2
              ? 'Gia đình bạn đang có 2 nhánh nhịp sống kết hợp ăn ý. Hãy rủ thêm một người thân khác thử để mở đủ cả 3 sắc thái.'
              : 'Mọi hồ sơ đang cùng một nhịp đồng điệu. Thử mời thêm người thân trải nghiệm để xem sự kết hợp mới mẻ.'}
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {records.map((rec) => {
              const b = BRANCH_RESULTS[rec.branchId];
              const visual = extractVisualChoices(rec.answers);
              const total = Math.max(1, rec.scores.branch_1 + rec.scores.branch_2 + rec.scores.branch_3);
              const pct1 = Math.round((rec.scores.branch_1 / total) * 100);
              const pct2 = Math.round((rec.scores.branch_2 / total) * 100);
              const percentages = { branch_1: pct1, branch_2: pct2, branch_3: Math.max(0, 100 - pct1 - pct2) };

              return (
                <article key={rec.id} className="bg-surface border border-line flex flex-col">
                  <div className="h-32 overflow-hidden border-b border-line">
                    <GeometricSwatchTile pattern={visual.pattern} palette={visual.palette} scale={0.75} />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-1.5">
                      <p className="text-xs text-ink-subtle tabular-nums">
                        {rec.createdAt} · {PATTERNS[visual.pattern].label}
                      </p>
                      <h3 className="font-display text-xl font-semibold text-ink">
                        {rec.playerName || 'Bạn cùng Canifa'}
                      </h3>
                      <p className="text-sm font-medium text-brand">{b.title}</p>
                      <p className="text-xs text-ink-muted pt-1">
                        {getOptionLabel(3, rec.answers[3])} · {PALETTES[visual.palette].shortLabel}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-2 border-t border-line pt-3">
                      <button
                        type="button"
                        onClick={() =>
                          downloadShareCardPng({
                            playerName: rec.playerName,
                            branchId: rec.branchId,
                            answers: rec.answers,
                            percentages,
                          })
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-ink hover:text-brand cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Tải thẻ PNG</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(rec.id)}
                        className="inline-flex items-center gap-1 text-xs text-ink-subtle hover:text-brand cursor-pointer"
                        aria-label={`Xóa hồ sơ ${rec.playerName}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Xóa</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

/* ======================== 4. Lookbook Modal ======================== */
export function LookbookModal({
  branchId,
  onClose,
}: {
  branchId: BranchId;
  onClose: () => void;
}) {
  const branch = BRANCH_RESULTS[branchId];
  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lookbook-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-surface border border-line-strong max-w-3xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8 space-y-6 animate-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
          <div className="space-y-1">
            <p className="text-xs text-brand font-medium">BST Thu Đông 2026 · Canifa by Lê Hà</p>
            <h2 id="lookbook-modal-title" className="font-display text-2xl sm:text-3xl font-semibold text-ink">
              Gợi ý tủ đồ · {branch.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-ink-muted hover:text-ink transition-colors cursor-pointer"
            aria-label="Đóng cửa sổ lookbook"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm leading-relaxed text-ink-muted">{branch.stylingDirection}</p>

        <div className="grid sm:grid-cols-2 gap-5">
          {branch.outfits.map((outfit) => (
            <div key={outfit.title} className="border border-line bg-canvas p-5 space-y-3">
              <div className="h-32 overflow-hidden border border-line">
                <GeometricSwatchTile pattern={outfit.pattern} palette={outfit.palette} scale={0.8} />
              </div>
              <p className="text-xs text-ink-subtle">{outfit.occasion}</p>
              <h3 className="font-display text-lg font-semibold text-ink">{outfit.title}</h3>
              <ul className="space-y-1 text-xs text-ink">
                {outfit.items.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
              <p className="text-xs text-ink-muted border-t border-line pt-2.5">{outfit.note}</p>
            </div>
          ))}
        </div>

        <div className="border-t border-line pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-ink-subtle">
            Xem trực tiếp toàn bộ bộ sưu tập Patterns of Life tại hệ thống cửa hàng Canifa toàn quốc.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-ink text-white text-sm font-medium hover:bg-brand transition-colors cursor-pointer whitespace-nowrap"
          >
            Quay lại thẻ kết quả
          </button>
        </div>
      </div>
    </div>
  );
}
