import { ThemePreset, ThemeConfig } from "./types";

export const PASTEL_PALETTE = [
  { name: "Sage", hex: "#EAEFE9", text: "#1F2922" },
  { name: "Oat", hex: "#F7F4EE", text: "#26221D" },
  { name: "Lavender", hex: "#F2EFF8", text: "#271F36" },
  { name: "Sky", hex: "#EAF0F6", text: "#192433" },
  { name: "Blush", hex: "#F8ECEE", text: "#2B1D20" },
  { name: "Sand", hex: "#F3EFE6", text: "#2B261F" },
  { name: "Cloud", hex: "#F8FAFC", text: "#0F172A" },
  { name: "Charcoal", hex: "#17191C", text: "#F3F4F6" },
] as const;

export const DEFAULT_THEME: ThemePreset["theme"] = {
  background: {
    type: "color",
    color: "#EAEFE9",
    color2: "#DDE5DC",
    gradientAngle: 180,
    imageUrl: "",
    overlay: 0.2,
  },
  font: {
    family: "Space Grotesk",
    bodyFamily: "Inter",
    color: "#1F2922",
    mutedColor: "#5A6B5F",
    size: "md",
  },
  button: {
    shape: "soft",
    fill: "solid",
    bgColor: "#1F2922",
    textColor: "#EAEFE9",
    borderColor: "#1F2922",
    spacing: "normal",
    iconStyle: "auto",
  },
  layout: "stack",
  animation: "fade",
  avatarShape: "circle",
};

