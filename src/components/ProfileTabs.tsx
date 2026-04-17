'use client';

import { useState } from 'react';
import PostList from './PostList';
import { Post, User } from '@/types';

interface Props {
  initialPosts: Post[];
  userId: string;
  user: User;
}

export default function ProfileTabs({ initialPosts, userId, user }: Props) {
  const [activeTab, setActiveTab] = useState('feed');
  const [likedPostsMap, setLikedPostsMap] = useState<Record<string, Post>>({});
  const [savedPostsMap, setSavedPostsMap] = useState<Record<string, Post>>({});

  const handleToggleLike = (post: Post) => {
    setLikedPostsMap((prev) => {
      const newMap = { ...prev };
      if (newMap[post.id]) {
        delete newMap[post.id];
      } else {
        newMap[post.id] = post;
      }
      return newMap;
    });
  };

  const handleToggleSave = (post: Post) => {
    setSavedPostsMap((prev) => {
      const newMap = { ...prev };
      if (newMap[post.id]) {
        delete newMap[post.id];
      } else {
        newMap[post.id] = post;
      }
      return newMap;
    });
  };

  const tabs = [
    { id: 'feed', label: 'Gönderiler' },
    { id: 'saved', label: 'Kaydedilenler' },
    { id: 'liked', label: 'Beğenilenler' },
  ];

  return (
    <>
      {/* Tabs Navigation */}
      <div className="flex gap-8 mb-8 overflow-x-auto scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`pb-4 font-semibold transition-all whitespace-nowrap ${
              activeTab === tab.id
                ? 'text-on-surface border-b-2 border-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex flex-col gap-6 w-full">
        {activeTab === 'feed' ? (
          initialPosts.length > 0 ? (
            <PostList 
              key="feed-posts"
              initialPosts={initialPosts} 
              userId={userId} 
              user={user} 
              likedPostsMap={likedPostsMap}
              onToggleLike={handleToggleLike}
              savedPostsMap={savedPostsMap}
              onToggleSave={handleToggleSave}
            />
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl bg-surface-container-low p-12 text-center border-2 border-dashed border-outline-variant/10">
              <div className="w-16 h-16 bg-surface-container-highest rounded-full flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-3xl text-on-surface-variant">hourglass_empty</span>
              </div>
              <h4 className="font-bold text-on-surface mb-1">Henüz Paylaşım Yok</h4>
              <p className="text-sm text-on-surface-variant">
                Kullanıcı henüz hiçbir şey paylaşmadı.
              </p>
            </div>
          )
        ) : activeTab === 'liked' && Object.values(likedPostsMap).length > 0 ? (
          <PostList 
            key="liked-posts"
            initialPosts={Object.values(likedPostsMap)} 
            userId={userId} 
            user={user} 
            likedPostsMap={likedPostsMap}
            onToggleLike={handleToggleLike}
            savedPostsMap={savedPostsMap}
            onToggleSave={handleToggleSave}
            isLikedTab={true}
          />
        ) : activeTab === 'saved' && Object.values(savedPostsMap).length > 0 ? (
          <PostList 
            key="saved-posts"
            initialPosts={Object.values(savedPostsMap)} 
            userId={userId} 
            user={user} 
            likedPostsMap={likedPostsMap}
            onToggleLike={handleToggleLike}
            savedPostsMap={savedPostsMap}
            onToggleSave={handleToggleSave}
            isSavedTab={true}
          />
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl bg-surface-container-low p-12 text-center border-2 border-dashed border-outline-variant/10">
            <div className="w-16 h-16 bg-surface-container-highest rounded-full flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-3xl text-on-surface-variant">
                {activeTab === 'saved' && 'bookmark'}
                {activeTab === 'liked' && 'favorite'}
              </span>
            </div>
            <h4 className="font-bold text-on-surface mb-1">
              {activeTab === 'saved' && 'Kaydedilen Gönderi Yok'}
              {activeTab === 'liked' && 'Beğenilen Gönderi Yok'}
            </h4>
            <p className="text-sm text-on-surface-variant">
              {activeTab === 'saved' && 'Kullanıcının kaydettiği gönderiler burada listelenecek.'}
              {activeTab === 'liked' && 'Kullanıcının beğendiği gönderiler burada listelenecek.'}
            </p>
          </div>
        )}
      </div>
    </>
  );
}
