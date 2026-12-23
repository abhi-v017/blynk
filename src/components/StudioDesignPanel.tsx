"use client";

import { useState } from "react";
import { useEditorStore } from "@/lib/editor-store";
import { Field, SegmentedControl } from "@/components/ui";
import ImageUpload from "@/components/ImageUpload";
import GoogleFontLoader from "@/components/GoogleFontLoader";
import {
  THEME_PRESETS,
  COLOR_CATEGORY_LABELS,
  CURATED_SOLIDS,
  CURATED_GRADIENTS,
  CURATED_BUTTON_COLORS,
  CURATED_TEXT_COLORS,
  ColorCategory,
} from "@/lib/presets";
import { FONT_OPTIONS } from "@/lib/fonts";
import { ThemeConfig, ButtonShape, LayoutType } from "@/lib/types";
import {
  ArrowLeft,
  Palette,
  Type,
  Shapes,
  Sparkles,
  Check,
  Droplets,
  Image as ImageIcon,
  PaintBucket,
  Layout,
  AppWindow,
  AlignJustify,
  Grid,
  Minus,
  Wind,
  ArrowUp,
  Circle,
  Square,
  Hexagon,
  EyeOff,
  Wand2,
  Smile,
} from "lucide-react";

type DesignSection = "grid" | "themes" | "fonts" | "buttons" | "animations";

