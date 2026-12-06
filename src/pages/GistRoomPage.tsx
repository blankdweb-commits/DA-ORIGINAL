import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Flame, HandMetal, MessageSquare, Plus, Send } from 'lucide-react';
import { GIST_CATEGORIES } from '../data/mockData';
import { GistCategory } from '../types/fashion';
import { useAppState } from '../context/AppStateContext';

export const GistRoomPage: React.FC = () => {
  const {
    gistThreads,
    reactedGistIds,
    createGistThread,
    addGistComment,
    addGistReply,
    toggleGistReaction,
  } = useAppState();

  const [selectedCategory, setSelectedCategory] = useState<GistCategory | 'All'>('All');
  const [composerOpen, setComposerOpen] = useState(false);
  const [newCategory, setNewCategory] = useState<GistCategory>('Hot Takes');
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [formError, setFormError] = useState('');

  const [expandedThreadIds, setExpandedThreadIds] = useState<string[]>(['g1']);
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});
  const [replyTarget, setReplyTarget] = useState<{ threadId: string; commentId: string } | null>(
    null
  );
  const [replyDraft, setReplyDraft] = useState('');

  const visibleThreads =
    selectedCategory === 'All'
      ? gistThreads
      : gistThreads.filter((thread) => thread.category === selectedCategory);

  const toggleExpandThread = (threadId: string) => {
    setExpandedThreadIds((prev) =>
      prev.includes(threadId) ? prev.filter((id) => id !== threadId) : [...prev, threadId]
    );
  };

  const handleCreateThread = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTitle.trim().length < 6 || newBody.trim().length < 12) {
      setFormError('Enter a headline (at least 6 characters) and your take (at least 12 characters).');
      return;
    }
    const created = createGistThread({
      category: newCategory,
      title: newTitle,
      body: newBody,
    });
    setNewTitle('');
    setNewBody('');
    setFormError('');
    setComposerOpen(false);
    setExpandedThreadIds((prev) => [created.id, ...prev]);
  };

  const handleAddComment = (threadId: string, e: React.FormEvent) => {
    e.preventDefault();
    const text = commentDrafts[threadId] || '';
    if (!text.trim()) return;
    addGistComment(threadId, text);
    setCommentDrafts((prev) => ({ ...prev, [threadId]: '' }));
  };

  const handleAddReply = (threadId: string, commentId: string, e: React.FormEvent) => {
    e.preventDefault();
    if (!replyDraft.trim()) return;
    addGistReply(threadId, commentId, replyDraft);
    setReplyDraft('');
    setReplyTarget(null);
  };

  return (
    <div className="space-y-6">
      <header className="pb-4 border-b border-white/[0.08] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#F5B942]">Fashion Discourse &amp; Debates</p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#F8FAFC] mt-1 tracking-tight">
            Gist Room
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setComposerOpen((prev) => !prev)}
          className="px-4 py-2.5 rounded-xl bg-[#9333EA] hover:bg-[#A855F7] text-xs font-semibold text-[#F8FAFC] inline-flex items-center gap-1.5 transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>{composerOpen ? 'Close Composer' : 'Start a Thread'}</span>
        </button>
      </header>

      {/* New Thread Composer */}
      {composerOpen && (
        <form
          onSubmit={handleCreateThread}
          className="bg-[#191925] border border-[#9333EA]/40 rounded-2xl p-5 space-y-4"
        >
          <h2 className="font-editorial text-lg font-bold text-[#F8FAFC]">
            Drop New Fashion Gist
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="gist-category" className="block text-xs font-semibold text-[#F8FAFC]">
                Category
              </label>
              <select
                id="gist-category"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as GistCategory)}
                className="w-full bg-[#12121B] border border-white/[0.1] rounded-xl px-3 py-2 text-xs text-[#F8FAFC] focus:outline-none focus:border-[#A855F7]"
              >
                {GIST_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2 space-y-1.5">
              <label htmlFor="gist-title" className="block text-xs font-semibold text-[#F8FAFC]">
                Thread Headline
              </label>
              <input
                id="gist-title"
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. Are sculptural Aso-Oke blazers replacing traditional capes?"
                className="w-full bg-[#12121B] border border-white/[0.1] rounded-xl px-3 py-2 text-xs text-[#F8FAFC] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#A855F7]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="gist-body" className="block text-xs font-semibold text-[#F8FAFC]">
              Your Take
            </label>
            <textarea
              id="gist-body"
              rows={3}
              value={newBody}
              onChange={(e) => setNewBody(e.target.value)}
              placeholder="Share your perspective with the community..."
              className="w-full bg-[#12121B] border border-white/[0.1] rounded-xl px-3 py-2 text-xs text-[#F8FAFC] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#A855F7]"
            />
          </div>

          {formError && (
            <p className="text-xs text-rose-400" role="alert">
              {formError}
            </p>
          )}

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setComposerOpen(false)}
              className="px-4 py-2 rounded-xl bg-[#12121B] border border-white/[0.1] text-xs font-semibold text-[#A1A1AA] hover:text-[#F8FAFC]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#9333EA] hover:bg-[#A855F7] text-xs font-semibold text-[#F8FAFC]"
            >
              Publish Thread
            </button>
          </div>
        </form>
      )}

      {/* Category Filter Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        <button
          type="button"
          onClick={() => setSelectedCategory('All')}
          className={`px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
            selectedCategory === 'All'
              ? 'bg-[#9333EA] text-[#F8FAFC]'
              : 'bg-[#12121B] text-[#A1A1AA] hover:text-[#F8FAFC] border border-white/[0.08]'
          }`}
        >
          All Discussions
        </button>
        {GIST_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelectedCategory(category)}
            className={`px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              selectedCategory === category
                ? 'bg-[#9333EA] text-[#F8FAFC]'
                : 'bg-[#12121B] text-[#A1A1AA] hover:text-[#F8FAFC] border border-white/[0.08]'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Threads List */}
      <div className="space-y-4">
        {visibleThreads.map((thread) => {
          const isExpanded = expandedThreadIds.includes(thread.id);
          const userReactions = reactedGistIds[thread.id] ?? [];

          return (
            <article
              key={thread.id}
              className="bg-[#191925] border border-white/[0.08] rounded-2xl p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A1A1AA]">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-[#F5B942]">{thread.category}</span>
                  <span aria-hidden="true">·</span>
                  <Link
                    to={`/profile/${thread.authorUsername}`}
                    className="text-[#F8FAFC] hover:text-[#F5B942] font-medium"
                  >
                    {thread.authorName}
                  </Link>
                  <span aria-hidden="true">·</span>
                  <span>{thread.authorLocation}</span>
                </div>
                <span>{thread.createdAt}</span>
              </div>

              <h2 className="font-editorial text-xl font-bold text-[#F8FAFC] leading-snug">
                {thread.title}
              </h2>
              <p className="text-sm text-[#F8FAFC]/85 leading-relaxed">{thread.body}</p>

              {/* Reactions & Comments Toggle */}
              <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06]">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => toggleGistReaction(thread.id, 'fire')}
                    aria-label="React Fire"
                    className={`min-h-[38px] px-3 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 transition-colors ${
                      userReactions.includes('fire')
                        ? 'bg-[#F5B942]/15 text-[#F5B942]'
                        : 'bg-[#12121B] text-[#A1A1AA] hover:text-[#F8FAFC]'
                    }`}
                  >
                    <Flame className="w-3.5 h-3.5" />
                    <span className="tabular-nums">{thread.reactions.fire}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleGistReaction(thread.id, 'clap')}
                    aria-label="React Respect"
                    className={`min-h-[38px] px-3 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 transition-colors ${
                      userReactions.includes('clap')
                        ? 'bg-[#9333EA]/20 text-[#A855F7]'
                        : 'bg-[#12121B] text-[#A1A1AA] hover:text-[#F8FAFC]'
                    }`}
                  >
                    <HandMetal className="w-3.5 h-3.5" />
                    <span className="tabular-nums">{thread.reactions.clap}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleGistReaction(thread.id, 'sideEye')}
                    aria-label="React Hot Debate"
                    className={`min-h-[38px] px-3 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 transition-colors ${
                      userReactions.includes('sideEye')
                        ? 'bg-rose-500/15 text-rose-300'
                        : 'bg-[#12121B] text-[#A1A1AA] hover:text-[#F8FAFC]'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span className="tabular-nums">{thread.reactions.sideEye}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => toggleExpandThread(thread.id)}
                  className="min-h-[38px] px-3 rounded-xl text-xs font-semibold text-[#A855F7] hover:text-[#F5B942] inline-flex items-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span className="tabular-nums">
                    {thread.comments.length} {thread.comments.length === 1 ? 'Comment' : 'Comments'}
                  </span>
                </button>
              </div>

              {/* Comments & Replies Drawer */}
              {isExpanded && (
                <div className="pt-3 border-t border-white/[0.06] space-y-3">
                  {thread.comments.length === 0 ? (
                    <p className="text-xs text-[#A1A1AA]">
                      No comments yet. Start the debate below.
                    </p>
                  ) : (
                    <ul className="space-y-3">
                      {thread.comments.map((comment) => (
                        <li key={comment.id} className="bg-[#12121B] rounded-xl p-3 space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <Link
                              to={`/profile/${comment.username}`}
                              className="font-semibold text-[#F8FAFC] hover:text-[#F5B942]"
                            >
                              {comment.displayName}
                            </Link>
                            <span className="text-[#A1A1AA]">{comment.createdAt}</span>
                          </div>
                          <p className="text-xs text-[#F8FAFC]/90 leading-relaxed">{comment.text}</p>
                          <button
                            type="button"
                            onClick={() =>
                              setReplyTarget(
                                replyTarget?.commentId === comment.id
                                  ? null
                                  : { threadId: thread.id, commentId: comment.id }
                              )
                            }
                            className="text-[11px] font-semibold text-[#A855F7] hover:text-[#F5B942]"
                          >
                            Reply
                          </button>

                          {comment.replies.length > 0 && (
                            <ul className="pl-4 pt-2 border-t border-white/[0.06] space-y-2">
                              {comment.replies.map((reply) => (
                                <li key={reply.id} className="text-xs space-y-0.5">
                                  <div className="flex items-center gap-2">
                                    <span className="font-semibold text-[#F8FAFC]">
                                      {reply.displayName}
                                    </span>
                                    <span className="text-[#A1A1AA]">{reply.createdAt}</span>
                                  </div>
                                  <p className="text-[#A1A1AA]">{reply.text}</p>
                                </li>
                              ))}
                            </ul>
                          )}

                          {replyTarget?.commentId === comment.id && (
                            <form
                              onSubmit={(e) => handleAddReply(thread.id, comment.id, e)}
                              className="flex gap-2 pt-1"
                            >
                              <input
                                type="text"
                                value={replyDraft}
                                onChange={(e) => setReplyDraft(e.target.value)}
                                placeholder={`Reply to ${comment.displayName}...`}
                                className="flex-1 bg-[#191925] border border-white/[0.1] rounded-lg px-3 py-1.5 text-xs text-[#F8FAFC] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#A855F7]"
                              />
                              <button
                                type="submit"
                                className="px-3 py-1.5 rounded-lg bg-[#9333EA] text-xs font-semibold text-[#F8FAFC]"
                              >
                                Send
                              </button>
                            </form>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}

                  <form onSubmit={(e) => handleAddComment(thread.id, e)} className="flex gap-2">
                    <label htmlFor={`gist-comment-${thread.id}`} className="sr-only">
                      Add comment to thread
                    </label>
                    <input
                      id={`gist-comment-${thread.id}`}
                      type="text"
                      value={commentDrafts[thread.id] || ''}
                      onChange={(e) =>
                        setCommentDrafts((prev) => ({ ...prev, [thread.id]: e.target.value }))
                      }
                      placeholder="Add your argument to the Gist Room..."
                      className="flex-1 bg-[#12121B] border border-white/[0.1] rounded-xl px-3.5 py-2 text-xs text-[#F8FAFC] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#A855F7]"
                    />
                    <button
                      type="submit"
                      className="px-3.5 py-2 rounded-xl bg-[#9333EA] hover:bg-[#A855F7] text-xs font-semibold text-[#F8FAFC] inline-flex items-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Reply</span>
                    </button>
                  </form>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};
