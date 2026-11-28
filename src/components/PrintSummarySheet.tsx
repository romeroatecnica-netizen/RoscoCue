import React from 'react';
import type { UiTranslation } from '../data/i18n';
import type { ChallengePayload, RoscoLetterNode, TopicId } from '../types/rosco';

interface PrintSummarySheetProps {
  ui: UiTranslation;
  nodes: RoscoLetterNode[];
  topic: TopicId;
  correctCount: number;
  wrongCount: number;
  timeUsed: number;
  bestStreak: number;
  challenge: ChallengePayload | null;
}

export const PrintSummarySheet: React.FC<PrintSummarySheetProps> = ({
  ui,
  nodes,
  topic,
  correctCount,
  wrongCount,
  timeUsed,
  bestStreak,
  challenge,
}) => {
  return (
    <div className="print-only p-4 text-slate-900">
      <div className="border-b border-slate-300 pb-3">
        <h1 className="font-display text-2xl font-bold">{ui.printSheetTitle}</h1>
        <p className="mt-1 text-xs text-slate-600">
          {ui.topics[topic]} · {ui.statCorrect}: {correctCount}/{nodes.length} · {ui.statWrong}:{' '}
          {wrongCount} · {ui.statTime}: {timeUsed}
          {ui.secondsShort} · {ui.statStreak}: {bestStreak}
          {challenge ? ` · ${ui.compareChallenger}: ${challenge.name} (${challenge.score})` : ''}
        </p>
      </div>

      <table className="mt-4 w-full border-collapse text-left text-xs">
        <thead>
          <tr className="border-b border-slate-300 text-slate-600">
            <th className="py-1.5 pe-2">#</th>
            <th className="py-1.5 pe-2">{ui.modeLabel}</th>
            <th className="py-1.5 pe-3">Clue</th>
            <th className="py-1.5 pe-2">{ui.reviewYourAnswer}</th>
            <th className="py-1.5">{ui.reviewCorrectAnswer}</th>
          </tr>
        </thead>
        <tbody>
          {nodes.map((n) => (
            <tr key={`${n.letter}-${n.index}`} className="print-break-inside-avoid border-b border-slate-200">
              <td className="py-1.5 pe-2 font-bold">{n.letter}</td>
              <td className="py-1.5 pe-2 text-slate-600">
                {n.mode === 'starts' ? ui.clueStartsBadge : ui.clueContainsBadge}
              </td>
              <td className="py-1.5 pe-3">{n.clue}</td>
              <td className="py-1.5 pe-2">{n.userAnswer || '—'}</td>
              <td className="py-1.5 font-semibold">{n.answer}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="mt-4 text-[11px] text-slate-500">{ui.printGeneratedBy}</p>
    </div>
  );
};
