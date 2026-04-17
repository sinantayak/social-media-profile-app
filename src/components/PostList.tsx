'use client';

import { Post, User } from '@/types';
import { getUserPosts } from '@/lib/api';
import { useState, useRef, useCallback } from 'react';
import Image from 'next/image';
import CommentModal from './CommentModal';

interface Props {
  initialPosts: Post[];
  userId: string;
  user?: User;
  isLikedTab?: boolean;
  isSavedTab?: boolean;
  likedPostsMap?: Record<string, Post>;
  savedPostsMap?: Record<string, Post>;
  onToggleLike?: (post: Post) => void;
  onToggleSave?: (post: Post) => void;
}

const formatTimeAgo = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  const minutes = Math.floor(diffInSeconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (minutes < 1) return 'şimdi';
  if (minutes < 60) return `${minutes}dk`;
  if (hours < 24) return `${hours}sa`;
  if (days < 3) return `${days}g`;
  
  return date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
};

function PostSkeleton() {
  return (
    <div className="group relative rounded-2xl bg-surface-container animate-pulse p-5 sm:p-6 md:p-8 mt-4 sm:mt-6">
      <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-surface-variant shrink-0" />
        <div className="flex flex-col gap-2">
          <div className="h-3 sm:h-4 w-24 sm:w-32 bg-surface-variant rounded-md" />
          <div className="h-2 sm:h-3 w-16 sm:w-20 bg-surface-variant rounded-md" />
        </div>
      </div>
      
      <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-8">
        <div className="h-3 sm:h-4 w-full bg-surface-variant rounded-md" />
        <div className="h-3 sm:h-4 w-5/6 bg-surface-variant rounded-md" />
        <div className="h-3 sm:h-4 w-4/6 bg-surface-variant rounded-md" />
      </div>
      
      <div className="relative w-full h-48 sm:h-64 md:h-96 rounded-lg bg-surface-variant mb-4 sm:mb-8" />
      
      <div className="flex items-center gap-4 sm:gap-6">
        <div className="h-5 sm:h-6 w-10 sm:w-12 bg-surface-variant rounded-md" />
        <div className="h-5 sm:h-6 w-10 sm:w-12 bg-surface-variant rounded-md" />
        <div className="h-5 sm:h-6 w-5 sm:w-6 ml-auto bg-surface-variant rounded-full" />
      </div>
    </div>
  );
}

