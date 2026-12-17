import React from 'react';
import Link from 'next/link';
import ExternalLink from '@/components/ExternalLink';
import { linkifyParagraph } from '@/lib/blog-links';
import type { ContentBlock, ContentSection } from '@/lib/content-blocks';

function linkClass(label: string): string {
  const base = 'text-primary-600 underline';
  return /^https?:\/\//i.test(label) ? `${base} break-all` : base;
}

function RichLinks({ text }: { text: string }) {
  const parts = linkifyParagraph(text);
  return (
    <>
      {parts.map((part, index) => {
        if (part.kind === 'text') return <React.Fragment key={index}>{part.value}</React.Fragment>;
        if (part.kind === 'internal') {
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

export function LinkedText({ text }: { text: string }) {
  const chunks = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {chunks.map((chunk, index) => {
        if (chunk.startsWith('**') && chunk.endsWith('**') && chunk.length > 4) {
          return (
            <strong key={index} className="font-semibold text-gray-900">
              <RichLinks text={chunk.slice(2, -2)} />
            </strong>
          );
        }
        return <RichLinks key={index} text={chunk} />;
      })}
    </>
  );
}

function BlockView({ block }: { block: ContentBlock }) {
  if (block.type === 'paragraph') {
    return (
      <p className="mb-4">
        <LinkedText text={block.text} />
      </p>
    );
  }
  if (block.type === 'list') {
    return (
      <ul className="mb-4 list-disc space-y-2 pl-5">
        {block.items.map((item) => (
          <li key={item}>
            <LinkedText text={item} />
          </li>
        ))}
      </ul>
    );
  }
  return (
    <figure className="mb-6">
      {block.caption ? (
        <figcaption className="mb-2 text-sm font-semibold text-gray-900">
          <LinkedText text={block.caption} />
        </figcaption>
      ) : null}
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-900">
            <tr>
              {block.headers.map((header) => (
                <th key={header} scope="col" className="border-b border-gray-200 px-3 py-2 font-semibold align-bottom">
                  <LinkedText text={header} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row) => (
              <tr key={row.join('|')} className="odd:bg-white even:bg-gray-50">
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex} className="border-b border-gray-100 px-3 py-2 align-top text-gray-800">
                    <LinkedText text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {block.note ? (
        <p className="mt-2 text-xs text-gray-500">
          <LinkedText text={block.note} />
        </p>
      ) : null}
    </figure>
  );
}

export default function ContentSections({ sections }: { sections: ContentSection[] }) {
  if (sections.length === 0) return null;
  return (
    <section className="py-16 bg-white border-t border-gray-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-gray-700 leading-relaxed">
        {sections.map((section) => (
          <div key={section.heading}>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{section.heading}</h2>
            {section.blocks.map((block, index) => (
              <BlockView key={index} block={block} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
