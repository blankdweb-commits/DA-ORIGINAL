import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Compass } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { PostCard } from '../components/PostCard';

export const SavedPage: React.FC = () => {
  const { posts, savedPostIds } = useAppState();

  const savedPosts = posts.filter((post) => savedPostIds.includes(post.id));

  return (
    <div className="space-y-6">
      <header className="pb-4 border-b border-white/[0.08] flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#F5B942]">Personal Lookbook</p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#F8FAFC] mt-1 tracking-tight">
            Saved Outfits
          </h1>
        </div>
        <span className="text-sm font-mono tabular-nums text-[#A1A1AA]">
          {savedPosts.length} {savedPosts.length === 1 ? 'look' : 'looks'}
        </span>
      </header>

      {savedPosts.length === 0 ? (
        <section className="bg-[#191925] border border-white/[0.08] rounded-2xl p-10 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#12121B] border border-white/[0.08] flex items-center justify-center mx-auto text-[#F5B942]">
            <Bookmark className="w-6 h-6" />
          </div>
          <div className="space-y-1.5">
            <h2 className="font-editorial text-xl font-semibold text-[#F8FAFC]">
              Your lookbook is empty
            </h2>
            <p className="text-sm text-[#A1A1AA] max-w-md mx-auto">
              Bookmark outfits from the Stream or Explore to curate your personal Nigerian fashion archive.
            </p>
          </div>
          <div className="flex items-center justify-center gap-3 pt-2">
            <Link
              to="/"
              className="px-4 py-2.5 rounded-xl bg-[#9333EA] hover:bg-[#A855F7] text-xs font-semibold text-[#F8FAFC] transition-colors"
            >
              Browse Stream
            </Link>
            <Link
              to="/explore"
              className="px-4 py-2.5 rounded-xl bg-[#12121B] border border-white/[0.1] text-xs font-semibold text-[#F8FAFC] inline-flex items-center gap-1.5 hover:border-[#F5B942]"
            >
              <Compass className="w-4 h-4" />
              <span>Explore Fits</span>
            </Link>
          </div>
        </section>
      ) : (
        <div className="space-y-6">
          {savedPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
};