export function normalizeTheme(raw: unknown, userId: string): ThemeConfig {
  const t = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const bg = (t.background && typeof t.background === "object" ? t.background : {}) as Record<string, unknown>;
  const font = (t.font && typeof t.font === "object" ? t.font : {}) as Record<string, unknown>;
  const btn = (t.button && typeof t.button === "object" ? t.button : {}) as Record<string, unknown>;

  const shapeRaw = btn.shape;
  const safeShape =
    shapeRaw === "sharp" || shapeRaw === "pill"
      ? shapeRaw
      : "soft";

  const fillRaw = btn.fill;
  const safeFill =
    fillRaw === "outline" || fillRaw === "glass" ? fillRaw : "solid";

  const safeBgColor =
    typeof btn.bgColor === "string" && btn.bgColor
      ? btn.bgColor
      : typeof btn.color === "string" && btn.color
      ? btn.color
      : DEFAULT_THEME.button.bgColor;

  const safeTextColor =
    typeof btn.textColor === "string" && btn.textColor
      ? btn.textColor
      : DEFAULT_THEME.button.textColor;

  const safeBorderColor =
    typeof btn.borderColor === "string" && btn.borderColor
      ? btn.borderColor
      : safeBgColor;

  return {
    userId,
    presetId: typeof t.presetId === "string" ? t.presetId : "sage-minimal",
    background: {
      type: bg.type === "gradient" || bg.type === "image" ? bg.type : "color",
      color: typeof bg.color === "string" && bg.color ? bg.color : DEFAULT_THEME.background.color,
      color2: typeof bg.color2 === "string" && bg.color2 ? bg.color2 : DEFAULT_THEME.background.color2,
      gradientAngle: typeof bg.gradientAngle === "number" ? bg.gradientAngle : DEFAULT_THEME.background.gradientAngle,
      imageUrl: typeof bg.imageUrl === "string" ? bg.imageUrl : DEFAULT_THEME.background.imageUrl,
      overlay: typeof bg.overlay === "number" ? bg.overlay : DEFAULT_THEME.background.overlay,
    },
    font: {
      family: typeof font.family === "string" && font.family ? font.family : DEFAULT_THEME.font.family,
      bodyFamily: typeof font.bodyFamily === "string" && font.bodyFamily ? font.bodyFamily : DEFAULT_THEME.font.bodyFamily,
      color: typeof font.color === "string" && font.color ? font.color : DEFAULT_THEME.font.color,
      mutedColor: typeof font.mutedColor === "string" && font.mutedColor ? font.mutedColor : DEFAULT_THEME.font.mutedColor,
      size: font.size === "sm" || font.size === "lg" ? font.size : "md",
    },
    button: {
      shape: safeShape,
      fill: safeFill,
      bgColor: safeBgColor,
      textColor: safeTextColor,
      borderColor: safeBorderColor,
      spacing: btn.spacing === "compact" || btn.spacing === "roomy" ? btn.spacing : "normal",
      iconStyle: btn.iconStyle === "none" || btn.iconStyle === "custom" ? btn.iconStyle : "auto",
    },
    layout: t.layout === "grid" ? "grid" : "stack",
    animation: t.animation === "pop" || t.animation === "rise" || t.animation === "none" ? t.animation : "fade",
    avatarShape: t.avatarShape === "square" || t.avatarShape === "squircle" ? t.avatarShape : "circle",
  };
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: "sage-minimal",
    name: "Sage Minimal",
    description: "Soft pastel sage canvas, deep slate type, quiet organic balance.",
    theme: DEFAULT_THEME,
  },
  {
    id: "paper-oat",
    name: "Paper & Oat",
    description: "Warm linen paper, editorial serif type, crisp outline buttons.",
    theme: {
      background: {
        type: "color",
        color: "#F7F4EE",
        color2: "#EDE7DC",
        gradientAngle: 180,
        imageUrl: "",
        overlay: 0.1,
      },
      font: {
        family: "Fraunces",
        bodyFamily: "Inter",
        color: "#26221D",
        mutedColor: "#6E665D",
        size: "md",
      },
      button: {
        shape: "soft",
        fill: "outline",
        bgColor: "transparent",
        textColor: "#26221D",
        borderColor: "#26221D",
        spacing: "roomy",
        iconStyle: "none",
      },
      layout: "stack",
      animation: "rise",
      avatarShape: "square",
    },
  },
  {
    id: "soft-lavender",
    name: "Soft Lavender",
    description: "Gentle pastel violet, deep ink contrast, soft pill buttons.",
    theme: {
      background: {
        type: "color",
        color: "#F2EFF8",
        color2: "#E5E0F0",
        gradientAngle: 180,
        imageUrl: "",
        overlay: 0.1,
      },
      font: {
        family: "Space Grotesk",
        bodyFamily: "Inter",
        color: "#271F36",
        mutedColor: "#6C627F",
        size: "md",
      },
      button: {
        shape: "pill",
        fill: "solid",
        bgColor: "#271F36",
        textColor: "#F2EFF8",
        borderColor: "#271F36",
        spacing: "normal",
        iconStyle: "none",
      },
      layout: "stack",
      animation: "fade",
      avatarShape: "circle",
    },
  },
  {
    id: "powder-sky",
    name: "Powder Sky",
    description: "Pale powder blue, deep navy accents, clean squircle avatar.",
    theme: {
      background: {
        type: "color",
        color: "#EAF0F6",
        color2: "#D8E3EF",
        gradientAngle: 180,
        imageUrl: "",
        overlay: 0.15,
      },
      font: {
        family: "Space Grotesk",
        bodyFamily: "Inter",
        color: "#192433",
        mutedColor: "#57687E",
        size: "md",
      },
      button: {
        shape: "soft",
        fill: "solid",
        bgColor: "#192433",
        textColor: "#EAF0F6",
        borderColor: "#192433",
        spacing: "normal",
        iconStyle: "auto",
      },
      layout: "stack",
      animation: "fade",
      avatarShape: "squircle",
    },
  },
  {
    id: "clean-charcoal",
    name: "Clean Charcoal",
    description: "Matte dark charcoal, crisp neutral borders, minimal and quiet.",
    theme: {
      background: {
        type: "color",
        color: "#17191C",
        color2: "#1F2227",
        gradientAngle: 180,
        imageUrl: "",
        overlay: 0.2,
      },
      font: {
        family: "Space Grotesk",
        bodyFamily: "Inter",
        color: "#F3F4F6",
        mutedColor: "#9098A6",
        size: "md",
      },
      button: {
        shape: "soft",
        fill: "outline",
        bgColor: "transparent",
        textColor: "#F3F4F6",
        borderColor: "#373C44",
        spacing: "normal",
        iconStyle: "none",
      },
      layout: "stack",
      animation: "none",
      avatarShape: "squircle",
    },
  },
];

