import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bell,
  CheckCheck,
  MessageCircle,
  MessageSquare,
  Scale,
  Star,
  Trophy,
  UserPlus,
} from 'lucide-react';
import { NotificationType } from '../types/fashion';
import { useAppState } from '../context/AppStateContext';
import { countUnreadNotifications } from '../utils/fashionLogic';
import { AvatarMark } from '../components/AvatarMark';

const FILTER_OPTIONS: { label: string; value: NotificationType | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Followers', value: 'follower' },
  { label: 'Reactions', value: 'reaction' },
  { label: 'Comments', value: 'comment' },
  { label: 'Battle Invites', value: 'battle_invite' },
  { label: 'Battle Results', value: 'battle_result' },
  { label: 'Discussions', value: 'discussion' },
];

function getNotificationIcon(type: NotificationType) {
  switch (type) {
    case 'follower':
      return <UserPlus className="w-4 h-4 text-[#A855F7]" />;
    case 'reaction':
      return <Star className="w-4 h-4 text-[#F5B942]" />;
    case 'comment':
      return <MessageCircle className="w-4 h-4 text-[#A855F7]" />;
    case 'battle_invite':
      return <Scale className="w-4 h-4 text-[#F5B942]" />;
    case 'battle_result':
      return <Trophy className="w-4 h-4 text-[#F5B942]" />;
    case 'discussion':
      return <MessageSquare className="w-4 h-4 text-[#A855F7]" />;
  }
}

export const NotificationsPage: React.FC = () => {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useAppState();
  const [activeFilter, setActiveFilter] = useState<NotificationType | 'all'>('all');

  const unreadCount = countUnreadNotifications(notifications);
  const filteredNotifications =
    activeFilter === 'all'
      ? notifications
      : notifications.filter((item) => item.type === activeFilter);

  return (
    <div className="space-y-6">
      <header className="pb-4 border-b border-white/[0.08] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#F5B942]">Activity &amp; Alerts</p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#F8FAFC] mt-1 tracking-tight">
            Notifications
          </h1>
        </div>

        <button
          type="button"
          onClick={markAllNotificationsRead}
          disabled={unreadCount === 0}
          className={`px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 self-start sm:self-auto transition-colors ${
            unreadCount === 0
              ? 'bg-[#12121B] text-[#A1A1AA] border border-white/[0.08] cursor-not-allowed'
              : 'bg-[#9333EA] hover:bg-[#A855F7] text-[#F8FAFC]'
          }`}
        >
          <CheckCheck className="w-4 h-4" />
          <span>Mark All Read ({unreadCount})</span>
        </button>
      </header>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {FILTER_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => setActiveFilter(opt.value)}
            className={`px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              activeFilter === opt.value
                ? 'bg-[#9333EA] text-[#F8FAFC]'
                : 'bg-[#12121B] text-[#A1A1AA] hover:text-[#F8FAFC] border border-white/[0.08]'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      {filteredNotifications.length === 0 ? (
        <div className="bg-[#191925] border border-white/[0.08] rounded-2xl p-8 text-center space-y-2">
          <Bell className="w-6 h-6 text-[#A1A1AA] mx-auto" />
          <p className="text-sm text-[#F8FAFC] font-medium">No notifications in this category.</p>
        </div>
      ) : (
        <ul className="space-y-2.5">
          {filteredNotifications.map((item) => (
            <li
              key={item.id}
              className={`rounded-2xl border p-4 transition-colors ${
                item.isRead
                  ? 'bg-[#12121B] border-white/[0.06]'
                  : 'bg-[#191925] border-[#9333EA]/40'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <AvatarMark
                    src={item.actorAvatar}
                    name={item.actorName}
                    size="md"
                    ringColor={item.isRead ? 'subtle' : 'gold'}
                  />
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2 text-xs">
                      {getNotificationIcon(item.type)}
                      <span className="font-semibold text-[#F8FAFC]">{item.actorName}</span>
                      <span className="text-[#A1A1AA]">{item.createdAt}</span>
                      {!item.isRead && (
                        <span className="text-[#F5B942] font-semibold">Unread</span>
                      )}
                    </div>
                    <p className="text-sm text-[#F8FAFC]/90 leading-relaxed">{item.message}</p>
                    <div className="flex items-center gap-4 pt-1 text-xs">
                      <Link
                        to={item.targetRoute}
                        onClick={() => markNotificationRead(item.id)}
                        className="font-semibold text-[#A855F7] hover:text-[#F5B942]"
                      >
                        Open
                      </Link>
                      {!item.isRead && (
                        <button
                          type="button"
                          onClick={() => markNotificationRead(item.id)}
                          className="text-[#A1A1AA] hover:text-[#F8FAFC]"
                        >
                          Mark as read
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
