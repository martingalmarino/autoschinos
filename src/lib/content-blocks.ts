/** Secciones de texto para fichas y páginas de marca. Los enlaces van en markdown. */

export interface ContentParagraph {
  type: 'paragraph';
  text: string;
}

export interface ContentList {
  type: 'list';
  items: string[];
}

export interface ContentTable {
  type: 'table';
  caption?: string;
  headers: string[];
  rows: string[][];
  note?: string;
}

export type ContentBlock = ContentParagraph | ContentList | ContentTable;

export interface ContentSection {
  heading: string;
  blocks: ContentBlock[];
}

export interface EditorialFaq {
  question: string;
  answer: string;
}

export interface EditorialEntry {
  title?: string;
  description?: string;
  h1?: string;
  sections?: ContentSection[];
  faqs?: EditorialFaq[];
}

export function contentStrings(sections: ContentSection[]): string[] {
  const texts: string[] = [];
  for (const section of sections) {
    texts.push(section.heading);
    for (const block of section.blocks) {
      if (block.type === 'paragraph') texts.push(block.text);
      else if (block.type === 'list') texts.push(...block.items);
      else {
        if (block.caption) texts.push(block.caption);
        texts.push(...block.headers);
        for (const row of block.rows) texts.push(...row);
        if (block.note) texts.push(block.note);
      }
    }
  }
  return texts;
}