export type ColorCategory = "pastel" | "contrast" | "solid" | "playful";

export const COLOR_CATEGORY_LABELS: { id: ColorCategory; label: string }[] = [
  { id: "pastel", label: "Pastel" },
  { id: "contrast", label: "Engaging" },
  { id: "solid", label: "Classic" },
  { id: "playful", label: "Playful" },
];

export interface CuratedSolid {
  id: string;
  name: string;
  category: ColorCategory;
  color: string;
  textColor: string;
  mutedColor: string;
}

export const CURATED_SOLIDS: CuratedSolid[] = [
  // Pastel (6)
  { id: "sage-mist", name: "Sage Mist", category: "pastel", color: "#EAEFE9", textColor: "#1F2922", mutedColor: "#5A6B5F" },
  { id: "warm-oat", name: "Warm Oat", category: "pastel", color: "#F7F4EE", textColor: "#26221D", mutedColor: "#756E65" },
  { id: "soft-lavender", name: "Lavender", category: "pastel", color: "#F2EFF8", textColor: "#271F36", mutedColor: "#6B5F80" },
  { id: "powder-sky", name: "Powder Sky", category: "pastel", color: "#EAF0F6", textColor: "#192433", mutedColor: "#57687E" },
  { id: "blush-rose", name: "Blush Rose", category: "pastel", color: "#F8ECEE", textColor: "#2B1D20", mutedColor: "#7A5D63" },
  { id: "peach-cream", name: "Peach Cream", category: "pastel", color: "#FDF1E8", textColor: "#332218", mutedColor: "#856554" },

  // Engaging / Contrastic (6)
  { id: "obsidian", name: "Obsidian", category: "contrast", color: "#141619", textColor: "#F8FAFC", mutedColor: "#94A3B8" },
  { id: "deep-forest", name: "Deep Forest", category: "contrast", color: "#162620", textColor: "#ECFDF5", mutedColor: "#86EFAC" },
  { id: "midnight-navy", name: "Midnight", category: "contrast", color: "#111A2C", textColor: "#F1F5F9", mutedColor: "#93C5FD" },
  { id: "espresso", name: "Espresso", category: "contrast", color: "#261C18", textColor: "#FAF5F0", mutedColor: "#D6C5B9" },
  { id: "velvet-plum", name: "Velvet Plum", category: "contrast", color: "#26162B", textColor: "#FAF5FF", mutedColor: "#D8B4FE" },
  { id: "terracotta", name: "Terracotta", category: "contrast", color: "#9E4733", textColor: "#FFF7ED", mutedColor: "#FED7AA" },

  // Classic Solid (6)
  { id: "pure-snow", name: "Pure Snow", category: "solid", color: "#FFFFFF", textColor: "#111827", mutedColor: "#6B7280" },
  { id: "warm-ivory", name: "Warm Ivory", category: "solid", color: "#FAF8F5", textColor: "#1F2937", mutedColor: "#6B7280" },
  { id: "cool-fog", name: "Cool Fog", category: "solid", color: "#F1F5F9", textColor: "#0F172A", mutedColor: "#64748B" },
  { id: "slate-stone", name: "Slate Stone", category: "solid", color: "#334155", textColor: "#F8FAFC", mutedColor: "#CBD5E1" },
  { id: "olive-clay", name: "Olive Clay", category: "solid", color: "#5C644E", textColor: "#FAFBF7", mutedColor: "#DDE2D5" },
  { id: "cobalt-ink", name: "Cobalt Ink", category: "solid", color: "#1E3A8A", textColor: "#EFF6FF", mutedColor: "#BFDBFE" },

  // Playful / Childish (6)
  { id: "buttercup", name: "Buttercup", category: "playful", color: "#FEF3C7", textColor: "#451A03", mutedColor: "#92400E" },
  { id: "bubblegum", name: "Bubblegum", category: "playful", color: "#FCE7F3", textColor: "#500724", mutedColor: "#9D174D" },
  { id: "sky-pop", name: "Sky Pop", category: "playful", color: "#DBEAFE", textColor: "#1E3A8A", mutedColor: "#1D4ED8" },
  { id: "mint-fizz", name: "Mint Fizz", category: "playful", color: "#D1FAE5", textColor: "#064E3B", mutedColor: "#047857" },
  { id: "tangerine", name: "Tangerine", category: "playful", color: "#FFEDD5", textColor: "#431407", mutedColor: "#9A3412" },
  { id: "lilac-candy", name: "Lilac Candy", category: "playful", color: "#EDE9FE", textColor: "#2E1065", mutedColor: "#6D28D9" },
];

