/**
 * One-time source asset preparation.
 *
 * Both certificate scans are stored portrait but hold landscape content, and
 * neither carries an EXIF APP1 block — the rotation is baked into the pixels.
 * That means sharp.rotate() with no argument is a no-op and Astro's <Image />
 * has no rotate prop, so orientation has to be fixed here rather than at build
 * time. Run once with `npm run prep:assets`; the output is committed and this
 * script does not run during `astro build`.
 *
 * If a certificate comes out upside down, flip ANGLE to 90.
 */
import sharp from 'sharp';
import { execFileSync } from 'node:child_process';
import { mkdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const sourceDir = resolve(here, '../..'); // the portofolio/ folder
const outDir = resolve(here, '../src/assets/certs');

const ANGLE = -90;

const jobs = [
  ['sertifikat_kahim.jpeg', 'hmps-chairman-award.jpg'],
  ['sertifikat_mentoring.jpeg', 'mentoring-committee.jpg'],
];

await mkdir(outDir, { recursive: true });

for (const [from, to] of jobs) {
  const input = resolve(sourceDir, from);
  const output = resolve(outDir, to);

  const { width, height } = await sharp(input)
    .rotate(ANGLE)
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(output);

  console.log(`${from} -> src/assets/certs/${to}  (${width}x${height})`);
}

/* ---------------------------------------------------------------------------
   Hero portrait. The source is 842x1280 (~2:3) and correctly oriented, but a
   2:3 frame leaves a lot of empty classroom above and below the subject.
   Cropping to 4:5 here — rather than with CSS object-cover — keeps the file's
   intrinsic dimensions equal to what actually renders, so the width/height
   Astro emits are the real ones and nothing has to fight for CLS.
   --------------------------------------------------------------------------- */
const PORTRAIT_TOP = 150; // px from the top; leaves headroom above the subject

const portraitIn = resolve(sourceDir, 'foto_pribadi.jpeg');
const portraitOut = resolve(here, '../src/assets/portrait.jpg');

const { width: srcW, height: srcH } = await sharp(portraitIn).metadata();
const cropH = Math.min(Math.round(srcW * (5 / 4)), srcH - PORTRAIT_TOP);

const portrait = await sharp(portraitIn)
  .extract({ left: 0, top: PORTRAIT_TOP, width: srcW, height: cropH })
  .jpeg({ quality: 90, mozjpeg: true })
  .toFile(portraitOut);

console.log(
  `foto_pribadi.jpeg -> src/assets/portrait.jpg  (${portrait.width}x${portrait.height})`,
);

/* ---------------------------------------------------------------------------
   Pertamina letter of appreciation.

   The source PDF carries a full identity set — NIK, place and date of birth,
   and home address — in one block. NIK + DOB + address is precisely the
   combination used for identity fraud in Indonesia, and a NIK cannot be
   reissued the way a leaked password can be rotated. So the block is covered
   with an opaque bar before the image is ever written into src/.

   The bar is solid, not a blur: blur is reversible in principle and reads as
   accidental. Coordinates are fractions of page size, so they hold at any
   render DPI. The intermediate unredacted render goes to the OS temp dir and
   is deleted in a finally — it never touches this repo.

   Everything of evidentiary value survives: letterhead, letter number, the
   subject line, the addressee name above the block, the body confirming the
   Inventory Management System work, the 26 Feb – 6 Apr 2026 period, and the
   signature.

   Requires poppler's pdftoppm on PATH. The output is committed, so this step
   is skipped rather than fatal when poppler is absent.
   --------------------------------------------------------------------------- */
const REDACT = { x0: 0.09, x1: 0.82, y0: 0.3825, y1: 0.4705 };

const letterOut = resolve(outDir, 'pertamina-appreciation.jpg');
const tmpPrefix = join(tmpdir(), `pertamina-${process.pid}`);
const tmpPage = `${tmpPrefix}-1.png`;

try {
  execFileSync(
    'pdftoppm',
    ['-png', '-r', '160', '-f', '1', '-l', '1', resolve(sourceDir, 'Pertamina_Cv.pdf'), tmpPrefix],
    { stdio: 'pipe' },
  );

  const page = sharp(tmpPage);
  const { width: pw, height: ph } = await page.metadata();

  const barW = Math.round(pw * (REDACT.x1 - REDACT.x0));
  const barH = Math.round(ph * (REDACT.y1 - REDACT.y0));
  const bar = await sharp({
    create: { width: barW, height: barH, channels: 3, background: '#000000' },
  })
    .png()
    .toBuffer();

  const letter = await page
    .composite([
      { input: bar, left: Math.round(pw * REDACT.x0), top: Math.round(ph * REDACT.y0) },
    ])
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(letterOut);

  console.log(
    `Pertamina_Cv.pdf -> src/assets/certs/pertamina-appreciation.jpg  (${letter.width}x${letter.height}, identity block redacted)`,
  );
} catch (error) {
  if (error?.code === 'ENOENT') {
    console.warn('! pdftoppm not on PATH — skipping Pertamina letter (committed output kept)');
  } else {
    throw error;
  }
} finally {
  await rm(tmpPage, { force: true });
}
