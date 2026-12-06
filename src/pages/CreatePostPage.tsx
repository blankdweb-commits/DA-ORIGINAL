import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ImagePlus, Info, Upload } from 'lucide-react';
import { FASHION_CATEGORIES, LOCAL_FASHION_IMAGES } from '../data/mockData';
import { FashionCategory, GenderFocus } from '../types/fashion';
import { useAppState } from '../context/AppStateContext';
import { parseHashtags, validateCreatePostForm } from '../utils/fashionLogic';
import { AvatarMark } from '../components/AvatarMark';
import { FashionImage } from '../components/FashionImage';

const SAMPLE_PRESET_PHOTOS = [
  { label: 'VI Streetwear', url: LOCAL_FASHION_IMAGES.streetwear },
  { label: 'Ankara Suiting', url: LOCAL_FASHION_IMAGES.ankara },
  { label: 'Campus Alté', url: LOCAL_FASHION_IMAGES.campus },
  { label: 'Modern Agbada', url: LOCAL_FASHION_IMAGES.agbada },
];

export const CreatePostPage: React.FC = () => {
  const { currentUser, createLocalPost } = useAppState();
  const navigate = useNavigate();

  const [imageUrl, setImageUrl] = useState('');
  const [imageSourceName, setImageSourceName] = useState('');
  const [caption, setCaption] = useState('');
  const [hashtagsRaw, setHashtagsRaw] = useState('#LagosDrip #DaOriginal');
  const [category, setCategory] = useState<FashionCategory | ''>('Streetwear');
  const [genderFocus, setGenderFocus] = useState<GenderFocus>('unisex');
  const [location, setLocation] = useState('Victoria Island, Lagos');
  const [errors, setErrors] = useState<
    Partial<Record<'imageUrl' | 'caption' | 'category' | 'location', string>>
  >({});

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({
        ...prev,
        imageUrl: 'Please select a valid image file (JPG, PNG, or WebP).',
      }));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
        setImageSourceName(file.name);
        setErrors((prev) => ({ ...prev, imageUrl: undefined }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCreatePostForm({
      imageUrl,
      caption,
      category,
      location,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    createLocalPost({
      imageUrl,
      caption,
      hashtagsRaw,
      category: category as FashionCategory,
      location,
      genderFocus,
    });

    navigate('/');
  };

  const parsedTags = parseHashtags(hashtagsRaw);

  return (
    <div className="space-y-6">
      <header className="pb-4 border-b border-white/[0.08]">
        <p className="text-xs font-medium text-[#F5B942]">Share Your Look</p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#F8FAFC] mt-1 tracking-tight">
          Create Outfit Post
        </h1>
      </header>

      {/* Honest Frontend-Only Scope Notice */}
      <div className="bg-[#12121B] border border-[#9333EA]/40 rounded-2xl p-4 flex items-start gap-3">
        <Info className="w-5 h-5 text-[#A855F7] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
          <span className="font-semibold text-[#F8FAFC]">Local Frontend Demonstration:</span>{' '}
          Publishing updates your local browser state and immediately adds the look to your Stream. Pictures are not uploaded to a remote server.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Column */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 bg-[#191925] border border-white/[0.08] rounded-2xl p-5 space-y-5"
        >
          {/* Image Input */}
          <div className="space-y-2.5">
            <label
              htmlFor="outfit-image-input"
              className="block text-sm font-semibold text-[#F8FAFC]"
            >
              Outfit Picture <span className="text-[#F5B942]">*</span>
            </label>

            <label
              htmlFor="outfit-image-input"
              className="flex flex-col items-center justify-center gap-2 border border-dashed border-white/20 hover:border-[#A855F7] rounded-2xl p-6 bg-[#12121B] cursor-pointer transition-colors text-center"
            >
              <Upload className="w-6 h-6 text-[#A855F7]" />
              <span className="text-sm font-medium text-[#F8FAFC]">
                {imageSourceName ? `Selected: ${imageSourceName}` : 'Choose a local outfit image'}
              </span>
              <span className="text-xs text-[#A1A1AA]">JPG, PNG, or WebP from your device</span>
              <input
                id="outfit-image-input"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>

            {/* Quick Local Sample Picker */}
            <div className="space-y-1.5">
              <p className="text-xs text-[#A1A1AA]">Or test with a bundled local lookbook photo:</p>
              <div className="flex flex-wrap gap-2">
                {SAMPLE_PRESET_PHOTOS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setImageUrl(preset.url);
                      setImageSourceName(preset.label);
                      setErrors((prev) => ({ ...prev, imageUrl: undefined }));
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
                      imageUrl === preset.url
                        ? 'bg-[#9333EA] text-[#F8FAFC] border-[#9333EA]'
                        : 'bg-[#12121B] text-[#A1A1AA] border-white/[0.08] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {errors.imageUrl && (
              <p className="text-xs text-rose-400" role="alert">
                {errors.imageUrl}
              </p>
            )}
          </div>

          {/* Caption */}
          <div className="space-y-1.5">
            <label htmlFor="outfit-caption" className="block text-sm font-semibold text-[#F8FAFC]">
              Caption <span className="text-[#F5B942]">*</span>
            </label>
            <textarea
              id="outfit-caption"
              rows={3}
              value={caption}
              onChange={(e) => {
                setCaption(e.target.value);
                if (errors.caption) setErrors((prev) => ({ ...prev, caption: undefined }));
              }}
              placeholder="Break down the fabric, tailoring, sneakers, or story behind this look..."
              className="w-full bg-[#12121B] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#A855F7]"
            />
            {errors.caption && (
              <p className="text-xs text-rose-400" role="alert">
                {errors.caption}
              </p>
            )}
          </div>

          {/* Category + Gender Focus */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="outfit-category" className="block text-sm font-semibold text-[#F8FAFC]">
                Fashion Category <span className="text-[#F5B942]">*</span>
              </label>
              <select
                id="outfit-category"
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value as FashionCategory);
                  if (errors.category) setErrors((prev) => ({ ...prev, category: undefined }));
                }}
                className="w-full bg-[#12121B] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#A855F7]"
              >
                <option value="">Select category</option>
                {FASHION_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p className="text-xs text-rose-400" role="alert">
                  {errors.category}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="outfit-focus" className="block text-sm font-semibold text-[#F8FAFC]">
                Style Line
              </label>
              <select
                id="outfit-focus"
                value={genderFocus}
                onChange={(e) => setGenderFocus(e.target.value as GenderFocus)}
                className="w-full bg-[#12121B] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#A855F7]"
              >
                <option value="unisex">Unisex / Editorial</option>
                <option value="mens">Men&apos;s Fashion</option>
                <option value="womens">Women&apos;s Fashion</option>
              </select>
            </div>
          </div>

          {/* Location + Hashtags */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="outfit-location" className="block text-sm font-semibold text-[#F8FAFC]">
                Location <span className="text-[#F5B942]">*</span>
              </label>
              <input
                id="outfit-location"
                type="text"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  if (errors.location) setErrors((prev) => ({ ...prev, location: undefined }));
                }}
                placeholder="e.g. Lekki Phase 1, Lagos"
                className="w-full bg-[#12121B] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#A855F7]"
              />
              {errors.location && (
                <p className="text-xs text-rose-400" role="alert">
                  {errors.location}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="outfit-hashtags" className="block text-sm font-semibold text-[#F8FAFC]">
                Hashtags
              </label>
              <input
                id="outfit-hashtags"
                type="text"
                value={hashtagsRaw}
                onChange={(e) => setHashtagsRaw(e.target.value)}
                placeholder="#LagosStreetwear #AnkaraCouture"
                className="w-full bg-[#12121B] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#A855F7]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 px-5 rounded-xl bg-[#9333EA] hover:bg-[#A855F7] text-[#F8FAFC] text-sm font-semibold transition-colors"
          >
            Publish to Local Stream
          </button>
        </form>

        {/* Live Post Preview */}
        <aside className="lg:col-span-5 space-y-3">
          <h2 className="text-sm font-semibold text-[#A1A1AA]">Live Post Preview</h2>
          <div className="bg-[#191925] border border-white/[0.08] rounded-2xl overflow-hidden">
            <div className="p-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <AvatarMark
                  src={currentUser.avatarUrl}
                  name={currentUser.displayName}
                  size="sm"
                />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#F8FAFC] truncate">
                    {currentUser.displayName}
                  </p>
                  <p className="text-[11px] text-[#A1A1AA] truncate">
                    {location || 'Location pending'} · Just now
                  </p>
                </div>
              </div>
              <span className="text-xs font-medium text-[#F5B942]">
                {category || 'Category'}
              </span>
            </div>

            {imageUrl ? (
              <FashionImage
                src={imageUrl}
                alt="Outfit preview"
                aspectClassName="aspect-[3/4]"
                objectPosition="top"
              />
            ) : (
              <div className="aspect-[3/4] bg-[#12121B] flex flex-col items-center justify-center p-6 text-center border-y border-white/[0.06]">
                <ImagePlus className="w-8 h-8 text-[#A1A1AA] mb-2" />
                <p className="text-xs text-[#A1A1AA]">
                  Select a local image or sample preset to preview your card.
                </p>
              </div>
            )}

            <div className="p-4 space-y-2">
              <p className="text-xs text-[#F8FAFC] leading-relaxed">
                {caption.trim() || 'Your outfit caption will appear here as you type.'}
              </p>
              {parsedTags.length > 0 && (
                <p className="text-xs text-[#A855F7] font-medium">
                  {parsedTags.join(' ')}
                </p>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
