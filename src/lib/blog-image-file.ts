import fs from 'node:fs';

export interface ImageFileInfo {
  width: number;
  height: number;
  bytes: number;
}

function u16le(buf: Buffer, offset: number): number {
  return buf[offset] | (buf[offset + 1] << 8);
}

function u16be(buf: Buffer, offset: number): number {
  return (buf[offset] << 8) | buf[offset + 1];
}

function u24le(buf: Buffer, offset: number): number {
  return buf[offset] | (buf[offset + 1] << 8) | (buf[offset + 2] << 16);
}

/** Lee ancho y alto de JPEG o WebP a partir de los bytes del archivo. */
export function readImageSize(buf: Buffer): { width: number; height: number } | null {
  if (buf.length >= 24 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
    const chunk = buf.toString('ascii', 12, 16);
    if (chunk === 'VP8X' && buf.length >= 30) {
      return { width: u24le(buf, 24) + 1, height: u24le(buf, 27) + 1 };
    }
    if (chunk === 'VP8 ' && buf.length >= 30) {
      return { width: u16le(buf, 26) & 0x3fff, height: u16le(buf, 28) & 0x3fff };
    }
    if (chunk === 'VP8L' && buf.length >= 25) {
      const bits = buf[21] | (buf[22] << 8) | (buf[23] << 16) | (buf[24] << 24);
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
    return null;
  }

  if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    let offset = 2;
    while (offset + 9 < buf.length) {
      if (buf[offset] !== 0xff) {
        offset += 1;
        continue;
      }
      const marker = buf[offset + 1];
      if (marker === 0xd8 || marker === 0xd9) {
        offset += 2;
        continue;
      }
      const size = u16be(buf, offset + 2);
      if (size < 2) return null;
      const sof =
        (marker >= 0xc0 && marker <= 0xc3) ||
        (marker >= 0xc5 && marker <= 0xc7) ||
        (marker >= 0xc9 && marker <= 0xcb) ||
        (marker >= 0xcd && marker <= 0xcf);
      if (sof) {
        return { height: u16be(buf, offset + 5), width: u16be(buf, offset + 7) };
      }
      offset += 2 + size;
    }
  }
  return null;
}

export function inspectImageFile(filePath: string): ImageFileInfo {
  const buf = fs.readFileSync(filePath);
  const size = readImageSize(buf);
  if (!size) {
    throw new Error(`no se pudo leer el tamaño de ${filePath}`);
  }
  return { width: size.width, height: size.height, bytes: buf.length };
}
