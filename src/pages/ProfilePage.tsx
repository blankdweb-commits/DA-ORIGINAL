import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Award, Check, MapPin, PlusSquare, Star, Trophy, UserPlus } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { AvatarMark } from '../components/AvatarMark';
import { FashionImage } from '../components/FashionImage';
import { PostCard } from '../components/PostCard';

export const ProfilePage: React.FC = () => {
  const { username } = useParams<{ username?: string }>();
  const {
    creators,
    currentUser,
    posts,
    followingIds,
    toggleFollow,
  } = useAppState();

  const creator = username
    ? creators.find((c) => c.username.toLowerCase() === username.toLowerCase())
    : currentUser;

  if (!creator) {
    return (
      <section className="bg-[#191925] border border-white/[0.08] rounded-2xl p-10 text-center space-y-4">
        <h1 className="font-editorial text-2xl font-bold text-[#F8FAFC]">
          Creator Not Found
        </h1>
        <p className="text-sm text-[#A1A1AA]">
          We could not locate a profile for @{username}.
        </p>
        <Link
          to="/explore"
          className="inline-block px-4 py-2.5 rounded-xl bg-[#9333EA] text-xs font-semibold text-[#F8FAFC]"
        >
          Discover Creators
        </Link>
      </section>
    );
  }

  const isSelf = creator.id === currentUser.id;
  const isFollowing = followingIds.includes(creator.id);
  const creatorPosts = posts.filter((p) => p.creatorId === creator.id);

  return (
    <div className="space-y-6">
      {/* Cover + Profile Summary Card */}
      <section className="bg-[#191925] border border-white/[0.08] rounded-2xl overflow-hidden">
        <div className="relative h-44 sm:h-56 bg-[#12121B]">
          <FashionImage
            src={creator.coverImageUrl}
            alt={`${creator.displayName} cover look`}
            aspectClassName="w-full h-full"
            objectPosition="top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#191925] via-[#09090F]/50 to-transparent" />
        </div>

        <div className="px-5 pb-6 -mt-12 relative space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex items-end gap-4">
              <AvatarMark
                src={creator.avatarUrl}
                name={creator.displayName}
                size="xl"
                ringColor="gold"
              />
              <div className="pb-1">
                <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
                  {creator.displayName}
                </h1>
                <p className="text-xs sm:text-sm text-[#A1A1AA]">
                  @{creator.username} · {creator.category}
                </p>
              </div>
            </div>

            {isSelf ? (
              <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                <Link
                  to="/setup"
                  className="px-3.5 py-2.5 rounded-xl bg-[#12121B] border border-white/[0.12] hover:border-[#A855F7] text-xs font-semibold text-[#F8FAFC] transition-colors"
                >
                  Edit Setup
                </Link>
                <Link
                  to="/create"
                  className="px-4 py-2.5 rounded-xl bg-[#9333EA] hover:bg-[#A855F7] text-xs font-semibold text-[#F8FAFC] inline-flex items-center gap-1.5"
                >
                  <PlusSquare className="w-4 h-4" />
                  <span>New Outfit Post</span>
                </Link>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => toggleFollow(creator.id)}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 self-start sm:self-auto transition-colors ${
                  isFollowing
                    ? 'bg-[#12121B] border border-white/[0.15] text-[#F8FAFC]'
                    : 'bg-[#9333EA] hover:bg-[#A855F7] text-[#F8FAFC]'
                }`}
              >
                {isFollowing ? (
                  <>
                    <Check className="w-4 h-4 text-[#F5B942]" />
                    <span>Following</span>
                  </>
                ) : (
                  <>
                    <UserPlus className="w-4 h-4" />
                    <span>Follow Creator</span>
                  </>
                )}
              </button>
            )}
          </div>

          <p className="text-sm text-[#F8FAFC]/90 leading-relaxed max-w-2xl">{creator.bio}</p>

          <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
            <MapPin className="w-3.5 h-3.5 text-[#F5B942]" aria-hidden="true" />
            <span>{creator.location}</span>
          </div>

          {/* Metrics Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-white/[0.08]">
            <div className="bg-[#12121B] rounded-xl p-3">
              <p className="text-xs text-[#A1A1AA]">Followers</p>
              <p className="text-lg font-bold font-mono tabular-nums text-[#F8FAFC] mt-0.5">
                {creator.followers.toLocaleString()}
              </p>
            </div>
            <div className="bg-[#12121B] rounded-xl p-3">
              <p className="text-xs text-[#A1A1AA]">Following</p>
              <p className="text-lg font-bold font-mono tabular-nums text-[#F8FAFC] mt-0.5">
                {creator.following.toLocaleString()}
              </p>
            </div>
            <div className="bg-[#12121B] rounded-xl p-3">
              <p className="text-xs text-[#A1A1AA]">Community Rating</p>
              <p className="text-lg font-bold font-mono tabular-nums text-[#F5B942] mt-0.5 inline-flex items-center gap-1">
                <Star className="w-4 h-4 fill-[#F5B942]" />
                <span>{creator.communityRating.toFixed(1)}</span>
              </p>
            </div>
            <div className="bg-[#12121B] rounded-xl p-3">
              <p className="text-xs text-[#A1A1AA]">Court Wins</p>
              <p className="text-lg font-bold font-mono tabular-nums text-[#A855F7] mt-0.5 inline-flex items-center gap-1">
                <Trophy className="w-4 h-4" />
                <span>{creator.battleWins}</span>
              </p>
            </div>
          </div>

          {/* Achievements */}
          <div className="space-y-2 pt-1">
            <h2 className="text-xs font-semibold text-[#A1A1AA]">Achievements</h2>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#F8FAFC]">
              {creator.achievements.map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-[#F5B942]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Outfit Portfolio */}
      <section aria-labelledby="portfolio-heading" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 id="portfolio-heading" className="font-editorial text-2xl font-bold text-[#F8FAFC]">
            Outfit Portfolio
          </h2>
          <span className="text-xs font-mono tabular-nums text-[#A1A1AA]">
            {creatorPosts.length} {creatorPosts.length === 1 ? 'look' : 'looks'}
          </span>
        </div>

        {creatorPosts.length === 0 ? (
          <div className="bg-[#191925] border border-white/[0.08] rounded-2xl p-8 text-center">
            <p className="text-sm text-[#A1A1AA]">No outfits posted yet.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {creatorPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
