import {
  DailyGrowthPoint,
  FashionBattle,
  FashionCategory,
  FashionPost,
  FeedTab,
  GrowthMetricKey,
  HashtagTrendMetric,
  NotificationItem,
  StyleFusionCriteria,
  StyleRecommendation,
} from '../types/fashion';

export function filterPostsByTab(
  posts: FashionPost[],
  tab: FeedTab,
  followingIds: string[],
  searchQuery = ''
): FashionPost[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  let filtered = posts.filter((post) => {
    switch (tab) {
      case 'For You':
        return true;
      case 'Following':
        return followingIds.includes(post.creatorId);
      case 'Trending':
        return post.trendingScore >= 90 || post.likes >= 300;
      case "Men's Fashion":
        return post.genderFocus === 'mens' || post.genderFocus === 'unisex';
      case "Women's Fashion":
        return post.genderFocus === 'womens' || post.genderFocus === 'unisex';
      case 'Streetwear':
        return post.category === 'Streetwear';
      case 'Luxury':
        return post.category === 'Luxury' || post.category === 'Ankara';
      case 'Campus Drip':
        return post.category === 'Campus Drip';
      default:
        return true;
    }
  });

  if (tab === 'Trending') {
    filtered = [...filtered].sort((a, b) => b.trendingScore - a.trendingScore);
  }

  if (normalizedQuery.length > 0) {
    filtered = filtered.filter((post) => {
      const haystack = [
        post.displayName,
        post.username,
        post.location,
        post.community,
        post.caption,
        post.category,
        ...post.hashtags,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }

  return filtered;
}

export function computeUpdatedRating(
  currentAvg: number,
  currentCount: number,
  newRating: number,
  previousUserRating?: number
): { rating: number; ratingCount: number } {
  const clamped = Math.max(1, Math.min(5, newRating));
  if (previousUserRating !== undefined) {
    if (currentCount <= 0) {
      return { rating: Number(clamped.toFixed(1)), ratingCount: 1 };
    }
    const total = currentAvg * currentCount - previousUserRating + clamped;
    return {
      rating: Number((total / currentCount).toFixed(1)),
      ratingCount: currentCount,
    };
  }

  const nextCount = currentCount + 1;
  const total = currentAvg * currentCount + clamped;
  return {
    rating: Number((total / nextCount).toFixed(1)),
    ratingCount: nextCount,
  };
}

export function parseHashtags(rawInput: string): string[] {
  const tokens = rawInput
    .split(/[\s,]+/)
    .map((token) => token.trim())
    .filter(Boolean)
    .map((token) => (token.startsWith('#') ? token : `#${token}`));

  return Array.from(new Set(tokens)).slice(0, 8);
}

export interface CreatePostValidationInput {
  imageUrl: string;
  caption: string;
  category: FashionCategory | '';
  location: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<'imageUrl' | 'caption' | 'category' | 'location', string>>;
}

export function validateCreatePostForm(input: CreatePostValidationInput): ValidationResult {
  const errors: ValidationResult['errors'] = {};

  if (!input.imageUrl.trim()) {
    errors.imageUrl = 'Please select an outfit image before publishing.';
  }
  if (input.caption.trim().length < 8) {
    errors.caption = 'Add a caption of at least 8 characters describing your outfit.';
  }
  if (!input.category) {
    errors.category = 'Choose a fashion category.';
  }
  if (input.location.trim().length < 2) {
    errors.location = 'Enter your city or fashion community (e.g. Lekki, Lagos).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export interface VoteOutcome {
  accepted: boolean;
  reason?: string;
  updatedBattle: FashionBattle;
  percentA: number;
  percentB: number;
  leader: 'A' | 'B' | 'tie';
}

export function getBattleStats(battle: FashionBattle): {
  totalVotes: number;
  percentA: number;
  percentB: number;
  leader: 'A' | 'B' | 'tie';
} {
  const totalVotes = battle.contenderA.votes + battle.contenderB.votes;
  if (totalVotes === 0) {
    return { totalVotes: 0, percentA: 50, percentB: 50, leader: 'tie' };
  }
  const percentA = Math.round((battle.contenderA.votes / totalVotes) * 100);
  const percentB = 100 - percentA;
  const leader =
    battle.contenderA.votes === battle.contenderB.votes
      ? 'tie'
      : battle.contenderA.votes > battle.contenderB.votes
        ? 'A'
        : 'B';

  return { totalVotes, percentA, percentB, leader };
}

export function castCourtVote(
  battle: FashionBattle,
  contenderChoice: 'A' | 'B',
  votedBattleMap: Record<string, 'A' | 'B'>
): VoteOutcome {
  if (votedBattleMap[battle.id]) {
    const existingStats = getBattleStats(battle);
    return {
      accepted: false,
      reason: 'You have already voted in this sample battle.',
      updatedBattle: battle,
      percentA: existingStats.percentA,
      percentB: existingStats.percentB,
      leader: existingStats.leader,
    };
  }

  const updatedBattle: FashionBattle = {
    ...battle,
    contenderA: {
      ...battle.contenderA,
      votes: contenderChoice === 'A' ? battle.contenderA.votes + 1 : battle.contenderA.votes,
    },
    contenderB: {
      ...battle.contenderB,
      votes: contenderChoice === 'B' ? battle.contenderB.votes + 1 : battle.contenderB.votes,
    },
  };

  const stats = getBattleStats(updatedBattle);
  return {
    accepted: true,
    updatedBattle,
    percentA: stats.percentA,
    percentB: stats.percentB,
    leader: stats.leader,
  };
}

export function generateStyleRecommendations(
  criteria: StyleFusionCriteria,
  catalog: StyleRecommendation[]
): StyleRecommendation[] {
  const scored = catalog.map((item) => {
    let score = 0;
    if (item.clothingStyle === criteria.clothingStyle) score += 5;
    if (item.budgetRange === criteria.budgetRange) score += 4;
    if (item.occasion.toLowerCase().includes(criteria.occasion.toLowerCase())) score += 3;
    const colorMatch = item.colorTags.some((tag) =>
      criteria.colorPreference.toLowerCase().includes(tag.toLowerCase())
    );
    if (colorMatch) score += 3;
    if (
      criteria.inspiration.trim() &&
      (item.title.toLowerCase().includes(criteria.inspiration.toLowerCase()) ||
        item.stylingNotes.toLowerCase().includes(criteria.inspiration.toLowerCase()))
    ) {
      score += 2;
    }
    return { item, score };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((entry) => entry.item);
}

export function countUnreadNotifications(notifications: NotificationItem[]): number {
  return notifications.filter((item) => !item.isRead).length;
}

export function formatCountdown(totalSeconds: number): string {
  const clamped = Math.max(0, totalSeconds);
  const hrs = Math.floor(clamped / 3600);
  const mins = Math.floor((clamped % 3600) / 60);
  const secs = clamped % 60;
  return [hrs, mins, secs].map((unit) => String(unit).padStart(2, '0')).join(':');
}

export interface GrowthSummary {
  total: number;
  dailyAverage: number;
  peakPoint: DailyGrowthPoint;
  growthPercent: number;
}

export function computeGrowthSummary(
  points: DailyGrowthPoint[],
  metric: GrowthMetricKey
): GrowthSummary {
  if (points.length === 0) {
    return {
      total: 0,
      dailyAverage: 0,
      peakPoint: { dayIndex: 1, dateLabel: 'N/A', outfitPosts: 0, courtVotes: 0, styleSaves: 0 },
      growthPercent: 0,
    };
  }

  let total = 0;
  let peakPoint = points[0];
  for (const pt of points) {
    total += pt[metric];
    if (pt[metric] > peakPoint[metric]) {
      peakPoint = pt;
    }
  }

  const firstWeek = points.slice(0, Math.min(7, points.length));
  const lastWeek = points.slice(Math.max(0, points.length - 7));
  const firstAvg = firstWeek.reduce((sum, pt) => sum + pt[metric], 0) / firstWeek.length;
  const lastAvg = lastWeek.reduce((sum, pt) => sum + pt[metric], 0) / lastWeek.length;
  const growthPercent = firstAvg > 0 ? Math.round(((lastAvg - firstAvg) / firstAvg) * 100) : 0;

  return {
    total,
    dailyAverage: Math.round(total / points.length),
    peakPoint,
    growthPercent,
  };
}

export function sortHashtagsByMetric(
  hashtags: HashtagTrendMetric[],
  sortBy: 'volume' | 'growth'
): HashtagTrendMetric[] {
  return [...hashtags].sort((a, b) =>
    sortBy === 'volume' ? b.posts30d - a.posts30d : b.growthPercent - a.growthPercent
  );
}

export function normalizeUsername(raw: string): string {
  return raw
    .trim()
    .replace(/^@+/, '')
    .toLowerCase()
    .replace(/[^a-z0-9._]/g, '');
}

export interface SignInValidationResult {
  valid: boolean;
  errors: Partial<Record<'identifier' | 'passphrase', string>>;
}

export function validateSignInForm(input: {
  identifier: string;
  passphrase: string;
}): SignInValidationResult {
  const errors: SignInValidationResult['errors'] = {};
  const cleaned = input.identifier.trim();

  if (cleaned.length < 3) {
    errors.identifier = 'Enter a creator handle (e.g. @tobi.lagos) or email address.';
  }
  if (input.passphrase.trim().length < 6) {
    errors.passphrase = 'Enter a demo passphrase of at least 6 characters.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export interface ProfileSetupInput {
  displayName: string;
  username: string;
  location: string;
  category: FashionCategory | '';
  bio: string;
}

export interface ProfileSetupValidationResult {
  valid: boolean;
  errors: Partial<Record<'displayName' | 'username' | 'location' | 'category' | 'bio', string>>;
}

export function validateProfileSetupForm(
  input: ProfileSetupInput
): ProfileSetupValidationResult {
  const errors: ProfileSetupValidationResult['errors'] = {};

  if (input.displayName.trim().length < 2) {
    errors.displayName = 'Display name must be at least 2 characters.';
  }
  const cleanHandle = normalizeUsername(input.username);
  if (cleanHandle.length < 3) {
    errors.username = 'Handle must be at least 3 letters, numbers, dots, or underscores.';
  }
  if (input.location.trim().length < 2) {
    errors.location = 'Enter your city or neighborhood (e.g. Ikoyi, Lagos).';
  }
  if (!input.category) {
    errors.category = 'Select your primary fashion category.';
  }
  if (input.bio.trim().length < 10) {
    errors.bio = 'Write a short bio of at least 10 characters.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

