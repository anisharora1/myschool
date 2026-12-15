import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SUPPORTED_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.tiff', '.tif']);
const FULL_MAX_WIDTH = 1600;
const THUMB_MAX_WIDTH = 400;

const slugifyName = (filename) => {
  const extIndex = filename.lastIndexOf('.');
  const base = (extIndex >= 0 ? filename.slice(0, extIndex) : filename)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base || 'photo';
};

async function optimizeEventImages(eventSlug) {
  const inputDir = path.resolve(process.cwd(), 'photos-raw', eventSlug);
  const outputDir = path.resolve(process.cwd(), 'public', 'events', eventSlug);
  const thumbDir = path.join(outputDir, 'thumbs');

  let entries;
  try {
    entries = await fs.readdir(inputDir, { withFileTypes: true });
  } catch (error) {
    if (error.code === 'ENOENT') {
      console.log(`No raw photos directory found at ${inputDir}. Nothing to optimize.`);
      return;
    }
    throw error;
  }

  const imageFiles = entries
    .filter((entry) => entry.isFile() && SUPPORTED_EXTENSIONS.has(path.extname(entry.name).toLowerCase()))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b));

  if (imageFiles.length === 0) {
    console.log(`No supported image files found in ${inputDir}.`);
    return;
  }

  await fs.mkdir(thumbDir, { recursive: true });

  const usedNames = new Set();
  const manifest = [];

  for (const fileName of imageFiles) {
    let cleanBase = slugifyName(fileName);
    let suffix = 2;
    while (usedNames.has(cleanBase)) {
      cleanBase = `${slugifyName(fileName)}-${suffix}`;
      suffix += 1;
    }
    usedNames.add(cleanBase);

    const inputPath = path.join(inputDir, fileName);
    const fullFile = `${cleanBase}.webp`;
    const thumbFile = `${cleanBase}.webp`;
    const fullOutPath = path.join(outputDir, fullFile);
    const thumbOutPath = path.join(thumbDir, thumbFile);

    const fullInfo = await sharp(inputPath)
      .rotate()
      .resize({ width: FULL_MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(fullOutPath);

    await sharp(inputPath)
      .rotate()
      .resize({ width: THUMB_MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(thumbOutPath);

    manifest.push({
      src: `/events/${eventSlug}/${fullFile}`,
      thumb: `/events/${eventSlug}/thumbs/${thumbFile}`,
      width: fullInfo.width,
      height: fullInfo.height,
      alt: `TODO_CONFIRM: describe ${cleanBase} at ${eventSlug}`,
      caption: 'TODO_CONFIRM (First name and class only, e.g. Aarav, Class 5)',
      category: 'TODO_CONFIRM',
    });
  }

  console.log(`Optimized ${manifest.length} image(s) into public/events/${eventSlug}/`);
  console.log('\nPaste into src/data/events/scienceExhibition2026.js (use first name and class only):');
  console.log(JSON.stringify(manifest, null, 2));
}

const eventSlug = process.argv[2] || 'science-exhibition-2026';
optimizeEventImages(eventSlug).catch((err) => {
  console.error('Image optimization failed:', err);
  process.exitCode = 1;
});
