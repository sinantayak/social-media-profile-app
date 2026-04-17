import { UserStats } from '@/types';

interface Props {
  stats: UserStats;
}

export default function StatsBlock({ stats }: Props) {
  return (
    <div className="flex flex-wrap gap-6 sm:gap-8 md:gap-10 pt-4">
      <div className="flex flex-col">
        <span className="text-lg sm:text-xl md:text-2xl font-bold text-on-surface">
          {stats.followerCount > 10000 ? (stats.followerCount / 1000).toFixed(1) + 'K' : stats.followerCount}
        </span>
        <span className="text-[9px] sm:text-[10px] md:text-xs uppercase tracking-[0.1em] sm:tracking-[0.15em] font-bold text-on-surface-variant">Takipçi</span>
      </div>
      <div className="flex flex-col">
        <span className="text-lg sm:text-xl md:text-2xl font-bold text-on-surface">{stats.followingCount}</span>
        <span className="text-[9px] sm:text-[10px] md:text-xs uppercase tracking-[0.1em] sm:tracking-[0.15em] font-bold text-on-surface-variant">Takip Edilen</span>
      </div>
      <div className="flex flex-col">
        <span className="text-lg sm:text-xl md:text-2xl font-bold text-on-surface">{stats.postCount}</span>
        <span className="text-[9px] sm:text-[10px] md:text-xs uppercase tracking-[0.1em] sm:tracking-[0.15em] font-bold text-on-surface-variant">Gönderi</span>
      </div>
    </div>
  );
}
