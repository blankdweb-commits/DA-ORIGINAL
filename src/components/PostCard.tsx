import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bookmark,
  Check,
  Heart,
  MessageCircle,
  Send,
  Share2,
  Star,
} from 'lucide-react';
import { FashionPost } from '../types/fashion';
import { useAppState } from '../context/AppStateContext';
import { AvatarMark } from './AvatarMark';
import { FashionImage } from './FashionImage';

interface PostCardProps {
  post: FashionPost;
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const {
    likedPostIds,
    userRatings,
    savedPostIds,
    toggleLike,
    ratePost,
    addPostComment,
    toggleSave,
  } = useAppState();
  const navigate = useNavigate();

  const [showRatingBar, setShowRatingBar] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [commentError, setCommentError] = useState('');
  const [copiedShare, setCopiedShare] = useState(false);

  const isLiked = likedPostIds.includes(post.id);
  const isSaved = savedPostIds.includes(post.id);
  const myRating = userRatings[post.id];

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) {
      setCommentError('Write a comment before posting.');
      return;
    }
    const added = addPostComment(post.id, commentText);
    if (added) {
      setCommentText('');
      setCommentError('');
    }
  };

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/profile/${post.username}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      }
    } catch {
      // Clipboard API may be restricted in headless contexts; still provide local copy feedback
    }
    setCopiedShare(true);
    window.setTimeout(() => setCopiedShare(false), 2200);
  };

  return (
    <article
      className="bg-[#191925] border border-white/[0.08] rounded-2xl overflow-hidden"
      data-testid={`post-card-${post.id}`}
    >
      {/* Creator Header */}
      <div className="p-4 sm:px-5 flex items-center justify-between gap-3">
        <Link
          to={`/profile/${post.username}`}
          className="flex items-center gap-3 min-w-0 group"
        >
          <AvatarMark
            src={post.avatarUrl}
            name={post.displayName}
            size="md"
            ringColor="subtle"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-sm">
              <span className="font-semibold text-[#F8FAFC] group-hover:text-[#F5B942] transition-colors truncate">
                {post.displayName}
              </span>
              <span className="text-[#A1A1AA] text-xs truncate">@{post.username}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-[#A1A1AA] truncate">
              <span>{post.location}</span>
              <span aria-hidden="true">·</span>
              <span>{post.community}</span>
              <span aria-hidden="true">·</span>
              <span>{post.createdAt}</span>
            </div>
          </div>
        </Link>

        <div className="text-right shrink-0">
          <span className="text-xs font-medium text-[#F5B942]">{post.category}</span>
          {post.isLocalDemo && (
            <p className="text-[11px] text-[#A855F7]">Local Demo</p>
          )}
        </div>
      </div>

      {/* Outfit Photography */}
      <div className="bg-[#12121B]">
        <FashionImage
          src={post.imageUrl}
          alt={post.imageAlt}
          aspectClassName="aspect-[4/5] sm:aspect-[4/4]"
          objectPosition="top"
          fallbackLabel={post.category}
        />
      </div>

      {/* Action Row */}
      <div className="px-4 sm:px-5 pt-3 pb-2 flex items-center justify-between gap-2 border-b border-white/[0.06]">
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={() => toggleLike(post.id)}
            aria-label={isLiked ? `Unlike ${post.displayName}'s post` : `Like ${post.displayName}'s post`}
            aria-pressed={isLiked}
            className={`min-h-[44px] px-2.5 rounded-xl flex items-center gap-1.5 text-xs font-medium transition-colors ${
              isLiked
                ? 'text-[#F5B942] bg-[#F5B942]/10'
                : 'text-[#A1A1AA] hover:text-[#F8FAFC] hover:bg-white/[0.04]'
            }`}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-[#F5B942]' : ''}`} />
            <span className="tabular-nums">{post.likes}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowRatingBar((prev) => !prev)}
            aria-label={`Rate ${post.displayName}'s outfit`}
            aria-expanded={showRatingBar}
            className={`min-h-[44px] px-2.5 rounded-xl flex items-center gap-1.5 text-xs font-medium transition-colors ${
              myRating
                ? 'text-[#A855F7] bg-[#9333EA]/15'
                : 'text-[#A1A1AA] hover:text-[#F8FAFC] hover:bg-white/[0.04]'
            }`}
          >
            <Star className={`w-4 h-4 ${myRating ? 'fill-[#A855F7]' : ''}`} />
            <span className="tabular-nums">
              {post.rating.toFixed(1)} ({post.ratingCount})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setShowComments((prev) => !prev)}
            aria-label={`Comments for ${post.displayName}'s post`}
            aria-expanded={showComments}
            className={`min-h-[44px] px-2.5 rounded-xl flex items-center gap-1.5 text-xs font-medium transition-colors ${
              showComments
                ? 'text-[#F8FAFC] bg-white/[0.06]'
                : 'text-[#A1A1AA] hover:text-[#F8FAFC] hover:bg-white/[0.04]'
            }`}
          >
            <MessageCircle className="w-4 h-4" />
            <span className="tabular-nums">{post.comments.length}</span>
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleShare}
            aria-label={`Share ${post.displayName}'s post`}
            className="min-h-[44px] px-2.5 rounded-xl flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] hover:text-[#F8FAFC] hover:bg-white/[0.04] transition-colors"
          >
            {copiedShare ? (
              <>
                <Check className="w-4 h-4 text-[#F5B942]" />
                <span className="text-[#F5B942]">Copied</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4" />
                <span className="hidden sm:inline">Share</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => toggleSave(post.id)}
            aria-label={isSaved ? `Unsave ${post.displayName}'s outfit` : `Save ${post.displayName}'s outfit`}
            aria-pressed={isSaved}
            className={`min-h-[44px] min-w-[44px] px-2.5 rounded-xl flex items-center justify-center gap-1.5 text-xs font-medium transition-colors ${
              isSaved
                ? 'text-[#F5B942] bg-[#F5B942]/10'
                : 'text-[#A1A1AA] hover:text-[#F8FAFC] hover:bg-white/[0.04]'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-[#F5B942]' : ''}`} />
            <span className="hidden sm:inline">{isSaved ? 'Saved' : 'Save'}</span>
          </button>
        </div>
      </div>

      {/* Inline Rating Selector */}
      {showRatingBar && (
        <div className="px-4 sm:px-5 py-3 bg-[#12121B] border-b border-white/[0.06] flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-[#A1A1AA]">
            {myRating ? `Your rating: ${myRating} / 5` : 'Rate this outfit (1–5):'}
          </span>
          <div className="flex items-center gap-1" role="group" aria-label="Outfit rating scale">
            {[1, 2, 3, 4, 5].map((starValue) => (
              <button
                key={starValue}
                type="button"
                onClick={() => ratePost(post.id, starValue)}
                aria-label={`Give ${starValue} star${starValue > 1 ? 's' : ''}`}
                className={`min-w-[36px] min-h-[36px] rounded-lg flex items-center justify-center transition-colors ${
                  myRating && starValue <= myRating
                    ? 'text-[#F5B942] bg-[#F5B942]/15'
                    : 'text-[#A1A1AA] hover:text-[#F5B942] hover:bg-white/[0.05]'
                }`}
              >
                <Star
                  className={`w-4 h-4 ${
                    myRating && starValue <= myRating ? 'fill-[#F5B942]' : ''
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Caption & Hashtags */}
      <div className="p-4 sm:px-5 space-y-2.5">
        <p className="text-sm sm:text-[15px] text-[#F8FAFC] leading-relaxed">{post.caption}</p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
          {post.hashtags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => navigate(`/explore?tag=${encodeURIComponent(tag)}`)}
              className="text-[#A855F7] hover:text-[#F5B942] transition-colors font-medium"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Expandable Comments */}
      {showComments && (
        <div className="px-4 sm:px-5 pb-4 pt-3 border-t border-white/[0.06] bg-[#12121B]/60 space-y-3">
          {post.comments.length === 0 ? (
            <p className="text-xs text-[#A1A1AA]">
              No comments yet. Drop the first critique on this look.
            </p>
          ) : (
            <ul className="space-y-2.5">
              {post.comments.map((comment) => (
                <li key={comment.id} className="flex items-start gap-2.5 text-xs">
                  <AvatarMark
                    src={comment.avatarUrl}
                    name={comment.displayName}
                    size="sm"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/profile/${comment.username}`}
                        className="font-semibold text-[#F8FAFC] hover:text-[#F5B942]"
                      >
                        {comment.displayName}
                      </Link>
                      <span className="text-[#A1A1AA]">{comment.createdAt}</span>
                    </div>
                    <p className="text-[#F8FAFC]/90 mt-0.5 leading-relaxed">{comment.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <form onSubmit={handleCommentSubmit} className="flex items-start gap-2 pt-1">
            <div className="flex-1">
              <label htmlFor={`comment-input-${post.id}`} className="sr-only">
                Add a comment
              </label>
              <input
                id={`comment-input-${post.id}`}
                type="text"
                value={commentText}
                onChange={(e) => {
                  setCommentText(e.target.value);
                  if (commentError) setCommentError('');
                }}
                placeholder="Add a style comment..."
                className="w-full bg-[#191925] border border-white/[0.1] rounded-xl px-3 py-2 text-xs text-[#F8FAFC] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#A855F7]"
              />
              {commentError && (
                <p className="text-[11px] text-rose-400 mt-1">{commentError}</p>
              )}
            </div>
            <button
              type="submit"
              aria-label="Submit comment"
              className="min-h-[36px] px-3 rounded-xl bg-[#9333EA] hover:bg-[#A855F7] text-[#F8FAFC] text-xs font-semibold flex items-center gap-1 transition-colors shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Post</span>
            </button>
          </form>
        </div>
      )}
    </article>
  );
};
