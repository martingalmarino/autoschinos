'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';

const ADSENSE_SRC =
  'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6771833588582297';

const INTERACTION_EVENTS = ['pointerdown', 'keydown', 'touchstart', 'scroll'] as const;

export default function DeferredAdSense() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (enabled) return undefined;
    const enable = () => setEnabled(true);
    const options: AddEventListenerOptions = { passive: true };
    for (const event of INTERACTION_EVENTS) {
      window.addEventListener(event, enable, options);
    }
    return () => {
      for (const event of INTERACTION_EVENTS) {
        window.removeEventListener(event, enable);
      }
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <Script
      id="google-adsense"
      strategy="lazyOnload"
      src={ADSENSE_SRC}
      crossOrigin="anonymous"
    />
  );
}
