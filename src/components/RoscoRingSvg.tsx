import React from 'react';
import type { ChallengePayload, GamePhase, RoscoLetterNode } from '../types/rosco';

interface RoscoRingSvgProps {
  nodes: RoscoLetterNode[];
  activeIndex: number;
  phase: GamePhase;
  timeLeft: number;
  correctCount: number;
  wrongCount: number;
  challenge: ChallengePayload | null;
  clueModeLabel: string;
  targetLabel: string;
  secondsShort: string;
  onSelectLetter: (index: number) => void;
}

export const RoscoRingSvg: React.FC<RoscoRingSvgProps> = ({
  nodes,
  activeIndex,
  phase,
  timeLeft,
  correctCount,
  wrongCount,
  challenge,
  clueModeLabel,
  targetLabel,
  secondsShort,
  onSelectLetter,
}) => {
  const total = nodes.length || 1;
  const cx = 280;
  const cy = 280;
  const ringRadius = 224;
  const nodeRadius = total > 24 ? 19.5 : 21.5;
  const innerRadius = 152;
  const innerCircumference = 2 * Math.PI * innerRadius;
  const progressRatio = Math.min(1, correctCount / total);
  const progressDash = progressRatio * innerCircumference;

  const activeNode = nodes[activeIndex] ?? nodes[0];

  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const challengeAngleRad =
    challenge && total > 0
      ? -Math.PI / 2 + (Math.min(challenge.score, total) / total) * (Math.PI * 2)
      : null;
  const challengeMarkX =
    challengeAngleRad !== null ? cx + innerRadius * Math.cos(challengeAngleRad) : 0;
  const challengeMarkY =
    challengeAngleRad !== null ? cy + innerRadius * Math.sin(challengeAngleRad) : 0;

  const isLowTime = phase === 'PLAYING' && timeLeft <= 20;

  return (
    <div className="relative mx-auto w-full max-w-[490px] select-none">
      <svg
        viewBox="0 0 560 560"
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label="Word Wheel Rosco"
      >
        <defs>
          <radialGradient id="studioHubGrad" cx="50%" cy="35%" r="68%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#F1F5F9" />
          </radialGradient>
        </defs>

        {/* Subtle outer stadium ring */}
        <circle
          cx={cx}
          cy={cy}
          r={ringRadius}
          fill="none"
          stroke="#E2E8F0"
          strokeWidth="3"
        />
        <circle
          cx={cx}
          cy={cy}
          r={ringRadius + 28}
          fill="none"
          stroke="#CBD5E1"
          strokeOpacity="0.65"
          strokeWidth="1"
          strokeDasharray="4 6"
        />

        {/* Inner progress track */}
        <circle
          cx={cx}
          cy={cy}
          r={innerRadius}
          fill="url(#studioHubGrad)"
          stroke="#E2E8F0"
          strokeWidth="10"
        />

        {/* Emerald progress arc */}
        {correctCount > 0 && (
          <circle
            cx={cx}
            cy={cy}
            r={innerRadius}
            fill="none"
            stroke="#10B981"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={`${progressDash} ${innerCircumference}`}
            transform={`rotate(-90 ${cx} ${cy})`}
            className="transition-all duration-300"
          />
        )}

        {/* Challenger target marker */}
        {challenge && challengeAngleRad !== null && (
          <circle
            cx={challengeMarkX}
            cy={challengeMarkY}
            r="8"
            fill="#F59E0B"
            stroke="#FFFFFF"
            strokeWidth="2.5"
          />
        )}

        {/* Center Hub Info */}
        <g textAnchor="middle">
          {activeNode && (
            <>
              <text
                x={cx}
                y={cy - 68}
                fill="#475569"
                fontSize="13"
                fontWeight="700"
                letterSpacing="0.03em"
              >
                {clueModeLabel}
              </text>
              <text
                x={cx}
                y={cy - 8}
                fill={phase === 'SUMMARY' ? '#059669' : '#0F172A'}
                fontSize="58"
                fontWeight="800"
                fontFamily="Outfit, sans-serif"
              >
                {phase === 'SUMMARY' ? `${correctCount}/${total}` : activeNode.letter}
              </text>
            </>
          )}

          {/* Live Timer */}
          <text
            x={cx}
            y={cy + 38}
            fill={isLowTime ? '#DC2626' : '#1E293B'}
            fontSize="30"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            {formatTime(timeLeft)}
          </text>

          {/* Compact Score Line */}
          <text
            x={cx}
            y={cy + 66}
            fill="#64748B"
            fontSize="13"
            fontWeight="600"
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            {`${correctCount} ✓  ·  ${wrongCount} ✕  ·  ${total - correctCount - wrongCount} ○`}
          </text>

          {/* Active Challenge Benchmark */}
          {challenge && (
            <text
              x={cx}
              y={cy + 92}
              fill="#B45309"
              fontSize="12.5"
              fontWeight="700"
              style={{ fontVariantNumeric: 'tabular-nums' }}
            >
              {`${targetLabel}: ${challenge.score}/${total} · ${challenge.time}${secondsShort}`}
            </text>
          )}
        </g>

        {/* Letter Nodes */}
        {nodes.map((node, idx) => {
          const angle = -Math.PI / 2 + (idx / total) * Math.PI * 2;
          const x = cx + ringRadius * Math.cos(angle);
          const y = cy + ringRadius * Math.sin(angle);
          const isActive = idx === activeIndex && phase !== 'SUMMARY';

          let fill = '#FFFFFF';
          let stroke = '#CBD5E1';
          let textColor = '#0F172A';
          let strokeWidth = 2;

          if (node.status === 'correct') {
            fill = '#10B981';
            stroke = '#059669';
            textColor = '#FFFFFF';
          } else if (node.status === 'wrong') {
            fill = '#EF4444';
            stroke = '#DC2626';
            textColor = '#FFFFFF';
          } else if (node.status === 'passed') {
            fill = '#F59E0B';
            stroke = '#D97706';
            textColor = '#451A03';
          }

          if (isActive) {
            if (node.status === 'pending' || node.status === 'passed') {
              fill = '#2563EB';
              stroke = '#1D4ED8';
              textColor = '#FFFFFF';
            }
            strokeWidth = 3;
          }

          const r = isActive ? nodeRadius + 4.5 : nodeRadius;
          const isClickable =
            phase === 'SUMMARY' ||
            (phase === 'PLAYING' && (node.status === 'pending' || node.status === 'passed'));

          return (
            <g
              key={`${node.letter}-${idx}`}
              onClick={() => {
                if (isClickable) onSelectLetter(idx);
              }}
              role={isClickable ? 'button' : undefined}
              tabIndex={isClickable ? 0 : undefined}
              aria-label={`${node.letter} (${node.status})`}
              onKeyDown={(e) => {
                if (isClickable && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  onSelectLetter(idx);
                }
              }}
              className={isClickable ? 'cursor-pointer' : 'cursor-default'}
            >
              {isActive && (
                <circle
                  cx={x}
                  cy={y}
                  r={r + 5.5}
                  fill="none"
                  stroke="#60A5FA"
                  strokeOpacity="0.7"
                  strokeWidth="2.5"
                />
              )}
              <circle
                cx={x}
                cy={y}
                r={r}
                fill={fill}
                stroke={stroke}
                strokeWidth={strokeWidth}
                className="transition-all duration-150"
              />
              <text
                x={x}
                y={y + 5.5}
                textAnchor="middle"
                fill={textColor}
                fontSize={isActive ? '16' : '14'}
                fontWeight="700"
                fontFamily="Outfit, sans-serif"
              >
                {node.letter}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
