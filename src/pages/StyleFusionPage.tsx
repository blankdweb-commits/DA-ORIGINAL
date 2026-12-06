import React, { useState } from 'react';
import { Info, Sparkles } from 'lucide-react';
import {
  FASHION_CATEGORIES,
  NAIRA_BUDGET_TIERS,
  STYLE_RECOMMENDATIONS_CATALOG,
} from '../data/mockData';
import { FashionCategory, NairaBudgetTier, StyleFusionCriteria } from '../types/fashion';
import { generateStyleRecommendations } from '../utils/fashionLogic';
import { FashionImage } from '../components/FashionImage';

const OCCASION_OPTIONS = [
  'Evening / Cocktail',
  'Weekend Hangout',
  'Campus / Creative Studio',
  'Work / Pitch',
  'Owambe / Traditional',
];

const COLOR_OPTIONS = [
  'Emerald & Gold',
  'Midnight Black & Gold',
  'Indigo & Olive',
  'Sand & Charcoal',
  'Terracotta & Cobalt',
];

export const StyleFusionPage: React.FC = () => {
  const [criteria, setCriteria] = useState<StyleFusionCriteria>({
    inspiration: 'Lagos gallery opening with contemporary Nigerian tailoring',
    occasion: 'Evening / Cocktail',
    clothingStyle: 'Luxury',
    colorPreference: 'Emerald & Gold',
    budgetRange: '₦250,000 – ₦600,000',
  });

  const [recommendations, setRecommendations] = useState(() =>
    generateStyleRecommendations(criteria, STYLE_RECOMMENDATIONS_CATALOG)
  );
  const [hasGenerated, setHasGenerated] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRecommendations(generateStyleRecommendations(criteria, STYLE_RECOMMENDATIONS_CATALOG));
    setHasGenerated(true);
  };

  return (
    <div className="space-y-6">
      <header className="pb-4 border-b border-white/[0.08]">
        <p className="text-xs font-medium text-[#F5B942]">Lookbook Curations &amp; Naira Budgets</p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#F8FAFC] mt-1 tracking-tight">
          Style Fusion
        </h1>
      </header>

      {/* Honest Disclaimer */}
      <div className="bg-[#12121B] border border-[#9333EA]/40 rounded-2xl p-4 flex items-start gap-3">
        <Info className="w-5 h-5 text-[#A855F7] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
          <span className="font-semibold text-[#F8FAFC]">Editorial Lookbook Matcher:</span>{' '}
          Style Fusion pairs your Naira budget and occasion with curated Nigerian styling formulas and bundled reference photography. No AI image generation is performed.
        </p>
      </div>

      {/* Selector Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-[#191925] border border-white/[0.08] rounded-2xl p-5 space-y-5"
      >
        <div className="space-y-1.5">
          <label htmlFor="fusion-inspiration" className="block text-sm font-semibold text-[#F8FAFC]">
            Fashion Inspiration
          </label>
          <input
            id="fusion-inspiration"
            type="text"
            value={criteria.inspiration}
            onChange={(e) => setCriteria((prev) => ({ ...prev, inspiration: e.target.value }))}
            placeholder="e.g. Ikoyi rooftop brunch, UNILAG alté thrift, Abuja executive..."
            className="w-full bg-[#12121B] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#A855F7]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="fusion-occasion" className="block text-sm font-semibold text-[#F8FAFC]">
              Occasion
            </label>
            <select
              id="fusion-occasion"
              value={criteria.occasion}
              onChange={(e) => setCriteria((prev) => ({ ...prev, occasion: e.target.value }))}
              className="w-full bg-[#12121B] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#A855F7]"
            >
              {OCCASION_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="fusion-style" className="block text-sm font-semibold text-[#F8FAFC]">
              Clothing Style
            </label>
            <select
              id="fusion-style"
              value={criteria.clothingStyle}
              onChange={(e) =>
                setCriteria((prev) => ({
                  ...prev,
                  clothingStyle: e.target.value as FashionCategory,
                }))
              }
              className="w-full bg-[#12121B] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#A855F7]"
            >
              {FASHION_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="fusion-color" className="block text-sm font-semibold text-[#F8FAFC]">
              Colour Preferences
            </label>
            <select
              id="fusion-color"
              value={criteria.colorPreference}
              onChange={(e) =>
                setCriteria((prev) => ({ ...prev, colorPreference: e.target.value }))
              }
              className="w-full bg-[#12121B] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#A855F7]"
            >
              {COLOR_OPTIONS.map((color) => (
                <option key={color} value={color}>
                  {color}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="fusion-budget" className="block text-sm font-semibold text-[#F8FAFC]">
              Budget Range (₦)
            </label>
            <select
              id="fusion-budget"
              value={criteria.budgetRange}
              onChange={(e) =>
                setCriteria((prev) => ({
                  ...prev,
                  budgetRange: e.target.value as NairaBudgetTier,
                }))
              }
              className="w-full bg-[#12121B] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#A855F7]"
            >
              {NAIRA_BUDGET_TIERS.map((tier) => (
                <option key={tier} value={tier}>
                  {tier}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="px-5 py-3 rounded-xl bg-[#9333EA] hover:bg-[#A855F7] text-sm font-semibold text-[#F8FAFC] inline-flex items-center gap-2 transition-colors"
        >
          <Sparkles className="w-4 h-4" />
          <span>Match Styling Recommendations</span>
        </button>
      </form>

      {/* Curated Recommendations */}
      <section aria-labelledby="fusion-results-heading" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 id="fusion-results-heading" className="font-editorial text-xl font-bold text-[#F8FAFC]">
            {hasGenerated ? 'Tailored Sample Recommendations' : 'Featured Lookbook Pairings'}
          </h2>
          <span className="text-xs text-[#A1A1AA]">
            {criteria.clothingStyle} · {criteria.budgetRange}
          </span>
        </div>

        <div className="space-y-5">
          {recommendations.map((rec, index) => (
            <article
              key={rec.id}
              className="bg-[#191925] border border-white/[0.08] rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch"
            >
              <div className="md:col-span-5 bg-[#12121B]">
                <FashionImage
                  src={rec.imageUrl}
                  alt={rec.title}
                  aspectClassName="aspect-[4/3] md:h-full md:aspect-auto"
                  objectPosition="top"
                />
              </div>

              <div className="md:col-span-7 p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#F5B942]">
                      0{index + 1}. {rec.clothingStyle} · {rec.occasion}
                    </span>
                    <span className="font-mono tabular-nums text-[#F8FAFC] font-semibold">
                      Est. {rec.estimatedNaira}
                    </span>
                  </div>
                  <h3 className="font-editorial text-2xl font-bold text-[#F8FAFC]">{rec.title}</h3>
                  <p className="text-xs text-[#A1A1AA]">{rec.subtitle}</p>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#F8FAFC]">Key Pieces</p>
                  <ul className="space-y-1 text-xs text-[#A1A1AA]">
                    {rec.keyPieces.map((piece) => (
                      <li key={piece} className="flex items-start gap-2">
                        <span className="text-[#A855F7]" aria-hidden="true">
                          •
                        </span>
                        <span>{piece}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-xs">
                  <p className="text-[#F8FAFC]/85 leading-relaxed">{rec.stylingNotes}</p>
                  <span className="text-[#A1A1AA]">
                    Palette: {rec.colorTags.join(' / ')}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
