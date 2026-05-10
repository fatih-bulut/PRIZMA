import sharp from "sharp";

const MAX_WIDTH = 1800;

const normalizeSize = async (input: Buffer) => {
  return sharp(input)
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .png()
    .toBuffer();
};

export const buildVisionVariants = async (input: Buffer): Promise<Buffer[]> => {
  const base = await normalizeSize(input);

  const grayscale = await sharp(base)
    .grayscale()
    .normalize()
    .png()
    .toBuffer();

  const threshold = await sharp(base)
    .grayscale()
    .normalize()
    .threshold(165)
    .png()
    .toBuffer();

  const sharpened = await sharp(base)
    .grayscale()
    .normalize()
    .sharpen({ sigma: 1.3 })
    .png()
    .toBuffer();

  const denoisedThreshold = await sharp(base)
    .grayscale()
    .median(1)
    .normalize()
    .threshold(150)
    .png()
    .toBuffer();

  return [base, grayscale, threshold, sharpened, denoisedThreshold];
};
