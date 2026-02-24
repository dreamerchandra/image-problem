export interface ImageFile {
  id: number;
  name: string;
  url: string;
  size: number;
  tag: string;
  uploadedAt: string;
  width: number;
  height: number;
}

const BASE_IMAGES = [
  { filename: "anders-jilden-cYrMQA7a3Wc-unsplash.jpg", label: "Anders Jilden" },
  { filename: "christian-joudrey-u_nsiSvPEak-unsplash.jpg", label: "Christian Joudrey" },
  { filename: "dan-freeman-wAn4RfmXtxU-unsplash.jpg", label: "Dan Freeman" },
  { filename: "dummy.png", label: "Dummy" },
  { filename: "grant-ritchie-x1w_Q78xNEY-unsplash.jpg", label: "Grant Ritchie" },
  { filename: "jonatan-pie-3l3RwQdHRHg-unsplash.jpg", label: "Jonatan Pie" },
  { filename: "pietro-de-grandi-T7K4aEPoGGk-unsplash.jpg", label: "Pietro De Grandi" },
];

const SIZES_KB = [320, 480, 512, 640, 720, 800, 1024, 1280, 1536, 2048];

const TAGS = [
  "nature", "landscape", "travel", "architecture",
  "portrait", "abstract", "urban", "wildlife",
];

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function randBetween(min: number, max: number, seed: number) {
  return min + Math.floor(seededRandom(seed) * (max - min + 1));
}

export function getAllFiles(): { files: ImageFile[]; total: number } {
  const files: ImageFile[] = Array.from({ length: 10000 }, (_, i) => {
    const base = BASE_IMAGES[i % BASE_IMAGES.length];
    const sizeKb = SIZES_KB[randBetween(0, SIZES_KB.length - 1, i + 1)];
    const tag = TAGS[randBetween(0, TAGS.length - 1, i + 7)];

    const daysAgo = randBetween(0, 365, i + 13);
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);

    const ext = base.filename.split(".").pop()!;

    return {
      id: i + 1,
      name: `${base.label.toLowerCase().replace(/\s+/g, "-")}-${String(i + 1).padStart(3, "0")}.${ext}`,
      url: `/images/${base.filename}?v=${i + 1}`,
      size: sizeKb * 1024,
      tag,
      uploadedAt: date.toISOString(),
      width: randBetween(800, 4000, i + 3),
      height: randBetween(600, 3000, i + 5),
    };
  });

  return { files, total: files.length };
}
