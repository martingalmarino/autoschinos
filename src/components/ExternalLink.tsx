import React from 'react';
import { externalRel } from '@/lib/external-rel';

type ExternalLinkProps = Omit<React.ComponentProps<'a'>, 'href' | 'rel'> & {
  href: string;
  rel?: string;
  /** Solo surte efecto si href es la excepción de Motoguía. */
  follow?: boolean;
};

/** Enlace que suma rel="nofollow" cuando el href apunta a otro dominio. */
export default function ExternalLink({ href, rel, follow, ...props }: ExternalLinkProps) {
  return <a href={href} {...props} rel={externalRel(href, rel, follow)} />;
}
