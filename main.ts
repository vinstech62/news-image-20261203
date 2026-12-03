// news-image-20261203: copy the front-page image summing up Thursday 3 December
// 2026's world news to the grader's output directory. Node 22, standard
// library only, no network: the image is the entry.png beside this file.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts     (defaults to /output)
//
// The gate, not this program, refuses an image past its limits; this program
// still copies it and names each refusal on stderr, so a local run shows the
// problem before submitting. It never chmods the output directory itself
// (that fails as the sandbox's unprivileged user); it only chmods the file
// it wrote, 0644, before exiting.

import { chmodSync, copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SRC = fileURLToPath(new URL('./entry.png', import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const DEST = join(OUT_DIR, 'entry.png');

const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;

/** Width and height from a PNG IHDR or a JPEG frame header, or null. */
function imageSize(buf: Buffer): { width: number; height: number } | null {
  const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (buf.length >= 24 && buf.subarray(0, 8).equals(pngMagic) && buf.toString('ascii', 12, 16) === 'IHDR') {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  if (buf.length < 3 || buf[0] !== 0xff || buf[1] !== 0xd8 || buf[2] !== 0xff) return null;
  let at = 2;
  while (at + 9 <= buf.length && buf[at] === 0xff) {
    const marker = buf[at + 1] as number;
    if (marker === 0xff) {
      at += 1;
    } else if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd9)) {
      at += 2;
    } else if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { width: buf.readUInt16BE(at + 7), height: buf.readUInt16BE(at + 5) };
    } else if (marker === 0xda) {
      return null;
    } else {
      at += 2 + buf.readUInt16BE(at + 2);
    }
  }
  return null;
}

const bytes = readFileSync(SRC);
const size = imageSize(bytes);

const refusals: string[] = [];
if (bytes.length > MAX_BYTES) refusals.push(`entry.png is ${bytes.length} bytes (max ${MAX_BYTES})`);
if (size === null) {
  refusals.push('entry.png is neither a PNG nor a JPEG (first bytes)');
} else if (size.width > MAX_SIDE || size.height > MAX_SIDE) {
  refusals.push(`entry.png is ${size.width}x${size.height} pixels (max ${MAX_SIDE}x${MAX_SIDE})`);
}

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SRC, DEST);
chmodSync(DEST, 0o644);

// A copy that lands short (disk full, killed mid-write) must not pass as
// the entry: read the copy back and compare it with the source bytes.
const copied = readFileSync(DEST);
if (!copied.equals(bytes)) {
  refusals.push(`copy to ${DEST} does not match entry.png (${copied.length} of ${bytes.length} bytes)`);
}

if (refusals.length > 0) {
  for (const line of refusals) console.error(`refusal: ${line}`);
} else if (size !== null) {
  console.log(`wrote ${DEST} (${bytes.length} bytes, ${size.width}x${size.height})`);
}
