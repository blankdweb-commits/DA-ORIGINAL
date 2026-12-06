import React, { useState } from 'react';
import { Bot, Info, MessageSquareText } from 'lucide-react';
import { AI_PERSONALITIES } from '../data/mockData';

export const AIPersonalitiesPage: React.FC = () => {
  const [selectedId, setSelectedId] = useState(AI_PERSONALITIES[0].id);
  const selectedPersona =
    AI_PERSONALITIES.find((p) => p.id === selectedId) ?? AI_PERSONALITIES[0];

  const [selectedPrompt, setSelectedPrompt] = useState(selectedPersona.samplePrompts[0]);

  const handleSelectPersona = (id: string) => {
    setSelectedId(id);
    const next = AI_PERSONALITIES.find((p) => p.id === id);
    if (next) {
      setSelectedPrompt(next.samplePrompts[0]);
    }
  };

  const messages = selectedPersona.conversations[selectedPrompt] ?? [];

  return (
    <div className="space-y-6">
      <header className="pb-4 border-b border-white/[0.08]">
        <p className="text-xs font-medium text-[#F5B942]">Fictional AI Personas · Sample Text Showcase</p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#F8FAFC] mt-1 tracking-tight">
          AI Fashion Personalities
        </h1>
      </header>

      {/* Mandatory AI Disclosure */}
      <div className="bg-[#12121B] border border-[#F5B942]/40 rounded-2xl p-4 flex items-start gap-3">
        <Info className="w-5 h-5 text-[#F5B942] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
          <span className="font-semibold text-[#F8FAFC]">Clearly Labelled Fictional AI Showcase:</span>{' '}
          Every personality below is a fictional AI character with pre-written sample text conversations only. No live AI API calls or image generation are active in this frontend version.
        </p>
      </div>

      {/* Personality Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {AI_PERSONALITIES.map((persona) => {
          const isSelected = persona.id === selectedPersona.id;
          return (
            <button
              key={persona.id}
              type="button"
              onClick={() => handleSelectPersona(persona.id)}
              className={`text-left rounded-2xl p-4 border transition-colors space-y-2 ${
                isSelected
                  ? 'bg-[#191925] border-[#9333EA]'
                  : 'bg-[#12121B] border-white/[0.08] hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-[#F8FAFC] shrink-0 border border-white/15"
                    style={{ backgroundColor: `${persona.accentColor}30` }}
                  >
                    {persona.avatarInitials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#F8FAFC] truncate">
                      {persona.name}
                    </p>
                    <p className="text-xs text-[#F5B942] truncate">{persona.roleTitle}</p>
                  </div>
                </div>
                <Bot className="w-4 h-4 text-[#A855F7] shrink-0" aria-hidden="true" />
              </div>

              <p className="text-[11px] font-mono text-[#A855F7]">{persona.badgeLabel}</p>
              <p className="text-xs text-[#A1A1AA] leading-relaxed">{persona.specialty}</p>
            </button>
          );
        })}
      </div>

      {/* Selected Persona Sample Conversation Panel */}
      <section
        aria-labelledby="ai-chat-heading"
        className="bg-[#191925] border border-white/[0.08] rounded-2xl p-5 space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/[0.08]">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#A855F7] font-mono">
              <Bot className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{selectedPersona.badgeLabel} · SAMPLE TEXT ONLY</span>
            </div>
            <h2 id="ai-chat-heading" className="font-editorial text-2xl font-bold text-[#F8FAFC] mt-1">
              {selectedPersona.name} — {selectedPersona.roleTitle}
            </h2>
            <p className="text-xs text-[#A1A1AA] mt-0.5">{selectedPersona.toneDescription}</p>
          </div>
        </div>

        {/* Sample Prompt Selector */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-[#A1A1AA]">Select a sample dialogue:</p>
          <div className="flex flex-wrap gap-2">
            {selectedPersona.samplePrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => setSelectedPrompt(prompt)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 transition-colors ${
                  selectedPrompt === prompt
                    ? 'bg-[#9333EA] text-[#F8FAFC]'
                    : 'bg-[#12121B] text-[#A1A1AA] hover:text-[#F8FAFC] border border-white/[0.08]'
                }`}
              >
                <MessageSquareText className="w-3.5 h-3.5" />
                <span>{prompt}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Sample Text Messages */}
        <div className="space-y-3 pt-2">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`rounded-2xl p-4 max-w-2xl space-y-1.5 ${
                msg.sender === 'user'
                  ? 'bg-[#12121B] border border-white/[0.08] ml-auto'
                  : 'bg-[#9333EA]/15 border border-[#9333EA]/35 mr-auto'
              }`}
            >
              <div className="flex items-center justify-between gap-4 text-[11px]">
                <span
                  className={`font-semibold ${
                    msg.sender === 'ai' ? 'text-[#F5B942]' : 'text-[#A1A1AA]'
                  }`}
                >
                  {msg.sender === 'ai'
                    ? `${selectedPersona.name} (AI Persona · Sample)`
                    : 'You (Demo Creator)'}
                </span>
                <span className="text-[#A1A1AA] font-mono tabular-nums">{msg.timestamp}</span>
              </div>
              <p className="text-sm text-[#F8FAFC] leading-relaxed">{msg.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
