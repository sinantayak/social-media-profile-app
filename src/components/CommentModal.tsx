'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Post, User, Comment } from '@/types';

interface Props {
  post: Post;
  user?: User;
  onClose: () => void;
}

const formatTimeAgo = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  if (diffInSeconds < 60) return 'şimdi';
  const minutes = Math.floor(diffInSeconds / 60);
  if (minutes < 60) return `${minutes}d`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}sa`;
  return date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' });
};

export default function CommentModal({ post, user, onClose }: Props) {
  const [commentText, setCommentText] = useState('');
  const [myComments, setMyComments] = useState<Comment[]>([]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleSend = () => {
    if (!commentText.trim()) return;
    const newComment: Comment = {
      id: Date.now().toString(),
      content: commentText,
      createdAt: new Date().toISOString()
    };
    setMyComments((prev) => [...prev, newComment]);
    setCommentText('');
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200"
      onClick={handleBackdropClick}
    >
      <div className="bg-surface-container w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 px-6">
          <h3 className="text-xl font-bold text-on-surface">Yanıtla</h3>
          <button 
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-surface-variant/50 hover:bg-surface-variant text-on-surface-variant transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Scrollable Content: Original Post & Comments */}
        <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          {/* Original Post */}
          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="relative w-12 h-12 rounded-full overflow-hidden bg-surface-variant shrink-0 ring-2 ring-primary/10 z-10">
                <Image 
                  src={user?.avatarUrl || '/avatar.png'} 
                  alt="Post Author" 
                  fill 
                  className="object-cover" 
                />
              </div>
              {/* Connecting Line (if preferred, to show reply thread) */}
              <div className="w-0.5 bg-outline-variant/30 dark:bg-surface-variant flex-1 mt-2 mb-[-24px] rounded-full"></div>
            </div>
            
            <div className="flex-1 pb-6 min-w-0">
              <div className="flex flex-wrap items-center gap-x-1.5 sm:gap-x-2 gap-y-0.5 mb-2">
                <div className="flex items-center gap-1 min-w-0 max-w-[80%]">
                  <h3 className="font-bold text-sm sm:text-base text-on-surface truncate">{user?.displayName || "Kullanıcı"}</h3>
                  {user?.isVerified && (
                    <span className="material-symbols-outlined text-primary shrink-0 text-[16px] sm:text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                  )}
                </div>
                <div className="flex items-center gap-1 shrink-0 text-xs sm:text-sm text-on-surface-variant">
                  <span className="truncate max-w-[120px] sm:max-w-none">@{user?.username || "kullanici"}</span>
                  <span>·</span>
                  <span>{formatTimeAgo(post.createdAt)}</span>
                </div>
              </div>
              
              <p className="text-on-surface text-sm sm:text-base mb-4 whitespace-pre-wrap leading-relaxed">{post.content}</p>
              
              {post.imageUrl && (
                <div className="relative w-full h-64 rounded-2xl overflow-hidden border border-outline-variant/10 dark:border-surface-variant">
                  <Image 
                    src={post.imageUrl} 
                    alt="Post Image" 
                    fill 
                    className="object-cover"
                  />
                </div>
              )}
            </div>
          </div>

          {/* User's sent comments go here */}
          {myComments.length > 0 && (
            <div className="mt-4 space-y-6">
              {myComments.map(comment => (
                <div key={comment.id} className="flex gap-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden bg-surface-variant shrink-0 ring-2 ring-primary/10">
                    {/* Assuming current user is replying, use same avatar for now */}
                    <Image src={user?.avatarUrl || '/avatar.png'} alt="Me" fill className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-x-1.5 sm:gap-x-2 gap-y-0.5 mb-1">
                      <div className="flex items-center gap-1 min-w-0 max-w-[80%]">
                        <h3 className="font-bold text-sm sm:text-base text-on-surface truncate">{user?.displayName || "Ben"}</h3>
                      </div>
                      <div className="flex items-center gap-1 shrink-0 text-xs sm:text-sm text-on-surface-variant">
                        <span className="truncate max-w-[120px] sm:max-w-none">@{user?.username || "ben"}</span>
                        <span>·</span>
                        <span>{formatTimeAgo(comment.createdAt)}</span>
                      </div>
                    </div>
                    <p className="text-on-surface text-sm sm:text-base leading-relaxed">{comment.content}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 px-6 border-t border-outline-variant/20 dark:border-surface-variant">
          <div className="flex gap-4">
            <div className="relative w-12 h-12 rounded-full overflow-hidden bg-surface-variant shrink-0 mt-1">
              <Image src={user?.avatarUrl || '/avatar.png'} alt="Me" fill className="object-cover" />
            </div>
            <div className="flex-1 flex flex-col">
              <textarea 
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Yanıtla..." 
                rows={commentText.split('\n').length > 1 ? Math.min(commentText.split('\n').length, 5) : 1}
                className="w-full bg-transparent resize-none outline-none text-on-surface text-lg pt-2 placeholder:text-on-surface-variant/50 focus:ring-0"
              />
              <div className="flex items-center justify-end mt-4 border-t border-outline-variant/20 dark:border-surface-variant pt-4">
                {/* Submit side */}
                <div className="flex items-center gap-4">
                  <span className="text-[10px] sm:text-xs text-on-surface-variant/50 font-medium">
                    {commentText.length}/10000
                  </span>
                  <button 
                    onClick={handleSend}
                    disabled={!commentText.trim()}
                    className={`px-4 sm:px-5 py-1.5 sm:py-2 rounded-full font-bold text-sm sm:text-base transition-all ${
                      commentText.trim() 
                        ? 'bg-primary text-white hover:bg-primary/90' 
                        : 'bg-surface-variant text-on-surface-variant/50 cursor-not-allowed'
                    }`}
                  >
                    Gönder
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}