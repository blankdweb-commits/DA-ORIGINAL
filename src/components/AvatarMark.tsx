import React, { useState } from 'react';

interface AvatarMarkProps {
  src?: string;
  name: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  ringColor?: 'purple' | 'gold' | 'subtle';
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg' | 'xl', string> = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-xs',
  lg: 'w-14 h-14 text-base',
  xl: 'w-24 h-24 text-2xl',
};

const RING_CLASSES: Record<'purple' | 'gold' | 'subtle', string> = {
  purple: 'ring-2 ring-[#9333EA]',
  gold: 'ring-2 ring-[#F5B942]',
  subtle: 'ring-1 ring-white/15',
};

export const AvatarMark: React.FC<AvatarMarkProps> = ({
  src,
  name,
  size = 'md',
  ringColor = 'subtle',
}) => {
  const [errored, setErrored] = useState(false);

  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  if (!src || errored) {
    return (
      <div
        className={`${SIZE_CLASSES[size]} ${RING_CLASSES[ringColor]} rounded-full bg-[#191925] text-[#F8FAFC] font-semibold flex items-center justify-center shrink-0`}
        aria-hidden="true"
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={`${SIZE_CLASSES[size]} ${RING_CLASSES[ringColor]} rounded-full object-cover object-top shrink-0 bg-[#191925]`}
    />
  );
};
