import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  Bell,
  Bookmark,
  Bot,
  Compass,
  Flame,
  Home,
  LogIn,
  Menu,
  MessageSquare,
  PlusSquare,
  Scale,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { countUnreadNotifications } from '../utils/fashionLogic';
import { TRENDING_HASHTAGS } from '../data/mockData';
import { AvatarMark } from './AvatarMark';
import { FashionImage } from './FashionImage';

interface NavItem {
  label: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, notifications, savedPostIds, battles } = useAppState();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const unreadCount = countUnreadNotifications(notifications);
  const spotlightBattle = battles[0];

  const primaryNavItems: NavItem[] = [
    { label: 'Home / Stream', to: '/', icon: Home },
    { label: 'Explore', to: '/explore', icon: Compass },
    { label: 'Create Post', to: '/create', icon: PlusSquare },
    { label: 'Fashion Court', to: '/court', icon: Scale },
    { label: 'Gist Room', to: '/gist', icon: MessageSquare },
    { label: 'Style Fusion', to: '/fusion', icon: Sparkles },
    { label: 'Notifications', to: '/notifications', icon: Bell, badge: unreadCount },
    { label: 'Saved', to: '/saved', icon: Bookmark, badge: savedPostIds.length },
    { label: 'Profile', to: '/profile', icon: User },
    { label: 'AI Personalities', to: '/ai-personalities', icon: Bot },
    { label: 'Sign In & Setup', to: '/sign-in', icon: LogIn },
  ];

  const mobileBottomItems = [
    { label: 'Stream', to: '/', icon: Home },
    { label: 'Explore', to: '/explore', icon: Compass },
    { label: 'Create', to: '/create', icon: PlusSquare },
    { label: 'Court', to: '/court', icon: Scale },
    { label: 'Profile', to: '/profile', icon: User },
  ];

  return (
    <div className="min-h-screen bg-[#09090F] text-[#F8FAFC] flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside
        aria-label="Primary Navigation"
        className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:left-0 bg-[#12121B] border-r border-white/[0.08] px-4 py-6 z-30"
      >
        <div className="px-2 mb-6">
          <Link to="/" className="block focus-visible:outline-2 focus-visible:outline-[#A855F7] rounded">
            <span className="font-editorial text-2xl font-bold tracking-tight text-[#F8FAFC]">
              Da Original
            </span>
          </Link>
          <p className="text-xs text-[#A1A1AA] mt-1">Wear It. Show It. Defend It.</p>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto no-scrollbar">
          {primaryNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#A855F7] ${
                    isActive
                      ? 'bg-[#9333EA]/20 text-[#F8FAFC] border border-[#9333EA]/40'
                      : 'text-[#A1A1AA] hover:text-[#F8FAFC] hover:bg-white/[0.04] border border-transparent'
                  }`
                }
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </span>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span className="text-xs font-mono tabular-nums text-[#F5B942]">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="pt-4 mt-4 border-t border-white/[0.08]">
          <Link
            to="/profile"
            className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/[0.04] transition-colors"
          >
            <AvatarMark
              src={currentUser.avatarUrl}
              name={currentUser.displayName}
              size="md"
              ringColor="purple"
            />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#F8FAFC] truncate">
                {currentUser.displayName}
              </p>
              <p className="text-xs text-[#A1A1AA] truncate">@{currentUser.username}</p>
            </div>
          </Link>
        </div>
      </aside>

      {/* Mobile Compact Top Bar (48px height to respect <= 15% sticky cap) */}
      <header className="lg:hidden sticky top-0 z-30 h-12 bg-[#09090F]/95 backdrop-blur-md border-b border-white/[0.08] px-4 flex items-center justify-between">
        <Link to="/" className="font-editorial text-lg font-bold tracking-tight text-[#F8FAFC] whitespace-nowrap">
          Da Original
        </Link>
        <div className="flex items-center gap-1">
          <Link
            to="/notifications"
            aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ''}`}
            className="relative min-w-[44px] min-h-[44px] flex items-center justify-center text-[#A1A1AA] hover:text-[#F8FAFC]"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 bg-[#09090F] px-1 rounded text-[10px] font-mono tabular-nums font-bold text-[#F5B942] leading-tight">
                {unreadCount}
              </span>
            )}
          </Link>
          <Link
            to="/saved"
            aria-label="Saved outfits"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#A1A1AA] hover:text-[#F8FAFC]"
          >
            <Bookmark className="w-5 h-5" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#F8FAFC]"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer for full 10-route access */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
          />
          <div className="relative ml-auto w-72 max-w-[85vw] bg-[#12121B] h-full border-l border-white/[0.08] p-5 flex flex-col z-10 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="font-editorial text-xl font-bold text-[#F8FAFC]">Da Original</p>
                <p className="text-xs text-[#A1A1AA]">Wear It. Show It. Defend It.</p>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#A1A1AA] hover:text-[#F8FAFC]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="space-y-1 flex-1">
              {primaryNavItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-3 py-3 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#9333EA]/20 text-[#F8FAFC] border border-[#9333EA]/40'
                          : 'text-[#A1A1AA] hover:text-[#F8FAFC] hover:bg-white/[0.04]'
                      }`
                    }
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </span>
                    {typeof item.badge === 'number' && item.badge > 0 && (
                      <span className="text-xs font-mono tabular-nums text-[#F5B942]">
                        {item.badge}
                      </span>
                    )}
                  </NavLink>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* Main Content + Desktop Right Editorial Rail */}
      <div className="flex-1 lg:pl-64 flex min-w-0">
        <main className="flex-1 min-w-0 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-20 lg:pb-12">
          {children}
        </main>

        {/* Desktop Right Rail */}
        <aside
          aria-label="Editorial Highlights"
          className="hidden xl:block w-80 shrink-0 border-l border-white/[0.08] bg-[#12121B]/50 p-6 space-y-6"
        >
          {/* Featured Fashion Court */}
          {spotlightBattle && (
            <section className="bg-[#191925] border border-white/[0.08] rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
                <span className="font-semibold text-[#F5B942]">Fashion Court Live</span>
                <span>{spotlightBattle.roundLabel}</span>
              </div>
              <h2 className="font-editorial text-base font-semibold text-[#F8FAFC]">
                {spotlightBattle.title}
              </h2>
              <div className="grid grid-cols-2 gap-2">
                <FashionImage
                  src={spotlightBattle.contenderA.imageUrl}
                  alt={spotlightBattle.contenderA.outfitTitle}
                  aspectClassName="aspect-[3/4]"
                  className="rounded-xl"
                />
                <FashionImage
                  src={spotlightBattle.contenderB.imageUrl}
                  alt={spotlightBattle.contenderB.outfitTitle}
                  aspectClassName="aspect-[3/4]"
                  className="rounded-xl"
                />
              </div>
              <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
                <span>@{spotlightBattle.contenderA.creatorUsername}</span>
                <span className="text-[#F5B942] font-semibold">vs</span>
                <span>@{spotlightBattle.contenderB.creatorUsername}</span>
              </div>
              <Link
                to="/court"
                className="block w-full text-center py-2.5 px-4 rounded-xl bg-[#9333EA] hover:bg-[#A855F7] text-[#F8FAFC] text-xs font-semibold transition-colors"
              >
                Cast Your Vote
              </Link>
            </section>
          )}

          {/* Trending Hashtags */}
          <section className="bg-[#191925] border border-white/[0.08] rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-[#F5B942]" aria-hidden="true" />
              <h2 className="text-sm font-semibold text-[#F8FAFC]">Trending in Nigeria</h2>
            </div>
            <div className="flex flex-wrap gap-x-3 gap-y-2">
              {TRENDING_HASHTAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => navigate(`/explore?tag=${encodeURIComponent(tag)}`)}
                  className="text-xs text-[#A855F7] hover:text-[#F5B942] transition-colors font-medium"
                >
                  {tag}
                </button>
              ))}
            </div>
          </section>

          {/* AI Personalities Spotlight */}
          <section className="bg-[#191925] border border-white/[0.08] rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
              <span className="font-semibold text-[#F8FAFC]">Fictional AI Stylists</span>
              <span className="text-[#A855F7]">AI Showcase</span>
            </div>
            <p className="text-xs text-[#A1A1AA] leading-relaxed">
              Read sample fashion critiques from Inspector Bello, Madame Adanna, Prof. Kola, and Tunde Saver.
            </p>
            <Link
              to="/ai-personalities"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5B942] hover:underline"
            >
              <span>Explore AI Personalities</span>
            </Link>
          </section>
        </aside>
      </div>

      {/* Mobile Bottom Navigation Bar (56px height) */}
      <nav
        aria-label="Mobile Navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 h-14 bg-[#12121B]/95 backdrop-blur-md border-t border-white/[0.08] grid grid-cols-5 items-center"
      >
        {mobileBottomItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center h-full min-h-[44px] text-[10px] font-medium transition-colors ${
                  isActive ? 'text-[#F5B942]' : 'text-[#A1A1AA] hover:text-[#F8FAFC]'
                }`
              }
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
};