export default function StudioDesignPanel() {
  const { theme, setTheme, setThemeDeep } = useEditorStore();
  const [section, setSection] = useState<DesignSection>("grid");
  const [colorCat, setColorCat] = useState<ColorCategory | "all">("all");
  const [fontTarget, setFontTarget] = useState<"family" | "bodyFamily">("family");

  if (!theme) return null;

  const activePreset = THEME_PRESETS.find((p) => p.id === theme.presetId);

  const filteredSolids =
    colorCat === "all" ? CURATED_SOLIDS : CURATED_SOLIDS.filter((c) => c.category === colorCat);

  const filteredGradients =
    colorCat === "all" ? CURATED_GRADIENTS : CURATED_GRADIENTS.filter((g) => g.category === colorCat);

  return (
    <div className="bg-surface border border-border/80 rounded-3xl p-4 sm:p-5 shadow-xs">
      {/* Preload all curated Google Fonts when fonts sub-view is open */}
      {section === "fonts" && (
        <GoogleFontLoader display={theme.font.family} body={theme.font.bodyFamily} loadAll />
      )}

      {section === "grid" ? (
        <div className="animate-swoop space-y-3">
          <div className="flex items-center justify-between px-0.5">
            <h2
              className="text-sm font-semibold tracking-tight text-text"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Customize style
            </h2>
            <span className="text-[11px] text-muted">
              {activePreset ? activePreset.name : "Custom"}
            </span>
          </div>

          {/* 2x2 Grid */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setSection("themes")}
              className="group aspect-square rounded-2xl border border-border/90 bg-surface-raised/60 hover:bg-surface-raised hover:border-muted/60 p-4 flex flex-col items-center justify-center gap-2.5 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <div
                className="w-11 h-11 rounded-2xl border border-black/10 dark:border-white/10 flex items-center justify-center shadow-2xs transition-transform group-hover:scale-105"
                style={{
                  background:
                    theme.background.type === "gradient"
                      ? `linear-gradient(${theme.background.gradientAngle}deg, ${theme.background.color}, ${theme.background.color2})`
                      : theme.background.color,
                }}
              >
                <Palette size={18} style={{ color: theme.font.color }} />
              </div>
              <div className="text-center">
                <div className="text-sm font-semibold text-text" style={{ fontFamily: "var(--font-display)" }}>
                  themes
                </div>
                <div className="text-[10px] text-muted mt-0.5">Pastels &amp; gradients</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setSection("fonts")}
              className="group aspect-square rounded-2xl border border-border/90 bg-surface-raised/60 hover:bg-surface-raised hover:border-muted/60 p-4 flex flex-col items-center justify-center gap-2.5 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <div className="w-11 h-11 rounded-2xl bg-surface border border-border flex items-center justify-center shadow-2xs transition-transform group-hover:scale-105">
                <Type size={18} className="text-text" />
              </div>
              <div className="text-center">
                <div className="text-sm font-semibold text-text" style={{ fontFamily: "var(--font-display)" }}>
                  fonts
                </div>
                <div className="text-[10px] text-muted mt-0.5">
                  {FONT_OPTIONS.find((f) => f.value === theme.font.family)?.vibe ?? "Typography"}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setSection("buttons")}
              className="group aspect-square rounded-2xl border border-border/90 bg-surface-raised/60 hover:bg-surface-raised hover:border-muted/60 p-4 flex flex-col items-center justify-center gap-2.5 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <div className="w-11 h-11 rounded-2xl bg-surface border border-border flex items-center justify-center shadow-2xs transition-transform group-hover:scale-105">
                <Shapes size={18} className="text-text" />
              </div>
              <div className="text-center">
                <div className="text-sm font-semibold text-text" style={{ fontFamily: "var(--font-display)" }}>
                  buttons
                </div>
                <div className="text-[10px] text-muted mt-0.5 capitalize">
                  {theme.button.shape} · {theme.button.fill}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setSection("animations")}
              className="group aspect-square rounded-2xl border border-border/90 bg-surface-raised/60 hover:bg-surface-raised hover:border-muted/60 p-4 flex flex-col items-center justify-center gap-2.5 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <div className="w-11 h-11 rounded-2xl bg-surface border border-border flex items-center justify-center shadow-2xs transition-transform group-hover:scale-105">
                <Sparkles size={18} className="text-text" />
              </div>
              <div className="text-center">
                <div className="text-sm font-semibold text-text" style={{ fontFamily: "var(--font-display)" }}>
                  animations
                </div>
                <div className="text-[10px] text-muted mt-0.5 capitalize">
                  {theme.animation} · {theme.layout}
                </div>
              </div>
            </button>
          </div>
        </div>
      ) : (
        <div className="animate-swoop space-y-4">
          {/* Sub-view Header */}
          <div className="flex items-center gap-2 pb-3 border-b border-border/70">
            <button
              type="button"
              onClick={() => setSection("grid")}
              className="p-1.5 -ml-1 rounded-full hover:bg-surface-raised text-muted hover:text-text transition-colors"
              aria-label="Back to design grid"
            >
              <ArrowLeft size={16} />
            </button>
            <h2
              className="text-sm font-semibold capitalize text-text"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {section}
            </h2>
          </div>

          {/* SUB-VIEW 1: THEMES & CURATED WALLPAPERS */}
          {section === "themes" && (
            <div className="space-y-4">
              {/* Quick Starter Presets */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {THEME_PRESETS.map((preset) => {
                  const isSelected = theme.presetId === preset.id;
                  const bgStyle =
                    preset.theme.background.type === "gradient"
                      ? `linear-gradient(${preset.theme.background.gradientAngle}deg, ${preset.theme.background.color}, ${preset.theme.background.color2})`
                      : preset.theme.background.color;
                  const btnRadius =
                    preset.theme.button.shape === "pill"
                      ? "999px"
                      : preset.theme.button.shape === "sharp"
                      ? "2px"
                      : "6px";
                  const isOutline = preset.theme.button.fill === "outline";

                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() =>
                        setTheme({ ...preset.theme, userId: theme.userId, presetId: preset.id } as ThemeConfig)
                      }
                      className={`text-left rounded-2xl border p-1.5 transition-all active:scale-[0.98] ${
                        isSelected
                          ? "border-accent ring-1 ring-accent/30 bg-surface-raised/50"
                          : "border-border hover:border-muted/60"
                      }`}
                    >
                      <div
                        className="w-full h-16 rounded-xl border border-black/5 dark:border-white/10 p-2 flex flex-col items-center justify-center gap-1 relative"
                        style={{ background: bgStyle }}
                      >
                        {isSelected && (
                          <span
                            className="absolute top-1 right-1 w-4 h-4 rounded-full flex items-center justify-center"
                            style={{
                              backgroundColor: preset.theme.button.bgColor,
                              color: preset.theme.button.textColor,
                            }}
                          >
                            <Check size={9} strokeWidth={3} />
                          </span>
                        )}
                        <div
                          className="w-3.5 h-3.5 rounded-full"
                          style={{ backgroundColor: preset.theme.font.color, opacity: 0.25 }}
                        />
                        <div
                          className="w-full h-2.5"
                          style={{
                            borderRadius: btnRadius,
                            backgroundColor: isOutline
                              ? "transparent"
                              : preset.theme.button.fill === "glass"
                              ? `${preset.theme.button.bgColor}22`
                              : preset.theme.button.bgColor,
                            border: isOutline
                              ? `1.5px solid ${preset.theme.button.borderColor}`
                              : "none",
                          }}
                        />
                      </div>
                      <div className="text-[11px] font-semibold text-text mt-1 px-0.5 truncate">
                        {preset.name}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Curated Color & Gradient Picker */}
              <div className="pt-3 border-t border-border/70 space-y-3">
                <Field label="Wallpaper Style">
                  <SegmentedControl
                    value={theme.background.type}
                    onChange={(v) => setThemeDeep("background", { type: v })}
                    options={[
                      { label: "Solid", value: "color", icon: <Palette size={13} /> },
                      { label: "Gradient", value: "gradient", icon: <Droplets size={13} /> },
                      { label: "Image", value: "image", icon: <ImageIcon size={13} /> },
                    ]}
                  />
                </Field>

                {theme.background.type !== "image" && (
                  <>
                    {/* Category Filter Pills */}
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <button
                        type="button"
                        onClick={() => setColorCat("all")}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors ${
                          colorCat === "all"
                            ? "bg-accent text-accent-contrast"
                            : "bg-surface-raised text-muted hover:text-text"
                        }`}
                      >
                        All (24)
                      </button>
                      {COLOR_CATEGORY_LABELS.map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setColorCat(cat.id)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors ${
                            colorCat === cat.id
                              ? "bg-accent text-accent-contrast"
                              : "bg-surface-raised text-muted hover:text-text"
                          }`}
                        >
                          {cat.label}
                        </button>
                      ))}
                    </div>

                    {/* Curated Solid Swatches */}
                    {theme.background.type === "color" && (
                      <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-52 overflow-y-auto pr-1 py-0.5">
                        {filteredSolids.map((swatch) => {
                          const active =
                            theme.background.color.toLowerCase() === swatch.color.toLowerCase();
                          return (
                            <button
                              key={swatch.id}
                              type="button"
                              onClick={() => {
                                setTheme({
                                  presetId: "custom",
                                  background: { ...theme.background, type: "color", color: swatch.color },
                                  font: {
                                    ...theme.font,
                                    color: swatch.textColor,
                                    mutedColor: swatch.mutedColor,
                                  },
                                });
                              }}
                              className="group flex flex-col items-center gap-1"
                              title={swatch.name}
                            >
                              <span
                                className={`w-full aspect-square rounded-xl border transition-all flex items-center justify-center ${
                                  active
                                    ? "border-accent ring-2 ring-accent/30 scale-95"
                                    : "border-black/10 dark:border-white/15 group-hover:scale-105"
                                }`}
                                style={{ backgroundColor: swatch.color }}
                              >
                                {active && <Check size={14} style={{ color: swatch.textColor }} />}
                              </span>
                              <span className="text-[10px] text-muted truncate w-full text-center">
                                {swatch.name}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Curated Gradient Swatches */}
                    {theme.background.type === "gradient" && (
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-56 overflow-y-auto pr-1 py-0.5">
                        {filteredGradients.map((grad) => {
                          const active =
                            theme.background.color.toLowerCase() === grad.color.toLowerCase() &&
                            theme.background.color2.toLowerCase() === grad.color2.toLowerCase();
                          return (
                            <button
                              key={grad.id}
                              type="button"
                              onClick={() => {
                                setTheme({
                                  presetId: "custom",
                                  background: {
                                    ...theme.background,
                                    type: "gradient",
                                    color: grad.color,
                                    color2: grad.color2,
                                    gradientAngle: grad.angle,
                                  },
                                  font: {
                                    ...theme.font,
                                    color: grad.textColor,
                                    mutedColor: grad.mutedColor,
                                  },
                                });
                              }}
                              className="group flex flex-col items-center gap-1"
                              title={grad.name}
                            >
                              <span
                                className={`w-full h-11 rounded-xl border transition-all flex items-center justify-center ${
                                  active
                                    ? "border-accent ring-2 ring-accent/30 scale-95"
                                    : "border-black/10 dark:border-white/15 group-hover:scale-105"
                                }`}
                                style={{
                                  background: `linear-gradient(${grad.angle}deg, ${grad.color}, ${grad.color2})`,
                                }}
                              >
                                {active && <Check size={14} style={{ color: grad.textColor }} />}
                              </span>
                              <span className="text-[10px] text-muted truncate w-full text-center">
                                {grad.name}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </>
                )}

                {theme.background.type === "image" && (
                  <div className="space-y-3">
                    <Field label="Backdrop Image">
                      <ImageUpload
                        value={theme.background.imageUrl}
                        onChange={(v) => setThemeDeep("background", { imageUrl: v })}
                        aspectRatio={9 / 16}
                        folder="themes"
                      />
                    </Field>
                    <Field label="Overlay Dimmer" hint={`${Math.round(theme.background.overlay * 100)}%`}>
                      <input
                        type="range"
                        min={0}
                        max={90}
                        value={theme.background.overlay * 100}
                        onChange={(e) => setThemeDeep("background", { overlay: Number(e.target.value) / 100 })}
                        className="w-full accent-accent cursor-pointer"
                      />
                    </Field>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* SUB-VIEW 2: VISUAL FONT PICKER (No technical font names, preview by text!) */}
          {section === "fonts" && (
            <div className="space-y-4">
              {/* Toggle between Heading Font & Body Font */}
              <SegmentedControl
                value={fontTarget}
                onChange={(v) => setFontTarget(v)}
                options={[
                  { label: "Heading Style", value: "family" },
                  { label: "Bio & Links Style", value: "bodyFamily" },
                ]}
              />

              {/* Visual Font Cards */}
              <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto pr-1 py-0.5">
                {FONT_OPTIONS.map((opt) => {
                  const active = theme.font[fontTarget] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setThemeDeep("font", { [fontTarget]: opt.value })}
                      className={`text-left p-3 rounded-2xl border transition-all flex flex-col justify-between gap-1 active:scale-[0.98] ${
                        active
                          ? "border-accent bg-surface-raised ring-1 ring-accent/25"
                          : "border-border hover:border-muted/60 bg-surface"
                      }`}
                    >
                      <span
                        className="text-base leading-tight text-text truncate"
                        style={{ fontFamily: `"${opt.value}", sans-serif` }}
                      >
                        {opt.sample}
                      </span>
                      <span className="text-[10px] text-muted">{opt.vibe}</span>
                    </button>
                  );
                })}
              </div>

              {/* Curated Text Ink Colors */}
              <Field label="Text Color">
                <div className="grid grid-cols-6 gap-2">
                  {CURATED_TEXT_COLORS.map((ink) => {
                    const active = theme.font.color.toLowerCase() === ink.color.toLowerCase();
                    return (
                      <button
                        key={ink.name}
                        type="button"
                        onClick={() =>
                          setThemeDeep("font", { color: ink.color, mutedColor: ink.muted })
                        }
                        className={`h-8 rounded-xl border transition-all flex items-center justify-center ${
                          active
                            ? "border-accent ring-2 ring-accent/30 scale-95"
                            : "border-black/15 dark:border-white/15 hover:scale-105"
                        }`}
                        style={{ backgroundColor: ink.color }}
                        title={ink.name}
                      >
                        {active && (
                          <Check
                            size={13}
                            style={{ color: ink.color === "#FFFFFF" || ink.color === "#FAF8F5" ? "#18181B" : "#FFFFFF" }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </Field>

              <Field label="Text Size">
                <SegmentedControl
                  value={theme.font.size}
                  onChange={(v) => setThemeDeep("font", { size: v })}
                  options={[
                    { label: "Compact", value: "sm" },
                    { label: "Regular", value: "md" },
                    { label: "Large", value: "lg" },
                  ]}
                />
              </Field>
            </div>
          )}

          {/* SUB-VIEW 3: BUTTONS & SHAPES (Curated Colors) */}
          {section === "buttons" && (
            <div className="space-y-3.5">
              <Field label="Corner Shape">
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: "sharp", label: "Sharp", radius: "0px" },
                      { id: "soft", label: "Rounded", radius: "9px" },
                      { id: "pill", label: "Pill", radius: "999px" },
                    ] as { id: ButtonShape; label: string; radius: string }[]
                  ).map((shape) => {
                    const active = theme.button.shape === shape.id;
                    return (
                      <button
                        key={shape.id}
                        type="button"
                        onClick={() => setThemeDeep("button", { shape: shape.id })}
                        className={`p-2.5 rounded-xl border flex flex-col items-center gap-1.5 transition-all ${
                          active
                            ? "border-accent bg-surface-raised ring-1 ring-accent/20"
                            : "border-border hover:border-muted/60"
                        }`}
                      >
                        <div className="w-full h-5 bg-accent/90" style={{ borderRadius: shape.radius }} />
                        <span className="text-[11px] font-medium text-text">{shape.label}</span>
                      </button>
                    );
                  })}
                </div>
              </Field>

              <Field label="Button Style">
                <SegmentedControl
                  value={theme.button.fill}
                  onChange={(v) => setThemeDeep("button", { fill: v })}
                  options={[
                    { label: "Solid", value: "solid", icon: <PaintBucket size={13} /> },
                    { label: "Outline", value: "outline", icon: <Layout size={13} /> },
                    { label: "Frosted", value: "glass", icon: <AppWindow size={13} /> },
                  ]}
                />
              </Field>

              <Field label="Button Color">
                <div className="grid grid-cols-8 gap-1.5">
                  {CURATED_BUTTON_COLORS.map((btn) => {
                    const active = theme.button.bgColor.toLowerCase() === btn.color.toLowerCase();
                    return (
                      <button
                        key={btn.name}
                        type="button"
                        onClick={() =>
                          setThemeDeep("button", {
                            bgColor: btn.color,
                            borderColor: btn.color,
                            textColor: theme.button.fill === "outline" ? btn.color : btn.textColor,
                          })
                        }
                        className={`h-8 rounded-lg border transition-all flex items-center justify-center ${
                          active
                            ? "border-accent ring-2 ring-accent/30 scale-95"
                            : "border-black/15 dark:border-white/15 hover:scale-105"
                        }`}
                        style={{ backgroundColor: btn.color }}
                        title={btn.name}
                      >
                        {active && <Check size={12} style={{ color: btn.textColor }} />}
                      </button>
                    );
                  })}
                </div>
              </Field>

              <Field label="Spacing">
                <SegmentedControl
                  value={theme.button.spacing}
                  onChange={(v) => setThemeDeep("button", { spacing: v })}
                  options={[
                    { label: "Tight", value: "compact" },
                    { label: "Normal", value: "normal" },
                    { label: "Roomy", value: "roomy" },
                  ]}
                />
              </Field>

              <Field label="Link Icons">
                <SegmentedControl
                  value={theme.button.iconStyle || "none"}
                  onChange={(v) => setThemeDeep("button", { iconStyle: v })}
                  options={[
                    { label: "None", value: "none", icon: <EyeOff size={13} /> },
                    { label: "Auto", value: "auto", icon: <Wand2 size={13} /> },
                    { label: "Emoji", value: "custom", icon: <Smile size={13} /> },
                  ]}
                />
              </Field>
            </div>
          )}

          {/* SUB-VIEW 4: ANIMATIONS & LAYOUT */}
          {section === "animations" && (
            <div className="space-y-3">
              <Field label="Entry Animation">
                <SegmentedControl
                  value={theme.animation}
                  onChange={(v) => setTheme({ animation: v })}
                  options={[
                    { label: "None", value: "none", icon: <Minus size={13} /> },
                    { label: "Fade", value: "fade", icon: <Wind size={13} /> },
                    { label: "Rise", value: "rise", icon: <ArrowUp size={13} /> },
                    { label: "Pop", value: "pop", icon: <Sparkles size={13} /> },
                  ]}
                />
              </Field>

              <Field label="Link Layout">
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: "stack", label: "Stack", icon: <AlignJustify size={14} /> },
                      { id: "grid", label: "2-Col Grid", icon: <Grid size={14} /> },
                    ] as { id: LayoutType; label: string; icon: React.ReactNode }[]
                  ).map((item) => {
                    const active = theme.layout === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setTheme({ layout: item.id })}
                        className={`p-2.5 rounded-xl border flex items-center justify-center gap-2 text-xs font-medium transition-all ${
                          active
                            ? "border-accent bg-surface-raised ring-1 ring-accent/20 text-text"
                            : "border-border hover:border-muted/60 text-muted"
                        }`}
                      >
                        {item.icon}
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </Field>

              <Field label="Avatar Shape">
                <SegmentedControl
                  value={theme.avatarShape}
                  onChange={(v) => setTheme({ avatarShape: v })}
                  options={[
                    { label: "Circle", value: "circle", icon: <Circle size={13} /> },
                    { label: "Square", value: "square", icon: <Square size={13} /> },
                    { label: "Squircle", value: "squircle", icon: <Hexagon size={13} /> },
                  ]}
                />
              </Field>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