export interface CuratedGradient {
  id: string;
  name: string;
  category: ColorCategory;
  color: string;
  color2: string;
  angle: number;
  textColor: string;
  mutedColor: string;
}

export const CURATED_GRADIENTS: CuratedGradient[] = [
  // Pastel (6)
  { id: "g-sage-dew", name: "Sage Dew", category: "pastel", color: "#EAEFE9", color2: "#D5E2D7", angle: 160, textColor: "#1F2922", mutedColor: "#5A6B5F" },
  { id: "g-oat-linen", name: "Oat Linen", category: "pastel", color: "#F7F4EE", color2: "#EAE2D3", angle: 160, textColor: "#26221D", mutedColor: "#756E65" },
  { id: "g-lavender-blush", name: "Lavender Blush", category: "pastel", color: "#F2EFF8", color2: "#F8E8EE", angle: 145, textColor: "#271F36", mutedColor: "#6B5F80" },
  { id: "g-sky-cloud", name: "Sky Cloud", category: "pastel", color: "#EAF0F6", color2: "#DCE8F5", angle: 180, textColor: "#192433", mutedColor: "#57687E" },
  { id: "g-peach-rose", name: "Peach Rose", category: "pastel", color: "#FDF1E8", color2: "#F8E2E7", angle: 150, textColor: "#332218", mutedColor: "#856554" },
  { id: "g-matcha-milk", name: "Matcha Milk", category: "pastel", color: "#ECF3E8", color2: "#F6F5ED", angle: 170, textColor: "#1F2922", mutedColor: "#5A6B5F" },

  // Engaging / Contrastic (6)
  { id: "g-midnight-slate", name: "Midnight Slate", category: "contrast", color: "#0F172A", color2: "#1E293B", angle: 160, textColor: "#F8FAFC", mutedColor: "#94A3B8" },
  { id: "g-emerald-night", name: "Emerald Night", category: "contrast", color: "#0D241C", color2: "#164032", angle: 155, textColor: "#ECFDF5", mutedColor: "#86EFAC" },
  { id: "g-velvet-dusk", name: "Velvet Dusk", category: "contrast", color: "#23142B", color2: "#3E1F47", angle: 150, textColor: "#FAF5FF", mutedColor: "#D8B4FE" },
  { id: "g-espresso-warm", name: "Espresso Warm", category: "contrast", color: "#1E1614", color2: "#3A2822", angle: 165, textColor: "#FAF5F0", mutedColor: "#D6C5B9" },
  { id: "g-deep-ocean", name: "Deep Ocean", category: "contrast", color: "#0F2027", color2: "#203A43", angle: 160, textColor: "#F0F9FF", mutedColor: "#BAE6FD" },
  { id: "g-crimson-night", name: "Crimson Dusk", category: "contrast", color: "#2B1118", color2: "#581C2C", angle: 155, textColor: "#FFF1F2", mutedColor: "#FECDD3" },

  // Classic / Subtle (6)
  { id: "g-soft-paper", name: "Soft Paper", category: "solid", color: "#FFFFFF", color2: "#F1F5F9", angle: 180, textColor: "#0F172A", mutedColor: "#64748B" },
  { id: "g-warm-sand", name: "Warm Sand", category: "solid", color: "#FAF8F5", color2: "#EFECE6", angle: 180, textColor: "#1F2937", mutedColor: "#6B7280" },
  { id: "g-cool-mist", name: "Cool Mist", category: "solid", color: "#E2E8F0", color2: "#F8FAFC", angle: 180, textColor: "#0F172A", mutedColor: "#475569" },
  { id: "g-graphite", name: "Graphite", category: "solid", color: "#27272A", color2: "#3F3F46", angle: 165, textColor: "#FAFAFA", mutedColor: "#A1A1AA" },
  { id: "g-stone-wash", name: "Stone Wash", category: "solid", color: "#57534E", color2: "#78716C", angle: 170, textColor: "#FAFAF9", mutedColor: "#E7E5E4" },
  { id: "g-charcoal-fade", name: "Charcoal Fade", category: "solid", color: "#18181B", color2: "#27272A", angle: 180, textColor: "#F4F4F5", mutedColor: "#A1A1AA" },

  // Playful / Childish (6)
  { id: "g-cotton-candy", name: "Cotton Candy", category: "playful", color: "#FCE7F3", color2: "#DBEAFE", angle: 135, textColor: "#1E1B4B", mutedColor: "#4338CA" },
  { id: "g-sunset-fizz", name: "Sunset Fizz", category: "playful", color: "#FEF3C7", color2: "#FCE7F3", angle: 135, textColor: "#451A03", mutedColor: "#9D174D" },
  { id: "g-lemon-mint", name: "Lemon Mint", category: "playful", color: "#FEF9C3", color2: "#D1FAE5", angle: 140, textColor: "#064E3B", mutedColor: "#047857" },
  { id: "g-berry-pop", name: "Berry Pop", category: "playful", color: "#EDE9FE", color2: "#FCE7F3", angle: 145, textColor: "#3B0764", mutedColor: "#7E22CE" },
  { id: "g-peach-soda", name: "Peach Soda", category: "playful", color: "#FFEDD5", color2: "#FEF3C7", angle: 140, textColor: "#431407", mutedColor: "#9A3412" },
  { id: "g-sky-mint", name: "Sky Mint", category: "playful", color: "#E0F2FE", color2: "#D1FAE5", angle: 145, textColor: "#0C4A6E", mutedColor: "#0369A1" },
];

