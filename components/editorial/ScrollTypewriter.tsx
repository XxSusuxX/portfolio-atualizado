'use client';

import React, { useEffect, useState } from 'react';

export interface ScrollTypewriterProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
  /** Kept for backwards compatibility with existing callers */
  isHero?: boolean;
  /** Kept for backwards compatibility with existing callers */
  initialChars?: number;
  /** Cursor color theme */
  cursorColor?: 'gold' | 'mint';
}

/**
 * Editorial Heading with Subtle Caret Accent
 * - Renders the full heading text immediately at 100% opacity so fast scrolling,
 *   anchor jumps, or small viewports NEVER leave truncated words.
 * - Optionally plays a lightweight cursor-blink accent on mount without hiding text.
 */
export const ScrollTypewriter: React.FC<ScrollTypewriterProps> = ({
  text,
  className = '',
  as: Tag = 'h2',
  isHero = false,
  cursorColor = 'gold',
}) => {
  const [showCaret, setShowCaret] = useState(isHero);

  useEffect(() => {
    if (!isHero) return;
    const timer = setTimeout(() => setShowCaret(false), 3200);
    return () => clearTimeout(timer);
  }, [isHero]);

  const cursorBorderClass =
    cursorColor === 'mint'
      ? 'border-emerald-300/80'
      : 'border-amber-300/80';

  return (
    <Tag
      className={`relative break-normal hyphens-none ${className}`}
      aria-label={text}
    >
      <span>{text}</span>
      {showCaret && (
        <span
          aria-hidden="true"
          className={`inline-block w-0 h-[0.8em] ml-1.5 border-r-[2px] align-baseline translate-y-[0.06em] animate-pulse ${cursorBorderClass}`}
        />
      )}
    </Tag>
  );
};
