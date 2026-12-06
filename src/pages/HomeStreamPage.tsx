import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PlusSquare, Search, X } from 'lucide-react';
import { FEED_TABS } from '../data/mockData';
import { FeedTab } from '../types/fashion';
import { useAppState } from '../context/AppStateContext';
import { filterPostsByTab } from '../utils/fashionLogic';
import { PostCard } from '../components/PostCard';

export const HomeStreamPage: React.FC = () => {
  const { posts, followingIds } = useAppState();
  const [activeTab, setActiveTab] = useState<FeedTab>('For You');
  const [searchQuery, setSearchQuery] = useState('');

  const visiblePosts = useMemo(
    () => filterPostsByTab(posts, activeTab, followingIds, searchQuery),
    [posts, activeTab, followingIds, searchQuery]
  );

  return (
    <div className="space-y-6">
      {/* Editorial Header */}
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-white/[0.08]">
        <div>
          <p className="text-xs font-medium text-[#F5B942]">Nigerian &amp; African Style Stream</p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#F8FAFC] mt-1 tracking-tight">
            The Outfit Stream
          </h1>
        </div>
        <Link
          to="/create"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#9333EA] hover:bg-[#A855F7] text-[#F8FAFC] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <PlusSquare className="w-4 h-4" />
          <span>Show Your Fit</span>
        </Link>
      </header>

      {/* Search & Feed Tabs */}
      <div className="space-y-3">
        <div className="relative">
          <label htmlFor="stream-search" className="sr-only">
            Search outfits, creators, locations, or hashtags
          </label>
          <Search
            className="w-4 h-4 text-[#A1A1AA] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="stream-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search outfits, Lagos spots, creators, or #hashtags..."
            className="w-full bg-[#12121B] border border-white/[0.08] rounded-xl pl-10 pr-10 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#A855F7]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 min-w-[32px] min-h-[32px] flex items-center justify-center text-[#A1A1AA] hover:text-[#F8FAFC]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1"
          role="tablist"
          aria-label="Feed categories"
        >
          {FEED_TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'bg-[#9333EA] text-[#F8FAFC]'
                    : 'bg-[#12121B] text-[#A1A1AA] hover:text-[#F8FAFC] border border-white/[0.08]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Feed Stream */}
      {visiblePosts.length === 0 ? (
        <section className="bg-[#191925] border border-white/[0.08] rounded-2xl p-8 text-center space-y-3">
          <h2 className="font-editorial text-xl font-semibold text-[#F8FAFC]">
            No outfits match this filter
          </h2>
          <p className="text-sm text-[#A1A1AA] max-w-md mx-auto">
            {activeTab === 'Following'
              ? 'Follow more Nigerian creators in Explore to populate your Following stream.'
              : 'Try clearing your search or switching back to the For You stream.'}
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setActiveTab('For You');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-xl bg-[#9333EA] hover:bg-[#A855F7] text-xs font-semibold text-[#F8FAFC]"
            >
              Show All Outfits
            </button>
            <Link
              to="/explore"
              className="px-4 py-2 rounded-xl bg-[#12121B] border border-white/[0.1] text-xs font-semibold text-[#F8FAFC] hover:border-[#F5B942]"
            >
              Discover Creators
            </Link>
          </div>
        </section>
      ) : (
        <div className="space-y-6">
          {visiblePosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
};
