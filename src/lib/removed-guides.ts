/** Las notas de /guias se retiraron. /guias va a /blog; el detalle responde 301 o 410. */
export function isRemovedGuidePath(pathname: string): boolean {
  return pathname.startsWith('/guias/') && pathname.length > '/guias/'.length;
}
