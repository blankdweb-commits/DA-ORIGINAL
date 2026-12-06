import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, CheckCircle2, Clock, RefreshCw, Scale, Trophy } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { formatCountdown, getBattleStats } from '../utils/fashionLogic';
import { AvatarMark } from '../components/AvatarMark';
import { FashionImage } from '../components/FashionImage';

export const FashionCourtPage: React.FC = () => {
  const { battles, votedBattles, voteBattle } = useAppState();
  const [activeIndex, setActiveIndex] = useState(0);
  const [showResultsOverride, setShowResultsOverride] = useState(false);
  const [rematchRequestedIds, setRematchRequestedIds] = useState<string[]>([]);
  const [voteNotice, setVoteNotice] = useState('');

  const activeBattle = battles[activeIndex] ?? battles[0];
  const [secondsLeft, setSecondsLeft] = useState(activeBattle?.endsInSeconds ?? 3600);

  useEffect(() => {
    setSecondsLeft(activeBattle?.endsInSeconds ?? 3600);
    setShowResultsOverride(false);
    setVoteNotice('');
  }, [activeBattle?.id, activeBattle?.endsInSeconds]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (!activeBattle) {
    return null;
  }

  const userVote = votedBattles[activeBattle.id];
  const stats = getBattleStats(activeBattle);
  const showResults = Boolean(userVote) || showResultsOverride;
  const rematchQueued = rematchRequestedIds.includes(activeBattle.id);

  const winner =
    stats.leader === 'A'
      ? activeBattle.contenderA
      : stats.leader === 'B'
        ? activeBattle.contenderB
        : null;
  const runnerUp =
    stats.leader === 'A'
      ? activeBattle.contenderB
      : stats.leader === 'B'
        ? activeBattle.contenderA
        : null;

  const handleVote = (choice: 'A' | 'B') => {
    const result = voteBattle(activeBattle.id, choice);
    if (!result.accepted) {
      setVoteNotice(result.reason || 'You already voted in this sample battle.');
      return;
    }
    setVoteNotice('Vote recorded locally. Results unlocked below.');
  };

  const handleNextBattle = () => {
    setActiveIndex((prev) => (prev + 1) % battles.length);
  };

  const handleRematch = () => {
    if (!rematchQueued) {
      setRematchRequestedIds((prev) => [...prev, activeBattle.id]);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <header className="pb-4 border-b border-white/[0.08] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#F5B942]">1v1 Style Arena · Sample Poll</p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#F8FAFC] mt-1 tracking-tight">
            Fashion Court
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-[#12121B] border border-white/[0.08] rounded-xl px-3.5 py-2 flex items-center gap-2 text-xs">
            <Clock className="w-4 h-4 text-[#F5B942]" aria-hidden="true" />
            <span className="text-[#A1A1AA]">Ends in</span>
            <span className="font-mono tabular-nums font-semibold text-[#F8FAFC]">
              {formatCountdown(secondsLeft)}
            </span>
          </div>
          <button
            type="button"
            onClick={handleNextBattle}
            className="px-3.5 py-2 rounded-xl bg-[#191925] border border-white/[0.1] hover:border-[#A855F7] text-xs font-semibold text-[#F8FAFC] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Switch Matchup ({activeIndex + 1}/{battles.length})</span>
          </button>
        </div>
      </header>

      {/* Matchup Title Strip */}
      <div className="bg-[#12121B] border border-white/[0.08] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <p className="text-xs text-[#A855F7] font-medium">{activeBattle.roundLabel}</p>
          <h2 className="font-editorial text-xl font-bold text-[#F8FAFC] mt-0.5">
            {activeBattle.title}
          </h2>
        </div>
        <div className="flex items-center gap-3 text-xs text-[#A1A1AA]">
          <span className="tabular-nums font-mono">{stats.totalVotes} sample votes</span>
          {!userVote && (
            <button
              type="button"
              onClick={() => setShowResultsOverride((prev) => !prev)}
              className="text-[#F5B942] font-semibold hover:underline"
            >
              {showResultsOverride ? 'Hide Standings' : 'Preview Standings'}
            </button>
          )}
        </div>
      </div>

      {voteNotice && (
        <div
          role="status"
          className="bg-[#9333EA]/15 border border-[#9333EA]/40 rounded-xl px-4 py-2.5 text-xs text-[#F8FAFC] flex items-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4 text-[#F5B942] shrink-0" />
          <span>{voteNotice}</span>
        </div>
      )}

      {/* 1v1 Contenders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 relative">
        {(['A', 'B'] as const).map((side) => {
          const contender = side === 'A' ? activeBattle.contenderA : activeBattle.contenderB;
          const isPicked = userVote === side;
          const percent = side === 'A' ? stats.percentA : stats.percentB;
          const isLeading = stats.leader === side;

          return (
            <article
              key={contender.id}
              data-testid={`court-contender-${side}`}
              className={`bg-[#191925] rounded-2xl overflow-hidden border transition-colors flex flex-col ${
                isPicked
                  ? 'border-[#F5B942]'
                  : 'border-white/[0.08]'
              }`}
            >
              <div className="p-4 flex items-center justify-between gap-2">
                <Link
                  to={`/profile/${contender.creatorUsername}`}
                  className="flex items-center gap-2.5 min-w-0 group"
                >
                  <AvatarMark
                    src={contender.creatorAvatar}
                    name={contender.creatorName}
                    size="md"
                    ringColor={side === 'A' ? 'purple' : 'gold'}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#F8FAFC] group-hover:text-[#F5B942] truncate">
                      {contender.creatorName}
                    </p>
                    <p className="text-xs text-[#A1A1AA] truncate">
                      @{contender.creatorUsername} · {contender.location}
                    </p>
                  </div>
                </Link>
                <span className="text-xs font-medium text-[#A855F7] shrink-0">
                  {contender.category}
                </span>
              </div>

              <FashionImage
                src={contender.imageUrl}
                alt={contender.outfitTitle}
                aspectClassName="aspect-[3/4]"
                objectPosition="top"
              />

              <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-editorial text-lg font-bold text-[#F8FAFC]">
                    {contender.outfitTitle}
                  </h3>
                  <p className="text-xs text-[#A1A1AA] mt-1 leading-relaxed">
                    {contender.caption}
                  </p>
                </div>

                {showResults && (
                  <div className="space-y-1.5 pt-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#F8FAFC]">
                        {isLeading ? 'Leading' : 'Contender'}
                      </span>
                      <span className="font-mono tabular-nums text-[#F5B942] font-semibold">
                        {percent}% ({contender.votes} votes)
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-[#12121B] overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${
                          side === 'A' ? 'bg-[#9333EA]' : 'bg-[#F5B942]'
                        }`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  disabled={Boolean(userVote)}
                  onClick={() => handleVote(side)}
                  className={`w-full py-3 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${
                    isPicked
                      ? 'bg-[#F5B942] text-[#09090F]'
                      : userVote
                        ? 'bg-[#12121B] text-[#A1A1AA] border border-white/[0.08] cursor-not-allowed'
                        : 'bg-[#9333EA] hover:bg-[#A855F7] text-[#F8FAFC]'
                  }`}
                >
                  <Scale className="w-4 h-4" />
                  <span>
                    {isPicked
                      ? `Voted for ${contender.creatorName}`
                      : userVote
                        ? 'Vote Locked for This Battle'
                        : `Vote ${contender.creatorName}`}
                  </span>
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Results & Winner / Runner-Up Presentation */}
      {showResults && (
        <section
          aria-labelledby="court-results-heading"
          className="bg-[#191925] border border-white/[0.08] rounded-2xl p-5 space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/[0.08]">
            <div className="flex items-center gap-2.5">
              <Trophy className="w-5 h-5 text-[#F5B942]" />
              <h2 id="court-results-heading" className="font-editorial text-xl font-bold text-[#F8FAFC]">
                {userVote ? 'Battle Standings & Results' : 'Current Sample Standings'}
              </h2>
            </div>
            <span className="text-xs text-[#A1A1AA] font-mono tabular-nums">
              Total sample votes: {stats.totalVotes}
            </span>
          </div>

          {winner && runnerUp ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#12121B] border border-[#F5B942]/40 rounded-xl p-4 space-y-1.5">
                <p className="text-xs font-semibold text-[#F5B942] inline-flex items-center gap-1.5">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>Projected Winner</span>
                </p>
                <p className="font-editorial text-lg font-bold text-[#F8FAFC]">
                  {winner.creatorName} — {winner.outfitTitle}
                </p>
                <p className="text-xs text-[#A1A1AA] font-mono tabular-nums">
                  {winner.votes} votes ({winner.id === activeBattle.contenderA.id ? stats.percentA : stats.percentB}%)
                </p>
              </div>

              <div className="bg-[#12121B] border border-white/[0.08] rounded-xl p-4 space-y-1.5">
                <p className="text-xs font-semibold text-[#A1A1AA] inline-flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5" />
                  <span>Runner-Up</span>
                </p>
                <p className="font-editorial text-lg font-bold text-[#F8FAFC]">
                  {runnerUp.creatorName} — {runnerUp.outfitTitle}
                </p>
                <p className="text-xs text-[#A1A1AA] font-mono tabular-nums">
                  {runnerUp.votes} votes ({runnerUp.id === activeBattle.contenderA.id ? stats.percentA : stats.percentB}%)
                </p>
              </div>
            </div>
          ) : (
            <p className="text-sm text-[#F8FAFC]">
              Deadlocked tie at 50% / 50% — every vote counts!
            </p>
          )}

          {/* Rematch Interface */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-[#A1A1AA]">
              Want to see these two creators clash with fresh looks?
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleRematch}
                disabled={rematchQueued}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  rematchQueued
                    ? 'bg-[#12121B] text-[#F5B942] border border-[#F5B942]/40'
                    : 'bg-[#12121B] hover:border-[#A855F7] text-[#F8FAFC] border border-white/[0.12]'
                }`}
              >
                {rematchQueued ? 'Rematch Queued Locally' : 'Request Rematch'}
              </button>
              <button
                type="button"
                onClick={handleNextBattle}
                className="px-4 py-2 rounded-xl bg-[#9333EA] hover:bg-[#A855F7] text-xs font-semibold text-[#F8FAFC] transition-colors"
              >
                Next Battle
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
