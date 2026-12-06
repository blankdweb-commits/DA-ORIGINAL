export type FeedTab =
  | 'For You'
  | 'Following'
  | 'Trending'
  | "Men's Fashion"
  | "Women's Fashion"
  | 'Streetwear'
  | 'Luxury'
  | 'Campus Drip';

export type FashionCategory =
  | 'Streetwear'
  | 'Ankara'
  | 'Traditional'
  | 'Corporate'
  | 'Casual'
  | 'Luxury'
  | 'Campus Drip'
  | 'Accessories';

export type GenderFocus = 'mens' | 'womens' | 'unisex';

export interface Creator {
  id: string;
  username: string;
  displayName: string;
  location: string;
  bio: string;
  category: FashionCategory;
  avatarUrl: string;
  coverAccent: string;
  coverImageUrl: string;
  followers: number;
  following: number;
  communityRating: number;
  battleWins: number;
  achievements: string[];
  verifiedStyle: boolean;
}

export interface PostComment {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  text: string;
  createdAt: string;
}

export interface FashionPost {
  id: string;
  creatorId: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  location: string;
  community: string;
  imageUrl: string;
  imageAlt: string;
  caption: string;
  hashtags: string[];
  category: FashionCategory;
  genderFocus: GenderFocus;
  likes: number;
  rating: number;
  ratingCount: number;
  comments: PostComment[];
  createdAt: string;
  trendingScore: number;
  isLocalDemo?: boolean;
}

export interface BattleContender {
  id: string;
  creatorUsername: string;
  creatorName: string;
  creatorAvatar: string;
  location: string;
  outfitTitle: string;
  caption: string;
  imageUrl: string;
  category: FashionCategory;
  votes: number;
}

export interface FashionBattle {
  id: string;
  title: string;
  roundLabel: string;
  endsInSeconds: number;
  contenderA: BattleContender;
  contenderB: BattleContender;
}

export type GistCategory =
  | 'The Tea'
  | 'Hot Takes'
  | 'Unpopular Opinions'
  | 'Defend Your Drip'
  | 'Celebrity Fashion'
  | 'Who Wore It Better?';

export interface GistReply {
  id: string;
  username: string;
  displayName: string;
  text: string;
  createdAt: string;
  likes: number;
}

export interface GistComment {
  id: string;
  username: string;
  displayName: string;
  text: string;
  createdAt: string;
  likes: number;
  replies: GistReply[];
}

export interface GistThread {
  id: string;
  category: GistCategory;
  title: string;
  body: string;
  authorUsername: string;
  authorName: string;
  authorLocation: string;
  createdAt: string;
  reactions: {
    fire: number;
    clap: number;
    sideEye: number;
  };
  comments: GistComment[];
}

export type NairaBudgetTier =
  | '₦35,000 – ₦90,000'
  | '₦90,000 – ₦250,000'
  | '₦250,000 – ₦600,000'
  | '₦600,000+';

export interface StyleFusionCriteria {
  inspiration: string;
  occasion: string;
  clothingStyle: FashionCategory;
  colorPreference: string;
  budgetRange: NairaBudgetTier;
}

export interface StyleRecommendation {
  id: string;
  title: string;
  subtitle: string;
  occasion: string;
  clothingStyle: FashionCategory;
  colorTags: string[];
  budgetRange: NairaBudgetTier;
  estimatedNaira: string;
  imageUrl: string;
  keyPieces: string[];
  stylingNotes: string;
}

export type NotificationType =
  | 'follower'
  | 'reaction'
  | 'comment'
  | 'battle_invite'
  | 'battle_result'
  | 'discussion';

export interface NotificationItem {
  id: string;
  type: NotificationType;
  actorUsername: string;
  actorName: string;
  actorAvatar: string;
  message: string;
  targetRoute: string;
  createdAt: string;
  isRead: boolean;
}

export interface AIChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export interface AIPersonality {
  id: string;
  name: string;
  roleTitle: string;
  badgeLabel: 'FICTIONAL AI PERSONA';
  specialty: string;
  toneDescription: string;
  avatarInitials: string;
  accentColor: string;
  samplePrompts: string[];
  conversations: Record<string, AIChatMessage[]>;
}

export type GrowthMetricKey = 'outfitPosts' | 'courtVotes' | 'styleSaves';

export interface DailyGrowthPoint {
  dayIndex: number;
  dateLabel: string;
  outfitPosts: number;
  courtVotes: number;
  styleSaves: number;
}

export interface HashtagTrendMetric {
  hashtag: string;
  category: FashionCategory;
  posts30d: number;
  growthPercent: number;
  engagementScore: number;
}

