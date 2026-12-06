import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Bookmark, Check, Flame, Sparkles, UserPlus } from 'lucide-react';
import {
  FASHION_CATEGORIES,
  LOCAL_FASHION_IMAGES,
  TRENDING_HASHTAGS,
} from '../data/mockData';
import { FashionCategory } from '../types/fashion';
import { useAppState } from '../context/AppStateContext';
import { AvatarMark } from '../components/AvatarMark';
import { FashionImage } from '../components/FashionImage';
import { ExploreTrendCharts } from '../components/ExploreTrendCharts';

const EDITORIAL_CURATIONS = [
  {
    id: 'ed-celeb',
    title: 'Celebrity-Inspired Lagos Luxe',
    kicker: 'Red Carpet & Gallery Nights',
    description: 'Sculptural emerald silks, statement Nigerian brass, and after-hours tailoring.',
    imageUrl: LOCAL_FASHION_IMAGES.evening,
    categoryFilter: 'Luxury' as FashionCategory,
  },
  {
    id: 'ed-campus',
    title: 'Campus Fashion · UNILAG & UI',
    kicker: 'Student Alté & Thrift',
    description: 'Thrifted knit vests, wide pleated trousers, and budget sneaker pairings.',
    imageUrl: LOCAL_FASHION_IMAGES.campus,
    categoryFilter: 'Campus Drip' as FashionCategory,
  },
  {
    id: 'ed-street',
    title: 'Victoria Island Streetwear',
    kicker: 'Golden Hour Utility',
    description: 'Oversized washed denim, heavyweight graphic tees, and articulated cargos.',
    imageUrl: LOCAL_FASHION_IMAGES.streetwear,
    categoryFilter: 'Streetwear' as FashionCategory,
  },
  {
    id: 'ed-trad',
    title: 'Traditional Nigerian Royalty',
    kicker: 'Agbada & Structured Ankara',
    description: 'Midnight brocade Agbada with geometric gold threadwork and tailored wax suiting.',
    imageUrl: LOCAL_FASHION_IMAGES.agbada,
    categoryFilter: 'Traditional' as FashionCategory,
  },
];

