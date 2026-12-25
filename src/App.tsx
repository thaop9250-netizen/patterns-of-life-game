import { useEffect, useMemo, useState } from 'react';
import { Menu, X } from 'lucide-react';
import {
  calculateBranchResult,
  GAME_STEPS,
  SavedResultRecord,
} from './data/campaign';
import { LandingView } from './components/LandingView';
import { GamePlayView } from './components/GamePlayView';
import { ResultView } from './components/ResultView';
import {
  BranchesGuideView,
  CollectionView,
  LookbookModal,
  PatternStudioView,
} from './components/ExploreViews';
import { playTone } from './utils/sound';

type AppView = 'landing' | 'play' | 'result' | 'patterns' | 'branches' | 'collection';

const STORAGE_KEY = 'canifa_patterns_of_life_records_v1';

function loadSavedRecords(): SavedResultRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [view, setView] = useState<AppView>('landing');
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [playerName, setPlayerName] = useState('');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [savedRecords, setSavedRecords] = useState<SavedResultRecord[]>(() => loadSavedRecords());
  const [lastSavedId, setLastSavedId] = useState<string | null>(null);
  const [showLookbookModal, setShowLookbookModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedRecords));
    } catch {
      // ignore storage quota errors
    }
  }, [savedRecords]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view]);

  const resultData = useMemo(() => calculateBranchResult(answers), [answers]);

  const navigate = (nextView: AppView) => {
    setView(nextView);
    setMobileMenuOpen(false);
  };

  const handleStartQuiz = () => {
    setAnswers({});
    setCurrentStepIndex(0);
    setLastSavedId(null);
    setView('play');
    setMobileMenuOpen(false);
    playTone('step', soundEnabled);
  };

  const handleSelectOption = (stepNumber: number, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [stepNumber]: optionId }));
    setLastSavedId(null);
    playTone('select', soundEnabled);
  };

  const handleNextStep = () => {
    if (currentStepIndex < GAME_STEPS.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
      playTone('step', soundEnabled);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setView('result');
      playTone('reveal', soundEnabled);
    }
  };

  const handleBackStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setView('landing');
    }
  };

  const handleSaveToCollection = () => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const now = new Date();
    const dateStr = now.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
    const newRecord: SavedResultRecord = {
      id,
      playerName: playerName.trim() || `Thành viên #${savedRecords.length + 1}`,
      createdAt: dateStr,
      branchId: resultData.branchId,
      answers: { ...answers },
      scores: resultData.scores,
    };
    setSavedRecords((prev) => [newRecord, ...prev]);
    setLastSavedId(id);
    playTone('step', soundEnabled);
  };

  const handleDeleteRecord = (id: string) => {
    setSavedRecords((prev) => prev.filter((r) => r.id !== id));
    if (lastSavedId === id) {
      setLastSavedId(null);
    }
  };

  const navItems: { id: AppView; label: string }[] = [
    { id: 'play', label: 'Trải nghiệm' },
    { id: 'patterns', label: 'Họa tiết' },
    { id: 'branches', label: '3 Nhánh nhịp' },
    { id: 'collection', label: 'Bộ sưu tập' },
  ];

  const isSavedCurrent = lastSavedId !== null && savedRecords.some((r) => r.id === lastSavedId);

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-brand text-white border-b border-brand-hover">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Official CANIFA logo */}
          <button
            type="button"
            onClick={() => navigate('landing')}
            className="flex items-center shrink-0 cursor-pointer hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label="CANIFA — Về trang chủ Patterns of Life"
          >
            <img
              src="/assets/aistudio/logo-canifa-png_2c6fb7f2.png"
              alt="CANIFA"
              className="h-14 w-auto object-contain block"
              referrerPolicy="no-referrer"
            />
          </button>

          {/* Zone 2: 4 clean single-line nav links */}
          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-white/85"
            aria-label="Điều hướng chính"
          >
            {navItems.map((item) => {
              const active =
                view === item.id || (item.id === 'play' && view === 'result');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    item.id === 'play' && view === 'landing'
                      ? handleStartQuiz()
                      : navigate(item.id)
                  }
                  className={`whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 transition-colors ${
                    active
                      ? 'text-white border-white font-semibold'
                      : 'border-transparent hover:text-white hover:border-white/50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action + mobile menu button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleStartQuiz}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-bold text-brand bg-white hover:bg-brand-soft transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {view === 'play' || view === 'result' ? 'Chơi lại' : 'Bắt đầu ngay'}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden p-2 text-white hover:bg-brand-hover transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/20 bg-brand-hover px-6 py-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  item.id === 'play' && view === 'landing'
                    ? handleStartQuiz()
                    : navigate(item.id)
                }
                className="block w-full text-left py-2.5 text-sm font-medium text-white border-b border-white/15 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={handleStartQuiz}
              className="mt-2 w-full py-3 bg-white text-brand text-sm font-bold cursor-pointer"
            >
              {view === 'play' || view === 'result' ? 'Chơi lại' : 'Bắt đầu ngay'}
            </button>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {view === 'landing' && (
          <LandingView
            onStart={handleStartQuiz}
            onExplorePatterns={() => navigate('patterns')}
            onViewBranches={() => navigate('branches')}
            savedCount={savedRecords.length}
            onViewCollection={() => navigate('collection')}
          />
        )}

        {view === 'play' && (
          <GamePlayView
            currentStepIndex={currentStepIndex}
            answers={answers}
            onSelectOption={handleSelectOption}
            onNext={handleNextStep}
            onBack={handleBackStep}
            onRestart={handleStartQuiz}
            soundEnabled={soundEnabled}
            onToggleSound={() => setSoundEnabled((s) => !s)}
          />
        )}

        {view === 'result' && (
          <ResultView
            branchId={resultData.branchId}
            answers={answers}
            scores={resultData.scores}
            percentages={resultData.percentages}
            playerName={playerName}
            onChangePlayerName={(name) => {
              setPlayerName(name);
              setLastSavedId(null);
            }}
            onSaveToCollection={handleSaveToCollection}
            isSaved={isSavedCurrent}
            onRestart={handleStartQuiz}
            onOpenLookbook={() => setShowLookbookModal(true)}
            onViewCollection={() => navigate('collection')}
          />
        )}

        {view === 'patterns' && <PatternStudioView onStartQuiz={handleStartQuiz} />}

        {view === 'branches' && <BranchesGuideView onStartQuiz={handleStartQuiz} />}

        {view === 'collection' && (
          <CollectionView
            records={savedRecords}
            onDelete={handleDeleteRecord}
            onStartQuiz={handleStartQuiz}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t-2 border-brand bg-surface-muted mt-auto">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-ink-subtle">
          <div className="space-y-1">
            <p className="font-display text-sm font-bold text-brand">
              Patterns of Life | Canifa by Lê Hà (Thu Đông 2026)
            </p>
            <p>Giữ nhịp sống riêng, nới khung quen để chung nhà thêm trọn vẹn</p>
            <p>Sản phẩm phục vụ mục đích học tập, thực hiện bởi sinh viên trường Khoa học liên ngành và Nghệ thuật, Đại học Quốc gia Hà Nội</p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => navigate('patterns')}
              className="hover:text-ink transition-colors cursor-pointer whitespace-nowrap"
            >
              Thư viện họa tiết
            </button>
            <button
              type="button"
              onClick={() => navigate('branches')}
              className="hover:text-ink transition-colors cursor-pointer whitespace-nowrap"
            >
              3 nhánh nhịp sống
            </button>
            <button
              type="button"
              onClick={() => navigate('collection')}
              className="hover:text-ink transition-colors cursor-pointer whitespace-nowrap"
            >
              Bộ sưu tập ({savedRecords.length})
            </button>
          </div>
        </div>
      </footer>

      {showLookbookModal && (
        <LookbookModal
          branchId={resultData.branchId}
          onClose={() => setShowLookbookModal(false)}
        />
      )}
    </div>
  );
}