export const CURATED_BUTTON_COLORS = [
  // Contrastic darks
  { name: "Ink Black", color: "#18181B", textColor: "#FFFFFF" },
  { name: "Forest", color: "#1F2922", textColor: "#EAEFE9" },
  { name: "Navy", color: "#192433", textColor: "#EAF0F6" },
  { name: "Espresso", color: "#26221D", textColor: "#F7F4EE" },
  { name: "Plum", color: "#3B2854", textColor: "#F2EFF8" },
  { name: "Terracotta", color: "#9E4733", textColor: "#FFF7ED" },
  { name: "Cobalt", color: "#1D4ED8", textColor: "#FFFFFF" },
  { name: "Berry", color: "#BE185D", textColor: "#FFFFFF" },
  // Light & Pastels
  { name: "Pure White", color: "#FFFFFF", textColor: "#18181B" },
  { name: "Soft Sage", color: "#D6E3D8", textColor: "#1F2922" },
  { name: "Warm Oat", color: "#EAE2D3", textColor: "#26221D" },
  { name: "Lavender", color: "#E5DDF5", textColor: "#271F36" },
  { name: "Powder Sky", color: "#D7E6F5", textColor: "#192433" },
  { name: "Blush Pink", color: "#FBCFE8", textColor: "#500724" },
  { name: "Buttercup", color: "#FDE68A", textColor: "#451A03" },
  { name: "Mint", color: "#A7F3D0", textColor: "#064E3B" },
];

export const CURATED_TEXT_COLORS = [
  { name: "Charcoal", color: "#18181B", muted: "#6B7280" },
  { name: "Forest Ink", color: "#1F2922", muted: "#5A6B5F" },
  { name: "Navy Ink", color: "#192433", muted: "#57687E" },
  { name: "Espresso", color: "#26221D", muted: "#756E65" },
  { name: "Plum Ink", color: "#271F36", muted: "#6B5F80" },
  { name: "Berry Ink", color: "#500724", muted: "#9D174D" },
  { name: "Pure White", color: "#FFFFFF", muted: "#CBD5E1" },
  { name: "Soft Ivory", color: "#FAF8F5", muted: "#D6D3D1" },
  { name: "Mint Mist", color: "#D1FAE5", muted: "#6EE7B7" },
  { name: "Sky Mist", color: "#E0F2FE", muted: "#7DD3FC" },
  { name: "Blush Mist", color: "#FCE7F3", muted: "#F9A8D4" },
  { name: "Warm Gold", color: "#FEF3C7", muted: "#FCD34D" },
];
