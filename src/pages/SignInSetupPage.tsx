import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Check, Info, LogIn, LogOut, Sparkles, Upload, UserCheck } from 'lucide-react';
import { FASHION_CATEGORIES, LOCAL_FASHION_IMAGES } from '../data/mockData';
import { FashionCategory } from '../types/fashion';
import { useAppState } from '../context/AppStateContext';
import { validateProfileSetupForm, validateSignInForm } from '../utils/fashionLogic';
import { AvatarMark } from '../components/AvatarMark';

const AVATAR_PRESETS = [
  { label: 'VI Street', url: LOCAL_FASHION_IMAGES.streetwear },
  { label: 'Ankara', url: LOCAL_FASHION_IMAGES.ankara },
  { label: 'Alté', url: LOCAL_FASHION_IMAGES.campus },
  { label: 'Agbada', url: LOCAL_FASHION_IMAGES.agbada },
  { label: 'Ikoyi Luxe', url: LOCAL_FASHION_IMAGES.evening },
  { label: 'Abuja Suit', url: LOCAL_FASHION_IMAGES.corporate },
];

export const SignInSetupPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    currentUser,
    isSignedIn,
    creators,
    signInAsCreator,
    signInWithIdentifier,
    completeCreatorSetup,
    signOutDemo,
  } = useAppState();

  const initialTab = location.pathname === '/setup' ? 'setup' : 'signin';
  const [activeTab, setActiveTab] = useState<'signin' | 'setup'>(initialTab);

  useEffect(() => {
    setActiveTab(location.pathname === '/setup' ? 'setup' : 'signin');
  }, [location.pathname]);

  // Sign-In state
  const [identifier, setIdentifier] = useState('');
  const [passphrase, setPassphrase] = useState('');
  const [signInErrors, setSignInErrors] = useState<
    Partial<Record<'identifier' | 'passphrase', string>>
  >({});
  const [statusMessage, setStatusMessage] = useState('');

  // Profile Setup state
  const [displayName, setDisplayName] = useState(currentUser.displayName);
  const [username, setUsername] = useState(currentUser.username);
  const [cityLocation, setCityLocation] = useState(currentUser.location);
  const [category, setCategory] = useState<FashionCategory | ''>(currentUser.category);
  const [bio, setBio] = useState(currentUser.bio);
  const [avatarUrl, setAvatarUrl] = useState(currentUser.avatarUrl);
  const [setupErrors, setSetupErrors] = useState<
    Partial<Record<'displayName' | 'username' | 'location' | 'category' | 'bio', string>>
  >({});

  useEffect(() => {
    setDisplayName(currentUser.displayName);
    setUsername(currentUser.username);
    setCityLocation(currentUser.location);
    setCategory(currentUser.category);
    setBio(currentUser.bio);
    setAvatarUrl(currentUser.avatarUrl);
  }, [currentUser]);

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateSignInForm({ identifier, passphrase });
    if (!result.valid) {
      setSignInErrors(result.errors);
      return;
    }

    const signedCreator = signInWithIdentifier(identifier);
    setDisplayName(signedCreator.displayName);
    setUsername(signedCreator.username);
    setCityLocation(signedCreator.location);
    setCategory(signedCreator.category);
    setBio(signedCreator.bio);
    setAvatarUrl(signedCreator.avatarUrl);
    setSetupErrors({});
    setSignInErrors({});
    setPassphrase('');
    setStatusMessage(`Signed in locally as ${signedCreator.displayName} (@${signedCreator.username}).`);
    setActiveTab('setup');
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatarUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSetupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateProfileSetupForm({
      displayName,
      username,
      location: cityLocation,
      category,
      bio,
    });
    if (!result.valid) {
      setSetupErrors(result.errors);
      return;
    }

    completeCreatorSetup({
      displayName,
      username,
      location: cityLocation,
      category: category as FashionCategory,
      bio,
      avatarUrl,
    });
    navigate('/profile');
  };

  return (
    <div className="space-y-6">
      <header className="pb-4 border-b border-white/[0.08] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#F5B942]">Account &amp; Style Identity</p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#F8FAFC] mt-1 tracking-tight">
            Sign In &amp; Creator Setup
          </h1>
        </div>

        <div
          className="inline-flex bg-[#12121B] border border-white/[0.08] rounded-xl p-1 self-start sm:self-auto"
          role="tablist"
          aria-label="Authentication and setup mode"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'signin'}
            onClick={() => setActiveTab('signin')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap ${
              activeTab === 'signin'
                ? 'bg-[#9333EA] text-[#F8FAFC]'
                : 'text-[#A1A1AA] hover:text-[#F8FAFC]'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'setup'}
            onClick={() => setActiveTab('setup')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap ${
              activeTab === 'setup'
                ? 'bg-[#9333EA] text-[#F8FAFC]'
                : 'text-[#A1A1AA] hover:text-[#F8FAFC]'
            }`}
          >
            Creator Setup
          </button>
        </div>
      </header>

      {/* Honest Frontend-Only Notice */}
      <div className="bg-[#12121B] border border-[#9333EA]/40 rounded-2xl p-4 flex items-start gap-3">
        <Info className="w-5 h-5 text-[#A855F7] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
          <span className="font-semibold text-[#F8FAFC]">Local Session Mode:</span>{' '}
          Sign-in and profile setup run strictly inside your browser session with no remote authentication server or external database.
        </p>
      </div>

      {statusMessage && (
        <div
          role="status"
          className="bg-[#191925] border border-[#F5B942]/40 rounded-xl px-4 py-3 text-xs text-[#F8FAFC] flex items-center gap-2"
        >
          <UserCheck className="w-4 h-4 text-[#F5B942] shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {activeTab === 'signin' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Local Sign-In Form */}
          <form
            onSubmit={handleSignInSubmit}
            noValidate
            className="lg:col-span-6 bg-[#191925] border border-white/[0.08] rounded-2xl p-5 space-y-5"
          >
            <div>
              <h2 className="font-editorial text-xl font-bold text-[#F8FAFC]">
                Sign In to Da Original
              </h2>
              <p className="text-xs text-[#A1A1AA] mt-1">
                Enter an existing creator handle (e.g. @amara.couture) or a new handle to start your local session.
              </p>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="signin-identifier" className="block text-sm font-semibold text-[#F8FAFC]">
                Handle or Email <span className="text-[#F5B942]">*</span>
              </label>
              <input
                id="signin-identifier"
                type="text"
                value={identifier}
                onChange={(e) => {
                  setIdentifier(e.target.value);
                  if (signInErrors.identifier) {
                    setSignInErrors((prev) => ({ ...prev, identifier: undefined }));
                  }
                }}
                placeholder="e.g. @amara.couture or stylist@lagos.ng"
                className="w-full bg-[#12121B] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#A855F7]"
              />
              {signInErrors.identifier && (
                <p className="text-xs text-rose-400" role="alert">
                  {signInErrors.identifier}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="signin-passphrase" className="block text-sm font-semibold text-[#F8FAFC]">
                Demo Passphrase <span className="text-[#F5B942]">*</span>
              </label>
              <input
                id="signin-passphrase"
                type="password"
                value={passphrase}
                onChange={(e) => {
                  setPassphrase(e.target.value);
                  if (signInErrors.passphrase) {
                    setSignInErrors((prev) => ({ ...prev, passphrase: undefined }));
                  }
                }}
                placeholder="Minimum 6 characters (local demo only)"
                className="w-full bg-[#12121B] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#A855F7]"
              />
              {signInErrors.passphrase && (
                <p className="text-xs text-rose-400" role="alert">
                  {signInErrors.passphrase}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="flex-1 py-3 px-5 rounded-xl bg-[#9333EA] hover:bg-[#A855F7] text-[#F8FAFC] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In Locally</span>
              </button>

              {isSignedIn && (
                <button
                  type="button"
                  onClick={() => {
                    signOutDemo();
                    setStatusMessage('Signed out of active demo session. Pick a creator or sign in below.');
                  }}
                  className="py-3 px-4 rounded-xl bg-[#12121B] border border-white/[0.12] hover:border-rose-400/50 text-xs font-semibold text-[#A1A1AA] hover:text-[#F8FAFC] inline-flex items-center gap-1.5 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              )}
            </div>
          </form>

          {/* Quick Demo Creator Switcher */}
          <section className="lg:col-span-6 bg-[#191925] border border-white/[0.08] rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-editorial text-xl font-bold text-[#F8FAFC]">
                Quick Demo Accounts
              </h2>
              <span className="text-xs text-[#A1A1AA]">
                {isSignedIn ? `Active: @${currentUser.username}` : 'Signed Out'}
              </span>
            </div>

            <div className="space-y-2.5">
              {creators.map((creator) => {
                const isActive = isSignedIn && creator.id === currentUser.id;
                return (
                  <button
                    key={creator.id}
                    type="button"
                    onClick={() => {
                      signInAsCreator(creator.id);
                      setStatusMessage(`Switched active session to ${creator.displayName} (@${creator.username}).`);
                    }}
                    className={`w-full text-left p-3 rounded-xl border flex items-center justify-between gap-3 transition-colors ${
                      isActive
                        ? 'bg-[#9333EA]/15 border-[#9333EA]'
                        : 'bg-[#12121B] border-white/[0.08] hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <AvatarMark
                        src={creator.avatarUrl}
                        name={creator.displayName}
                        size="md"
                        ringColor={isActive ? 'gold' : 'subtle'}
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#F8FAFC] truncate">
                          {creator.displayName}
                        </p>
                        <p className="text-xs text-[#A1A1AA] truncate">
                          @{creator.username} · {creator.category} · {creator.location}
                        </p>
                      </div>
                    </div>
                    {isActive && (
                      <span className="text-xs font-semibold text-[#F5B942] inline-flex items-center gap-1 shrink-0">
                        <Check className="w-4 h-4" />
                        <span>Active</span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      ) : (
        /* Creator Setup Form + Live Identity Preview */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleSetupSubmit}
            noValidate
            className="lg:col-span-7 bg-[#191925] border border-white/[0.08] rounded-2xl p-5 space-y-5"
          >
            <div>
              <h2 className="font-editorial text-xl font-bold text-[#F8FAFC]">
                Customize Your Creator Profile
              </h2>
              <p className="text-xs text-[#A1A1AA] mt-1">
                Configure your display name, handle, Nigerian fashion focus, and lookbook portrait.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="setup-display-name" className="block text-sm font-semibold text-[#F8FAFC]">
                  Display Name <span className="text-[#F5B942]">*</span>
                </label>
                <input
                  id="setup-display-name"
                  type="text"
                  value={displayName}
                  onChange={(e) => {
                    setDisplayName(e.target.value);
                    if (setupErrors.displayName) {
                      setSetupErrors((prev) => ({ ...prev, displayName: undefined }));
                    }
                  }}
                  placeholder="e.g. Sade Ogunleye"
                  className="w-full bg-[#12121B] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#A855F7]"
                />
                {setupErrors.displayName && (
                  <p className="text-xs text-rose-400" role="alert">
                    {setupErrors.displayName}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="setup-username" className="block text-sm font-semibold text-[#F8FAFC]">
                  Creator Handle <span className="text-[#F5B942]">*</span>
                </label>
                <input
                  id="setup-username"
                  type="text"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    if (setupErrors.username) {
                      setSetupErrors((prev) => ({ ...prev, username: undefined }));
                    }
                  }}
                  placeholder="e.g. sade.ikoyi"
                  className="w-full bg-[#12121B] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#A855F7]"
                />
                {setupErrors.username && (
                  <p className="text-xs text-rose-400" role="alert">
                    {setupErrors.username}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="setup-location" className="block text-sm font-semibold text-[#F8FAFC]">
                  City / Fashion Community <span className="text-[#F5B942]">*</span>
                </label>
                <input
                  id="setup-location"
                  type="text"
                  value={cityLocation}
                  onChange={(e) => {
                    setCityLocation(e.target.value);
                    if (setupErrors.location) {
                      setSetupErrors((prev) => ({ ...prev, location: undefined }));
                    }
                  }}
                  placeholder="e.g. Ikoyi, Lagos"
                  className="w-full bg-[#12121B] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#A855F7]"
                />
                {setupErrors.location && (
                  <p className="text-xs text-rose-400" role="alert">
                    {setupErrors.location}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="setup-category" className="block text-sm font-semibold text-[#F8FAFC]">
                  Primary Style Category <span className="text-[#F5B942]">*</span>
                </label>
                <select
                  id="setup-category"
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value as FashionCategory);
                    if (setupErrors.category) {
                      setSetupErrors((prev) => ({ ...prev, category: undefined }));
                    }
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
                {setupErrors.category && (
                  <p className="text-xs text-rose-400" role="alert">
                    {setupErrors.category}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="setup-bio" className="block text-sm font-semibold text-[#F8FAFC]">
                Creator Bio <span className="text-[#F5B942]">*</span>
              </label>
              <textarea
                id="setup-bio"
                rows={3}
                value={bio}
                onChange={(e) => {
                  setBio(e.target.value);
                  if (setupErrors.bio) {
                    setSetupErrors((prev) => ({ ...prev, bio: undefined }));
                  }
                }}
                placeholder="Tell the community about your silhouette philosophy, favorite Nigerian fabrics, or local spots..."
                className="w-full bg-[#12121B] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#A855F7]"
              />
              {setupErrors.bio && (
                <p className="text-xs text-rose-400" role="alert">
                  {setupErrors.bio}
                </p>
              )}
            </div>

            {/* Avatar Preset or File Upload */}
            <div className="space-y-2.5">
              <span className="block text-sm font-semibold text-[#F8FAFC]">Profile Portrait</span>
              <div className="flex flex-wrap gap-2">
                {AVATAR_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    aria-pressed={avatarUrl === preset.url}
                    onClick={() => setAvatarUrl(preset.url)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium border ${
                      avatarUrl === preset.url
                        ? 'bg-[#9333EA] text-[#F8FAFC] border-[#9333EA]'
                        : 'bg-[#12121B] text-[#A1A1AA] border-white/[0.08] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
                <label className="px-3 py-1.5 rounded-xl text-xs font-medium bg-[#12121B] border border-dashed border-white/20 text-[#F5B942] cursor-pointer inline-flex items-center gap-1.5 hover:border-[#F5B942]">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="sr-only"
                  />
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-5 rounded-xl bg-[#9333EA] hover:bg-[#A855F7] text-[#F8FAFC] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              <span>Save Profile &amp; Continue</span>
            </button>
          </form>

          {/* Live Identity Card Preview */}
          <aside className="lg:col-span-5 space-y-3">
            <h2 className="text-sm font-semibold text-[#A1A1AA]">Live Creator Preview</h2>
            <div className="bg-[#191925] border border-white/[0.08] rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-4">
                <AvatarMark
                  src={avatarUrl}
                  name={displayName || 'Creator'}
                  size="xl"
                  ringColor="gold"
                />
                <div className="min-w-0">
                  <p className="font-editorial text-xl font-bold text-[#F8FAFC] truncate">
                    {displayName.trim() || 'Your Display Name'}
                  </p>
                  <p className="text-xs text-[#A1A1AA] truncate">
                    @{username.replace(/^@+/, '').toLowerCase() || 'handle'}
                  </p>
                  <p className="text-xs text-[#A855F7] mt-1">
                    {category || 'Category'} · {cityLocation || 'City'}
                  </p>
                </div>
              </div>
              <p className="text-xs text-[#F8FAFC]/85 leading-relaxed">
                {bio.trim() || 'Your creator bio will appear on your portfolio and Fashion Court cards.'}
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
