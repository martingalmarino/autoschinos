'use client';

import React, { useState } from 'react';

export default function ShareBar({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  function pageUrl(): string {
    return window.location.href;
  }

  function open(kind: 'whatsapp' | 'x') {
    const url = pageUrl();
    const href =
      kind === 'whatsapp'
        ? `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`
        : `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
    window.open(href, '_blank', 'noopener,noreferrer');
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(pageUrl());
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const button =
    'inline-flex items-center rounded-full border border-stone-300 bg-white px-3 py-1.5 text-sm font-medium text-stone-800 hover:border-stone-900';

  return (
    <div className="flex flex-wrap items-center gap-2" data-section="share">
      <span className="mr-1 text-sm font-semibold text-stone-700">Compartir</span>
      <button type="button" className={button} onClick={() => open('whatsapp')}>
        WhatsApp
      </button>
      <button type="button" className={button} onClick={() => open('x')}>
        X
      </button>
      <button type="button" className={button} onClick={copy}>
        {copied ? 'Enlace copiado' : 'Copiar enlace'}
      </button>
    </div>
  );
}
