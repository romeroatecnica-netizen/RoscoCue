import React from 'react';

interface AdSlotProps {
  slotId: string;
  label: string;
  minHeightClass?: string;
}

export const AdSlot: React.FC<AdSlotProps> = ({
  slotId,
  label,
  minHeightClass = 'min-h-[112px]',
}) => {
  return (
    <aside
      aria-label={label}
      className={`no-print mx-auto my-8 w-full max-w-6xl px-4 sm:px-6`}
    >
      {/* Media.net Ad Slot Container ({slotId}) — Replace inner placeholder with your Media.net mnet_adtag script when deploying */}
      <div
        id={slotId}
        data-ad-provider="media.net"
        className={`flex ${minHeightClass} w-full flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white px-4 py-4 text-center`}
      >
        <span className="text-xs font-medium text-slate-400">
          {label} · Media.net ({slotId})
        </span>
      </div>
    </aside>
  );
};
