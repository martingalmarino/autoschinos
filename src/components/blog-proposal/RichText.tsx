import React from 'react';
import Link from 'next/link';
import ExternalLink from '@/components/ExternalLink';
import { blogPostHrefIsLive } from '@/lib/blog';
import { linkifyParagraph } from '@/lib/blog-links';

function linkClass(label: string): string {
  const base = 'font-medium text-primary-700 underline decoration-primary-300 underline-offset-2 hover:text-primary-800';
  return /^https?:\/\//i.test(label) ? `${base} break-all` : base;
}

export default function RichText({ text }: { text: string }) {
  const parts = linkifyParagraph(text);
  return (
    <>
      {parts.map((part, index) => {
        if (part.kind === 'text') return <React.Fragment key={index}>{part.value}</React.Fragment>;
        if (part.kind === 'internal') {
          if (!blogPostHrefIsLive(part.href)) {
            return <React.Fragment key={index}>{part.label}</React.Fragment>;
          }
          return (
            <Link key={index} href={part.href} className={linkClass(part.label)}>
              {part.label}
            </Link>
          );
        }
        return (
          <ExternalLink
            key={index}
            href={part.href}
            className={linkClass(part.label)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {part.label}
          </ExternalLink>
        );
      })}
    </>
  );
}
