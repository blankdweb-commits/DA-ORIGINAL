import React, { createContext, useContext, useState } from 'react';
import {
  INITIAL_BATTLES,
  INITIAL_GIST_THREADS,
  INITIAL_NOTIFICATIONS,
  INITIAL_POSTS,
  MOCK_CREATORS,
} from '../data/mockData';
import {
  Creator,
  FashionBattle,
  FashionCategory,
  FashionPost,
  GenderFocus,
  GistCategory,
  GistThread,
  NotificationItem,
} from '../types/fashion';
import {
  castCourtVote,
  computeUpdatedRating,
  normalizeUsername,
  parseHashtags,
} from '../utils/fashionLogic';

interface CreatePostPayload {
  imageUrl: string;
  caption: string;
  hashtagsRaw: string;
  category: FashionCategory;
  location: string;
  genderFocus?: GenderFocus;
}

interface CreateGistThreadPayload {
  category: GistCategory;
  title: string;
  body: string;
}

interface CreatorSetupPayload {
  displayName: string;
  username: string;
  location: string;
  category: FashionCategory;
  bio: string;
  avatarUrl: string;
}

interface AppStateContextValue {
  currentUser: Creator;
  isSignedIn: boolean;
  creators: Creator[];
  posts: FashionPost[];
  likedPostIds: string[];
  userRatings: Record<string, number>;
  savedPostIds: string[];
  followingIds: string[];
  battles: FashionBattle[];
  votedBattles: Record<string, 'A' | 'B'>;
  gistThreads: GistThread[];
  reactedGistIds: Record<string, ('fire' | 'clap' | 'sideEye')[]>;
  notifications: NotificationItem[];
  toggleLike: (postId: string) => void;
  ratePost: (postId: string, rating: number) => void;
  addPostComment: (postId: string, text: string) => boolean;
  toggleSave: (postId: string) => void;
  toggleFollow: (creatorId: string) => void;
  createLocalPost: (payload: CreatePostPayload) => FashionPost;
  voteBattle: (battleId: string, contender: 'A' | 'B') => { accepted: boolean; reason?: string };
  createGistThread: (payload: CreateGistThreadPayload) => GistThread;
  addGistComment: (threadId: string, text: string) => boolean;
  addGistReply: (threadId: string, commentId: string, text: string) => boolean;
  toggleGistReaction: (threadId: string, reaction: 'fire' | 'clap' | 'sideEye') => void;
  markNotificationRead: (notificationId: string) => void;
  markAllNotificationsRead: () => void;
  signInAsCreator: (creatorId: string) => void;
  signInWithIdentifier: (identifier: string) => Creator;
  completeCreatorSetup: (payload: CreatorSetupPayload) => Creator;
  signOutDemo: () => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [creators, setCreators] = useState<Creator[]>(MOCK_CREATORS);
  const [currentUserId, setCurrentUserId] = useState<string>(MOCK_CREATORS[0].id);
  const [isSignedIn, setIsSignedIn] = useState<boolean>(true);
  const currentUser =
    creators.find((c) => c.id === currentUserId) ?? creators[0];

  const [posts, setPosts] = useState<FashionPost[]>(INITIAL_POSTS);
  const [likedPostIds, setLikedPostIds] = useState<string[]>(['p1']);
  const [userRatings, setUserRatings] = useState<Record<string, number>>({});
  const [savedPostIds, setSavedPostIds] = useState<string[]>(['p1', 'p3']);
  const [followingIds, setFollowingIds] = useState<string[]>(['c2', 'c4', 'c5']);

  const [battles, setBattles] = useState<FashionBattle[]>(INITIAL_BATTLES);
  const [votedBattles, setVotedBattles] = useState<Record<string, 'A' | 'B'>>({});

