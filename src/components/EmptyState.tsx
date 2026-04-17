import React from 'react';

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl bg-surface-container-low p-12 text-center border-2 border-dashed border-outline-variant/10">
      <div className="w-16 h-16 bg-surface-container-highest rounded-full flex items-center justify-center mb-4">
        <span className="material-symbols-outlined text-3xl text-on-surface-variant">auto_awesome_motion</span>
      </div>
      <h4 className="font-bold text-on-surface mb-1">That&apos;s everything</h4>
      <p className="text-sm text-on-surface-variant">
        Tüm güncellemeler burada. Daha sonra tekrar kontrol etmeyi unutmayın.
      </p>
    </div>
  );
}