export default function PostList({ initialPosts, userId, user, isLikedTab, isSavedTab, likedPostsMap, savedPostsMap, onToggleLike, onToggleSave }: Props) {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState((isLikedTab || isSavedTab) ? false : initialPosts.length === 10);
  const [localLikedPosts, setLocalLikedPosts] = useState<Record<string, boolean>>({});
  const [localSavedPosts, setLocalSavedPosts] = useState<Record<string, boolean>>({});
  const [animatingPostId, setAnimatingPostId] = useState<string | null>(null);
  const [selectedPostForComments, setSelectedPostForComments] = useState<Post | null>(null);

  // Use either the propagated map, or the local state if missing
  const isPostLiked = (postId: string) => likedPostsMap ? !!likedPostsMap[postId] : localLikedPosts[postId];
  const isPostSaved = (postId: string) => savedPostsMap ? !!savedPostsMap[postId] : localSavedPosts[postId];
  
  const observerRef = useRef<IntersectionObserver | null>(null);

  const handleLikeToggle = (post: Post) => {
    const postId = post.id;
    const isLiking = !isPostLiked(postId);
    
    if (isLiking) {
      triggerHeartAnimation(postId);
    }
    
    if (likedPostsMap && onToggleLike) {
      onToggleLike(post);
    } else {
      setLocalLikedPosts((prev) => ({
        ...prev,
        [postId]: isLiking,
      }));
    }
  };

  const handleSaveToggle = (post: Post) => {
    const postId = post.id;
    if (savedPostsMap && onToggleSave) {
      onToggleSave(post);
    } else {
      setLocalSavedPosts((prev) => ({
        ...prev,
        [postId]: !isPostSaved(postId),
      }));
    }
  };

  const handleDoubleClick = (post: Post) => {
    const postId = post.id;
    const isLiking = !isPostLiked(postId);
    
    if (isLiking) {
      triggerHeartAnimation(postId);
    }
    
    if (likedPostsMap && onToggleLike) {
      onToggleLike(post);
    } else {
      setLocalLikedPosts((prev) => ({
        ...prev,
        [postId]: !prev[postId],
      }));
    }
  };

  const triggerHeartAnimation = (postId: string) => {
    setAnimatingPostId(postId);
    setTimeout(() => setAnimatingPostId(null), 600); // 600ms sonra animasyonu kaldır
  };
  
  const loadMorePosts = useCallback(async () => {
    if (loading || !hasMore) return;
    
    setLoading(true);
    try {
      const nextPage = page + 1;
      const nextPosts = await getUserPosts(userId, nextPage, 10);
      
      if (nextPosts.length > 0) {
        setPosts((prev) => [...prev, ...nextPosts]);
        setPage(nextPage);
      } else {
        setHasMore(false);
      }
    } catch (e) {
      console.error("Gonderiler yuklenemedi:", e);
    } finally {
      setLoading(false);
    }
  }, [loading, hasMore, page, userId]);

  const lastPostRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (loading) return;
      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          loadMorePosts();
        }
      });

      if (node) observerRef.current.observe(node);
    },
    [loading, hasMore, loadMorePosts]
  );

  if (posts.length === 0) {
    return (
      <div className="py-20 flex flex-col items-center justify-center text-on-surface-variant">
        <span className="material-symbols-outlined text-4xl mb-4 opacity-50">hourglass_empty</span>
        <p className="text-xl font-medium">Henüz bir gönderi yok.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {posts.map((post, index) => {
        const isLastPost = posts.length === index + 1;
        
        return (
          <article 
            key={post.id} 
            ref={isLastPost ? lastPostRef : null}
            onDoubleClick={() => handleDoubleClick(post)}
            className="group relative rounded-2xl bg-surface-container hover:bg-surface-container-low transition-all duration-300 p-5 sm:p-6 md:p-8 select-none sm:select-auto overflow-hidden"
          >
            {/* Animasyon Kalbi (Sadece çift tıklandığında veya beğenildiğinde ortaya çıkar) */}
            {animatingPostId === post.id && (
              <div className="absolute inset-0 z-50 flex items-center justify-center pointer-events-none">
                <span 
                  className="material-symbols-outlined text-red-500 animate-[ping_0.6s_ease-out_forwards]"
                  style={{ fontVariationSettings: "'FILL' 1", fontSize: '120px' }}
                >
                  favorite
                </span>
              </div>
            )}

            <div className="flex items-start justify-between mb-4 sm:mb-6">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden bg-surface-variant shrink-0 ring-2 ring-primary/10">
                  <Image 
                    src={user?.avatarUrl || `/avatar.png`} 
                    alt={user?.displayName || "Kullanıcı"} 
                    fill 
                    className="object-cover" 
                  />
                </div>
                <div className="flex flex-col">
                  <h3 className="text-sm sm:text-base font-bold text-on-surface leading-tight">
                    {user?.displayName || "Misafir Kullanıcı"}
                  </h3>
                  <span className="text-xs sm:text-sm font-medium text-on-surface-variant">
                    @{user?.username || "misafir"}
                  </span>
                </div>
              </div>
              <span className="text-[10px] sm:text-sm font-medium text-on-surface-variant shrink-0 mt-1">
                {formatTimeAgo(post.createdAt)}
              </span>
            </div>
            
            <p className="text-on-surface-variant text-[15px] sm:text-base md:text-lg leading-relaxed mb-4 sm:mb-8 whitespace-pre-wrap">{post.content}</p>
            
            {post.imageUrl && (
              <div className="relative w-full h-48 sm:h-64 md:h-96 rounded-lg overflow-hidden mb-4 sm:mb-8 ">
                <Image 
                  src={post.imageUrl} 
                  alt="Post attachment" 
                  fill 
                  className="object-cover transition-transform duration-500 group-hover:scale-105" 
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
            )}
            
            <div className="flex items-center gap-4 sm:gap-6 mt-4 sm:mt-8">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  handleLikeToggle(post);
                }}
                className={`flex items-center gap-2 group/icon cursor-pointer transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full p-1 -ml-1 ${
                  isPostLiked(post.id) ? 'text-red-500' : 'text-on-surface-variant hover:text-primary'
                }`}
                aria-label={isPostLiked(post.id) ? 'Beğeniyi geri al' : 'Beğen'}
              >
                <span 
                  className={`material-symbols-outlined text-xl transition-transform active:scale-75`}
                  style={isPostLiked(post.id) ? { fontVariationSettings: "'FILL' 1" } : {}}
                >
                  favorite
                </span>
                <span className="text-sm font-medium">{post.likeCount + (isPostLiked(post.id) ? 1 : 0)}</span>
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedPostForComments(post);
                }}
                className="flex items-center gap-2 group/icon cursor-pointer hover:text-secondary text-on-surface-variant transition-colors outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-full p-1 -ml-1"
              >
                <span className="material-symbols-outlined text-xl">chat_bubble</span>
                <span className="text-sm font-medium">{post.commentCount}</span>
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  handleSaveToggle(post);
                }}
                className={`flex items-center gap-2 ml-auto group/icon cursor-pointer transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full p-1 -mr-1 ${
                  isPostSaved(post.id) ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
                }`}
                aria-label={isPostSaved(post.id) ? 'Kaydetmeyi geri al' : 'Kaydet'}
              >
                <span 
                  className={`material-symbols-outlined text-xl transition-transform active:scale-75`}
                  style={isPostSaved(post.id) ? { fontVariationSettings: "'FILL' 1" } : {}}
                >
                  bookmark
                </span>
              </button>
            </div>
          </article>
        );
      })}
      
      {loading && (
        <div className="flex flex-col space-y-6 mb-8">
          <PostSkeleton />
        </div>
      )}

      {/* Yorum Modalı */}
      {selectedPostForComments && (
        <CommentModal 
          post={selectedPostForComments}
          user={user}
          onClose={() => setSelectedPostForComments(null)}
        />
      )}
    </div>
  );
}
