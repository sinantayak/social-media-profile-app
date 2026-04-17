import Image from 'next/image';
import { User, UserStats } from '@/types';
import FollowButton from './FollowButton';
import StatsBlock from './StatsBlock';

interface Props {
  user: User;
  stats: UserStats;
}

export default function ProfileHeader({ user, stats }: Props) {
  return (
    <section className="mb-8 md:mb-12">
      <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8">
        <div className="relative group shrink-0">
          <div className="absolute -inset-1 bg-gradient-to-tr from-primary to-secondary rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          <Image
            src={user.avatarUrl}
            alt={`${user.username} avatar`}
            width={160}
            height={160}
            className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-36 md:h-36 lg:w-40 lg:h-40 rounded-full object-cover ring-4 ring-surface"
            priority
          />
        </div>
        <div className="flex-1 space-y-2 w-full min-w-0">
          <div className="flex items-center justify-between gap-3 w-full">
            <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
              <h1 className="text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-on-surface truncate">{user.displayName}</h1>
              {user.isVerified && (
                 <span title="Verified Account" className="material-symbols-outlined text-primary shrink-0 text-xl sm:text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
              )}
            </div>
            <div className="flex shrink-0">
              <FollowButton userId={user.id} />
            </div>
          </div>
          <p className="text-sm sm:text-base text-primary font-medium tracking-wide truncate">@{user.username}</p>
          <p className="text-sm sm:text-base md:text-lg text-on-surface-variant leading-relaxed">
            {user.bio}
          </p>
          <StatsBlock stats={stats} />
        </div>
      </div>
    </section>
  );
}
