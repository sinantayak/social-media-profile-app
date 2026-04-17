'use client';

import React, { useState, useTransition } from 'react';
import { toggleFollowUser } from '@/lib/api';

interface Props {
  userId: string;
  initialFollowing?: boolean;
}

export default function FollowButton({ userId, initialFollowing = false }: Props) {
  const [isFollowing, setIsFollowing] = useState(initialFollowing);
  const [isPending] = useTransition();

  const handleFollowToggle = async () => {
    setIsFollowing((prev) => !prev);
    try {
      await toggleFollowUser(userId);
    } catch (e) {
       console.error("Takip islemi basarisiz oldu:", e);
       setIsFollowing((prev) => !prev);
    }
  };

  return (
    <button 
      onClick={handleFollowToggle}
      disabled={isPending}
      className={`px-4 sm:px-8 py-2 sm:py-2.5 text-sm sm:text-base font-bold rounded-full active:scale-95 transition-all whitespace-nowrap ${
        isFollowing 
          ? 'bg-surface-container-highest text-on-surface hover:bg-surface-variant/80' 
          : 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm'
      }`}
    >
      {isFollowing ? 'Takibi Bırak' : 'Takip Et'}
    </button>
  );
}