  const [gistThreads, setGistThreads] = useState<GistThread[]>(INITIAL_GIST_THREADS);
  const [reactedGistIds, setReactedGistIds] = useState<
    Record<string, ('fire' | 'clap' | 'sideEye')[]>
  >({});

  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  const toggleLike = (postId: string) => {
    const alreadyLiked = likedPostIds.includes(postId);
    setLikedPostIds((prev) =>
      alreadyLiked ? prev.filter((id) => id !== postId) : [...prev, postId]
    );
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, likes: Math.max(0, post.likes + (alreadyLiked ? -1 : 1)) }
          : post
      )
    );
  };

  const ratePost = (postId: string, rating: number) => {
    const prevRating = userRatings[postId];
    setUserRatings((prev) => ({ ...prev, [postId]: rating }));
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const updated = computeUpdatedRating(post.rating, post.ratingCount, rating, prevRating);
        return { ...post, ...updated };
      })
    );
  };

  const addPostComment = (postId: string, text: string): boolean => {
    const trimmed = text.trim();
    if (!trimmed) return false;
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: [
                ...post.comments,
                {
                  id: `cm-${Date.now()}`,
                  username: currentUser.username,
                  displayName: currentUser.displayName,
                  avatarUrl: currentUser.avatarUrl,
                  text: trimmed,
                  createdAt: 'Just now',
                },
              ],
            }
          : post
      )
    );
    return true;
  };

  const toggleSave = (postId: string) => {
    setSavedPostIds((prev) =>
      prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId]
    );
  };

  const toggleFollow = (creatorId: string) => {
    if (creatorId === currentUser.id) return;
    const isFollowing = followingIds.includes(creatorId);
    setFollowingIds((prev) =>
      isFollowing ? prev.filter((id) => id !== creatorId) : [...prev, creatorId]
    );
    setCreators((prev) =>
      prev.map((creator) => {
        if (creator.id === creatorId) {
          return {
            ...creator,
            followers: Math.max(0, creator.followers + (isFollowing ? -1 : 1)),
          };
        }
        if (creator.id === currentUser.id) {
          return {
            ...creator,
            following: Math.max(0, creator.following + (isFollowing ? -1 : 1)),
          };
        }
        return creator;
      })
    );
  };

  const createLocalPost = (payload: CreatePostPayload): FashionPost => {
    const hashtags = parseHashtags(payload.hashtagsRaw);
    const newPost: FashionPost = {
      id: `local-${Date.now()}`,
      creatorId: currentUser.id,
      username: currentUser.username,
      displayName: currentUser.displayName,
      avatarUrl: currentUser.avatarUrl,
      location: payload.location.trim(),
      community: `${payload.category} Circle`,
      imageUrl: payload.imageUrl,
      imageAlt: `${currentUser.displayName} ${payload.category} outfit post`,
      caption: payload.caption.trim(),
      hashtags: hashtags.length > 0 ? hashtags : ['#DaOriginal', '#LocalDemo'],
      category: payload.category,
      genderFocus: payload.genderFocus ?? 'unisex',
      likes: 1,
      rating: 5.0,
      ratingCount: 1,
      comments: [],
      createdAt: 'Just now',
      trendingScore: 92,
      isLocalDemo: true,
    };

    setPosts((prev) => [newPost, ...prev]);
    return newPost;
  };

  const voteBattle = (battleId: string, contender: 'A' | 'B') => {
    const battle = battles.find((b) => b.id === battleId);
    if (!battle) {
      return { accepted: false, reason: 'Battle not found.' };
    }
    const outcome = castCourtVote(battle, contender, votedBattles);
    if (!outcome.accepted) {
      return { accepted: false, reason: outcome.reason };
    }
    setBattles((prev) => prev.map((b) => (b.id === battleId ? outcome.updatedBattle : b)));
    setVotedBattles((prev) => ({ ...prev, [battleId]: contender }));
    return { accepted: true };
  };

  const createGistThread = (payload: CreateGistThreadPayload): GistThread => {
    const newThread: GistThread = {
      id: `g-${Date.now()}`,
      category: payload.category,
      title: payload.title.trim(),
      body: payload.body.trim(),
      authorUsername: currentUser.username,
      authorName: currentUser.displayName,
      authorLocation: currentUser.location,
      createdAt: 'Just now',
      reactions: { fire: 1, clap: 0, sideEye: 0 },
      comments: [],
    };
    setGistThreads((prev) => [newThread, ...prev]);
    return newThread;
  };

  const addGistComment = (threadId: string, text: string): boolean => {
    const trimmed = text.trim();
    if (!trimmed) return false;
    setGistThreads((prev) =>
      prev.map((thread) =>
        thread.id === threadId
          ? {
              ...thread,
              comments: [
                ...thread.comments,
                {
                  id: `gc-${Date.now()}`,
                  username: currentUser.username,
                  displayName: currentUser.displayName,
                  text: trimmed,
                  createdAt: 'Just now',
                  likes: 0,
                  replies: [],
                },
              ],
            }
          : thread
      )
    );
    return true;
  };

  const addGistReply = (threadId: string, commentId: string, text: string): boolean => {
    const trimmed = text.trim();
    if (!trimmed) return false;
    setGistThreads((prev) =>
      prev.map((thread) =>
        thread.id === threadId
          ? {
              ...thread,
              comments: thread.comments.map((comment) =>
                comment.id === commentId
                  ? {
                      ...comment,
                      replies: [
                        ...comment.replies,
                        {
                          id: `gr-${Date.now()}`,
                          username: currentUser.username,
                          displayName: currentUser.displayName,
                          text: trimmed,
                          createdAt: 'Just now',
                          likes: 0,
                        },
                      ],
                    }
                  : comment
              ),
            }
          : thread
      )
    );
    return true;
  };

  const toggleGistReaction = (threadId: string, reaction: 'fire' | 'clap' | 'sideEye') => {
    const current = reactedGistIds[threadId] ?? [];
    const hasReacted = current.includes(reaction);
    setReactedGistIds((prev) => ({
      ...prev,
      [threadId]: hasReacted ? current.filter((r) => r !== reaction) : [...current, reaction],
    }));
    setGistThreads((prev) =>
      prev.map((thread) =>
        thread.id === threadId
          ? {
              ...thread,
              reactions: {
                ...thread.reactions,
                [reaction]: Math.max(0, thread.reactions[reaction] + (hasReacted ? -1 : 1)),
              },
            }
          : thread
      )
    );
  };

  const markNotificationRead = (notificationId: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notificationId ? { ...n, isRead: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const signInAsCreator = (creatorId: string) => {
    const exists = creators.some((c) => c.id === creatorId);
    if (exists) {
      setCurrentUserId(creatorId);
      setIsSignedIn(true);
    }
  };

  const signInWithIdentifier = (identifier: string): Creator => {
    const trimmed = identifier.trim();
    const rawHandle = trimmed.startsWith('@')
      ? trimmed.slice(1)
      : trimmed.includes('@')
        ? trimmed.split('@')[0]
        : trimmed;
    const normalized = normalizeUsername(rawHandle);
    const existing = creators.find(
      (c) =>
        c.username.toLowerCase() === normalized ||
        c.displayName.toLowerCase() === trimmed.toLowerCase()
    );
    if (existing) {
      setCurrentUserId(existing.id);
      setIsSignedIn(true);
      return existing;
    }

    const newCreator: Creator = {
      id: `u-${Date.now()}`,
      username: normalized || `creator.${creators.length + 1}`,
      displayName: identifier.includes('@')
        ? normalized.replace(/\./g, ' ').replace(/\b\w/g, (ch) => ch.toUpperCase())
        : identifier.trim(),
      location: 'Lagos, Nigeria',
      bio: 'New Da Original style voice exploring contemporary Nigerian fashion.',
      category: 'Streetwear',
      avatarUrl: MOCK_CREATORS[0].avatarUrl,
      coverAccent: '#9333EA',
      coverImageUrl: MOCK_CREATORS[0].coverImageUrl,
      followers: 1,
      following: followingIds.length,
      communityRating: 5.0,
      battleWins: 0,
      achievements: ['Da Original Local Demo Member'],
      verifiedStyle: false,
    };

    setCreators((prev) => [newCreator, ...prev]);
    setCurrentUserId(newCreator.id);
    setIsSignedIn(true);
    return newCreator;
  };

  const completeCreatorSetup = (payload: CreatorSetupPayload): Creator => {
    const cleanHandle = normalizeUsername(payload.username);
    const updated: Creator = {
      ...currentUser,
      displayName: payload.displayName.trim(),
      username: cleanHandle,
      location: payload.location.trim(),
      category: payload.category,
      bio: payload.bio.trim(),
      avatarUrl: payload.avatarUrl,
      coverImageUrl: payload.avatarUrl,
      achievements: currentUser.achievements.includes('Profile Setup Complete')
        ? currentUser.achievements
        : [...currentUser.achievements, 'Profile Setup Complete'],
    };

    setCreators((prev) => prev.map((c) => (c.id === currentUser.id ? updated : c)));
    setIsSignedIn(true);
    return updated;
  };

  const signOutDemo = () => {
    setIsSignedIn(false);
  };

  return (
    <AppStateContext.Provider
      value={{
        currentUser,
        isSignedIn,
        creators,
        posts,
        likedPostIds,
        userRatings,
        savedPostIds,
        followingIds,
        battles,
        votedBattles,
        gistThreads,
        reactedGistIds,
        notifications,
        toggleLike,
        ratePost,
        addPostComment,
        toggleSave,
        toggleFollow,
        createLocalPost,
        voteBattle,
        createGistThread,
        addGistComment,
        addGistReply,
        toggleGistReaction,
        markNotificationRead,
        markAllNotificationsRead,
        signInAsCreator,
        signInWithIdentifier,
        completeCreatorSetup,
        signOutDemo,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
};

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used within AppStateProvider');
  }
  return ctx;
}
