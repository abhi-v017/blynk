export interface FontOption {
  value: string;
  vibe: string;
  sample: string;
  weights: string;
}

export const FONT_OPTIONS: FontOption[] = [
  { value: "Plus Jakarta Sans", vibe: "Clean & Modern", sample: "Your Name", weights: "400;500;600;700" },
  { value: "Space Grotesk", vibe: "Tech & Sharp", sample: "Your Name", weights: "500;600;700" },
  { value: "Outfit", vibe: "Crisp Minimal", sample: "Your Name", weights: "400;500;600;700" },
  { value: "Nunito", vibe: "Warm & Friendly", sample: "Your Name", weights: "400;600;700" },
  { value: "Fredoka", vibe: "Playful & Bubbly", sample: "Your Name", weights: "400;500;600" },
  { value: "Quicksand", vibe: "Soft & Rounded", sample: "Your Name", weights: "500;600;700" },
  { value: "Playfair Display", vibe: "Classic Editorial", sample: "Your Name", weights: "500;600;700" },
  { value: "Fraunces", vibe: "Warm Serif", sample: "Your Name", weights: "400;500;600;700" },
  { value: "Lora", vibe: "Storyteller", sample: "Your Name", weights: "400;500;600;700" },
  { value: "Caveat", vibe: "Handwritten", sample: "Your Name", weights: "500;600;700" },
  { value: "Pacifico", vibe: "Retro Brush", sample: "Your Name", weights: "400" },
  { value: "Syne", vibe: "Artistic Studio", sample: "Your Name", weights: "600;700" },
  { value: "Bebas Neue", vibe: "Tall Poster", sample: "YOUR NAME", weights: "400" },
  { value: "JetBrains Mono", vibe: "Developer Code", sample: "Your Name", weights: "400;500;600" },
];

export type FontValue = (typeof FONT_OPTIONS)[number]["value"];

function fontWeights(family: string) {
  return FONT_OPTIONS.find((f) => f.value === family)?.weights ?? "400;600";
}

/** Build a single Google Fonts stylesheet URL for two families used in a theme. */
export function buildGoogleFontsHref(display: string, body: string) {
  const families = new Set([display, body]);
  const parts = Array.from(families).map(
    (fam) => `family=${encodeURIComponent(fam)}:wght@${fontWeights(fam)}`
  );
  return `https://fonts.googleapis.com/css2?${parts.join("&")}&display=swap`;
}

/** Build a Google Fonts stylesheet URL for all curated fonts (used in studio font picker). */
export function buildAllGoogleFontsHref() {
  const parts = FONT_OPTIONS.map(
    (f) => `family=${encodeURIComponent(f.value)}:wght@${f.weights}`
  );
  return `https://fonts.googleapis.com/css2?${parts.join("&")}&display=swap`;
}
