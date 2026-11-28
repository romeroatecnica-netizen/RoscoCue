import React, { useRef, useState } from 'react';
import { Download, Trash2, Upload } from 'lucide-react';
import type { UiTranslation } from '../data/i18n';
import type { HistoryRecord, LangCode, SavedStats, VocabNote } from '../types/rosco';
import { exportBackupJson, parseBackupJson } from '../utils/storage';

interface HistoryNotesPanelProps {
  ui: UiTranslation;
  lang: LangCode;
  playerName: string;
  stats: SavedStats;
  history: HistoryRecord[];
  notes: VocabNote[];
  onAddNote: (noteText: string) => void;
  onDeleteNote: (id: string) => void;
  onClearHistory: () => void;
  onRestoreBackup: (data: {
    playerName: string;
    stats: SavedStats;
    history: HistoryRecord[];
    notes: VocabNote[];
  }) => void;
}

export const HistoryNotesPanel: React.FC<HistoryNotesPanelProps> = ({
  ui,
  lang,
  playerName,
  stats,
  history,
  notes,
  onAddNote,
  onDeleteNote,
  onClearHistory,
  onRestoreBackup,
}) => {
  const [activeTab, setActiveTab] = useState<'history' | 'notes' | 'stats'>('history');
  const [noteInput, setNoteInput] = useState('');
  const [backupFeedback, setBackupFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleExport = () => {
    const json = exportBackupJson(playerName, stats, history, notes);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `roscocue-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parseBackupJson(text);
      if (!parsed) {
        setBackupFeedback({ ok: false, msg: ui.importError });
      } else {
        onRestoreBackup({
          playerName: parsed.playerName,
          stats: parsed.stats,
          history: parsed.history,
          notes: parsed.notes,
        });
        setBackupFeedback({ ok: true, msg: ui.importSuccess });
      }
    } catch {
      setBackupFeedback({ ok: false, msg: ui.importError });
    } finally {
      e.target.value = '';
      window.setTimeout(() => setBackupFeedback(null), 4000);
    }
  };

  const handleSubmitNote = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = noteInput.trim();
    if (!trimmed) return;
    onAddNote(trimmed);
    setNoteInput('');
  };

  return (
    <section
      id="progress-panel"
      className="no-print mx-auto my-10 w-full max-w-6xl px-4 sm:px-6"
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Tab Switcher */}
          <div className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setActiveTab('history')}
              className={`whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                activeTab === 'history'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {ui.historyTab} ({history.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('notes')}
              className={`whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                activeTab === 'notes'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {ui.notesTab} ({notes.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('stats')}
              className={`whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                activeTab === 'stats'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {ui.statsTab}
            </button>
          </div>

          {/* Export / Import JSON Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              {ui.exportJson}
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              {ui.importJson}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportChange}
              className="hidden"
            />
          </div>
        </div>

        {backupFeedback && (
          <p
            className={`mt-3 text-xs font-semibold ${
              backupFeedback.ok ? 'text-[#059669]' : 'text-red-600'
            }`}
          >
            {backupFeedback.msg}
          </p>
        )}

        {/* History Tab */}
        {activeTab === 'history' && (
          <div className="mt-5">
            {history.length === 0 ? (
              <p className="py-6 text-sm text-slate-500">{ui.noHistory}</p>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                        <th className="py-2.5 pe-4">{ui.modeLabel}</th>
                        <th className="py-2.5 pe-4">{ui.statCorrect}</th>
                        <th className="py-2.5 pe-4">{ui.statWrong}</th>
                        <th className="py-2.5 pe-4">{ui.statTime}</th>
                        <th className="py-2.5 pe-4">{ui.statStreak}</th>
                        <th className="py-2.5">{ui.compareChallenger}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {history.slice(0, 15).map((item) => (
                        <tr key={item.id} className="text-slate-700">
                          <td className="tabular-nums py-3 pe-4 text-xs font-medium">
                            {item.lang.toUpperCase()} · #{item.seed}
                          </td>
                          <td className="tabular-nums py-3 pe-4 font-semibold text-[#059669]">
                            {item.correct}/{item.total}
                          </td>
                          <td className="tabular-nums py-3 pe-4 text-red-600">{item.wrong}</td>
                          <td className="tabular-nums py-3 pe-4">
                            {item.timeUsed}
                            {ui.secondsShort}
                          </td>
                          <td className="tabular-nums py-3 pe-4">{item.bestStreak}</td>
                          <td className="py-3 text-xs text-slate-600">
                            {item.opponentName
                              ? `${item.opponentName} (${item.opponentScore ?? 0})`
                              : '—'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={onClearHistory}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {ui.clearHistory}
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {/* Notes Tab */}
        {activeTab === 'notes' && (
          <div className="mt-5">
            <form onSubmit={handleSubmitNote} className="flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder={ui.addNotePlaceholder}
                className="min-h-[42px] flex-1 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E40AF] focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-[42px] whitespace-nowrap rounded-lg bg-[#1E40AF] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800"
              >
                {ui.addNoteBtn}
              </button>
            </form>

            {notes.length === 0 ? (
              <p className="py-6 text-sm text-slate-500">{ui.noNotes}</p>
            ) : (
              <ul className="mt-4 divide-y divide-slate-100">
                {notes.map((n) => (
                  <li
                    key={n.id}
                    className="flex items-start justify-between gap-4 py-3 text-sm"
                  >
                    <div>
                      <div className="font-semibold text-slate-900">
                        {n.letter ? `${n.letter} · ${n.word}` : n.word}
                        <span className="ms-2 text-xs font-normal text-slate-400">
                          {n.lang.toUpperCase()}
                        </span>
                      </div>
                      {n.clue && <p className="mt-0.5 text-xs text-slate-600">{n.clue}</p>}
                      {n.note && <p className="mt-0.5 text-xs text-slate-500">{n.note}</p>}
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteNote(n.id)}
                      className="shrink-0 text-xs font-medium text-slate-400 hover:text-red-600"
                      aria-label={ui.deleteBtn}
                    >
                      {ui.deleteBtn}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Stats Tab */}
        {activeTab === 'stats' && (
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
              <div className="text-xs font-medium text-slate-500">{ui.gamesPlayedLabel}</div>
              <div className="tabular-nums mt-1 font-display text-2xl font-bold text-slate-900">
                {stats.gamesPlayed}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
              <div className="text-xs font-medium text-slate-500">{ui.bestScoreLabel}</div>
              <div className="tabular-nums mt-1 font-display text-2xl font-bold text-[#059669]">
                {stats.bestScore}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
              <div className="text-xs font-medium text-slate-500">{ui.bestStreakLabel}</div>
              <div className="tabular-nums mt-1 font-display text-2xl font-bold text-[#1E40AF]">
                {stats.bestStreak}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
              <div className="text-xs font-medium text-slate-500">{ui.challengesWonLabel}</div>
              <div className="tabular-nums mt-1 font-display text-2xl font-bold text-[#D97706]">
                {stats.challengesWon}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