export const ExplorePage: React.FC = () => {
  const {
    posts,
    creators,
    followingIds,
    savedPostIds,
    currentUser,
    toggleFollow,
    toggleSave,
  } = useAppState();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTag = searchParams.get('tag') || '';

  const [selectedCategory, setSelectedCategory] = useState<FashionCategory | 'All'>('All');
  const [activeTag, setActiveTag] = useState<string>(initialTag);

  const filteredOutfits = useMemo(() => {
    return posts.filter((post) => {
      if (selectedCategory !== 'All' && post.category !== selectedCategory) return false;
      if (
        activeTag &&
        !post.hashtags.some((h) => h.toLowerCase() === activeTag.toLowerCase()) &&
        !post.caption.toLowerCase().includes(activeTag.replace('#', '').toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [posts, selectedCategory, activeTag]);

  const handleSelectTag = (tag: string) => {
    const next = activeTag === tag ? '' : tag;
    setActiveTag(next);
    if (next) {
      setSearchParams({ tag: next });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="pb-4 border-b border-white/[0.08]">
        <p className="text-xs font-medium text-[#F5B942]">Discovery &amp; Curated Looks</p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#F8FAFC] mt-1 tracking-tight">
          Explore Nigerian Style
        </h1>
      </header>

      {/* Editorial Curations Grid */}
      <section aria-labelledby="curations-heading" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 id="curations-heading" className="font-editorial text-xl font-semibold text-[#F8FAFC]">
            Editorial Spotlights
          </h2>
          <span className="text-xs text-[#A1A1AA]">Click a spotlight to filter outfits</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {EDITORIAL_CURATIONS.map((spot) => (
            <button
              key={spot.id}
              type="button"
              onClick={() => {
                setSelectedCategory(spot.categoryFilter);
                setActiveTag('');
              }}
              className="group relative text-left bg-[#191925] border border-white/[0.08] hover:border-[#A855F7]/60 rounded-2xl overflow-hidden transition-colors"
            >
              <FashionImage
                src={spot.imageUrl}
                alt={spot.title}
                aspectClassName="aspect-[16/10]"
                objectPosition="top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090F] via-[#09090F]/55 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-4 space-y-1">
                <p className="text-xs font-medium text-[#F5B942]">{spot.kicker}</p>
                <h3 className="font-editorial text-lg font-bold text-[#F8FAFC] group-hover:text-[#F5B942] transition-colors">
                  {spot.title}
                </h3>
                <p className="text-xs text-[#A1A1AA] line-clamp-2">{spot.description}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* D3.js 30-Day Fashion Pulse & Hashtag Analytics */}
      <ExploreTrendCharts activeTag={activeTag} onSelectHashtag={handleSelectTag} />

      {/* Categories & Hashtags */}
      <section className="bg-[#12121B] border border-white/[0.08] rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="space-y-2">
          <h2 className="text-sm font-semibold text-[#F8FAFC]">Fashion Categories</h2>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                selectedCategory === 'All'
                  ? 'bg-[#9333EA] text-[#F8FAFC]'
                  : 'bg-[#191925] text-[#A1A1AA] hover:text-[#F8FAFC] border border-white/[0.08]'
              }`}
            >
              All Categories
            </button>
            {FASHION_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-[#9333EA] text-[#F8FAFC]'
                    : 'bg-[#191925] text-[#A1A1AA] hover:text-[#F8FAFC] border border-white/[0.08]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-3 border-t border-white/[0.08] space-y-2">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-[#F5B942]" aria-hidden="true" />
            <h2 className="text-sm font-semibold text-[#F8FAFC]">Trending Hashtags</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {TRENDING_HASHTAGS.map((tag) => {
              const selected = activeTag.toLowerCase() === tag.toLowerCase();
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleSelectTag(tag)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                    selected
                      ? 'bg-[#F5B942] text-[#09090F] font-semibold'
                      : 'bg-[#191925] text-[#A855F7] hover:text-[#F5B942] border border-white/[0.08]'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trending Outfits Grid */}
      <section aria-labelledby="trending-outfits-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2
            id="trending-outfits-heading"
            className="font-editorial text-xl font-semibold text-[#F8FAFC]"
          >
            Trending Outfits
            {selectedCategory !== 'All' ? ` · ${selectedCategory}` : ''}
            {activeTag ? ` · ${activeTag}` : ''}
          </h2>
          {(selectedCategory !== 'All' || activeTag) && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setActiveTag('');
                setSearchParams({});
              }}
              className="text-xs font-semibold text-[#F5B942] hover:underline"
            >
              Reset Filters
            </button>
          )}
        </div>

        {filteredOutfits.length === 0 ? (
          <div className="bg-[#191925] border border-white/[0.08] rounded-2xl p-8 text-center space-y-3">
            <Sparkles className="w-6 h-6 text-[#F5B942] mx-auto" />
            <p className="text-sm text-[#F8FAFC] font-medium">
              No outfits found for this combination yet.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setActiveTag('');
                setSearchParams({});
              }}
              className="px-4 py-2 rounded-xl bg-[#9333EA] text-xs font-semibold text-[#F8FAFC]"
            >
              View All Trending Looks
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredOutfits.map((post) => {
              const isSaved = savedPostIds.includes(post.id);
              return (
                <article
                  key={post.id}
                  className="bg-[#191925] border border-white/[0.08] rounded-2xl overflow-hidden flex flex-col"
                >
                  <div className="relative">
                    <FashionImage
                      src={post.imageUrl}
                      alt={post.imageAlt}
                      aspectClassName="aspect-[3/4]"
                      objectPosition="top"
                    />
                    <button
                      type="button"
                      onClick={() => toggleSave(post.id)}
                      aria-label={isSaved ? `Unsave ${post.displayName}'s fit` : `Save ${post.displayName}'s fit`}
                      className={`absolute top-3 right-3 min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center backdrop-blur-md border transition-colors ${
                        isSaved
                          ? 'bg-[#F5B942] text-[#09090F] border-[#F5B942]'
                          : 'bg-[#09090F]/75 text-[#F8FAFC] border-white/15 hover:border-[#F5B942]'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-[#09090F]' : ''}`} />
                    </button>
                  </div>
                  <div className="p-3.5 space-y-1.5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
                        <span>{post.category}</span>
                        <span className="tabular-nums text-[#F5B942]">★ {post.rating.toFixed(1)}</span>
                      </div>
                      <p className="text-xs text-[#F8FAFC] mt-1 line-clamp-2">{post.caption}</p>
                    </div>
                    <Link
                      to={`/profile/${post.username}`}
                      className="text-xs font-semibold text-[#A855F7] hover:text-[#F5B942] pt-1"
                    >
                      @{post.username} · {post.location}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Popular Creators */}
      <section aria-labelledby="popular-creators-heading" className="space-y-4">
        <h2
          id="popular-creators-heading"
          className="font-editorial text-xl font-semibold text-[#F8FAFC]"
        >
          Popular Creators
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {creators.map((creator) => {
            const isSelf = creator.id === currentUser.id;
            const isFollowing = followingIds.includes(creator.id);
            return (
              <div
                key={creator.id}
                className="bg-[#191925] border border-white/[0.08] rounded-2xl p-4 flex flex-col justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  <AvatarMark
                    src={creator.avatarUrl}
                    name={creator.displayName}
                    size="lg"
                    ringColor={creator.verifiedStyle ? 'gold' : 'purple'}
                  />
                  <div className="min-w-0">
                    <Link
                      to={`/profile/${creator.username}`}
                      className="text-sm font-semibold text-[#F8FAFC] hover:text-[#F5B942] block truncate"
                    >
                      {creator.displayName}
                    </Link>
                    <p className="text-xs text-[#A1A1AA] truncate">@{creator.username}</p>
                    <p className="text-xs text-[#A855F7] mt-1">
                      {creator.category} · {creator.location}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-[#A1A1AA] line-clamp-2 leading-relaxed">
                  {creator.bio}
                </p>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/[0.06] text-xs">
                  <div className="text-[#A1A1AA] tabular-nums leading-snug">
                    <p className="text-[#F8FAFC] font-medium whitespace-nowrap">
                      {creator.followers.toLocaleString()} followers
                    </p>
                    <p className="whitespace-nowrap">{creator.battleWins} court wins</p>
                  </div>
                  {isSelf ? (
                    <Link
                      to="/profile"
                      className="px-3 py-1.5 rounded-xl bg-white/[0.06] text-[#F8FAFC] font-medium whitespace-nowrap shrink-0"
                    >
                      You
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => toggleFollow(creator.id)}
                      className={`px-3 py-1.5 rounded-xl font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                        isFollowing
                          ? 'bg-[#12121B] border border-white/[0.12] text-[#F8FAFC]'
                          : 'bg-[#9333EA] hover:bg-[#A855F7] text-[#F8FAFC]'
                      }`}
                    >
                      {isFollowing ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#F5B942]" />
                          <span>Following</span>
                        </>
                      ) : (
                        <>
                          <UserPlus className="w-3.5 h-3.5" />
                          <span>Follow</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
