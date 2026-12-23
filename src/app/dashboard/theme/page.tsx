"use client";

import { useState } from "react";
import { useEditorStore } from "@/lib/editor-store";
import { Field, ColorInput, SegmentedControl, Panel } from "@/components/ui";
import ImageUpload from "@/components/ImageUpload";
import { THEME_PRESETS } from "@/lib/presets";
import { FONT_OPTIONS } from "@/lib/fonts";
import { ThemeConfig, ButtonShape, LayoutType } from "@/lib/types";
import {
  Palette,
  Droplets,
  Image as ImageIcon,
  Square,
  Circle,
  PaintBucket,
  Layout,
  AppWindow,
  AlignJustify,
  Grid,
  Minus,
  Wind,
  ArrowUp,
  Sparkles,
  Hexagon,
  EyeOff,
  Wand2,
  Smile,
  Check,
  Shapes,
  Type,
} from "lucide-react";

type DesignTab = "themes" | "wallpaper" | "shapes" | "layout";

const DESIGN_TABS: { id: DesignTab; label: string; icon: React.ReactNode }[] = [
  { id: "themes", label: "Themes", icon: <Sparkles size={14} /> },
  { id: "wallpaper", label: "Wallpaper", icon: <Palette size={14} /> },
  { id: "shapes", label: "Buttons", icon: <Shapes size={14} /> },
  { id: "layout", label: "Layout & Text", icon: <Type size={14} /> },
];

function FontSelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-surface border border-border rounded-xl px-3 py-2.5 sm:py-2 text-base sm:text-sm text-text outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all cursor-pointer"
    >
      {FONT_OPTIONS.map((f) => (
        <option key={f.value} value={f.value}>
          {f.vibe}
        </option>
      ))}
    </select>
  );
}

export default function ThemePage() {
  const { theme, setTheme, setThemeDeep } = useEditorStore();
  const [activeTab, setActiveTab] = useState<DesignTab>("themes");

  if (!theme) return null;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h1
          className="text-lg sm:text-xl font-semibold tracking-tight text-text mb-1"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Design your page
        </h1>
        <p className="text-xs text-muted">
          Pick a ready-made theme or customize your wallpaper, button shapes, and layout.
        </p>
      </div>

      {/* Linktree-style Pill Tab Navigation */}
      <div className="flex items-center gap-1.5 bg-surface-raised border border-border/80 p-1 rounded-2xl overflow-x-auto no-scrollbar">
        {DESIGN_TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                active
                  ? "bg-surface text-text shadow-xs border border-border/60"
                  : "text-muted hover:text-text"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: THEMES (Visual Mini-Card Gallery) */}
      {activeTab === "themes" && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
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
                  : "7px";

              const isOutline = preset.theme.button.fill === "outline";

              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() =>
                    setTheme({ ...preset.theme, userId: theme.userId, presetId: preset.id } as ThemeConfig)
                  }
                  className={`group text-left rounded-2xl border p-2.5 transition-all flex flex-col gap-2.5 active:scale-[0.98] ${
                    isSelected
                      ? "border-accent ring-2 ring-accent/20 bg-surface-raised/50"
                      : "border-border hover:border-muted/60 bg-surface"
                  }`}
                >
                  {/* Visual Mini Phone Preview */}
                  <div
                    className="w-full h-32 rounded-xl border border-black/5 dark:border-white/10 p-3 flex flex-col items-center justify-center gap-2 relative overflow-hidden"
                    style={{ background: bgStyle }}
                  >
                    {isSelected && (
                      <span
                        className="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center shadow-xs"
                        style={{
                          backgroundColor: preset.theme.button.bgColor,
                          color: preset.theme.button.textColor,
                        }}
                      >
                        <Check size={11} strokeWidth={3} />
                      </span>
                    )}

                    {/* Mini Avatar */}
                    <div
                      className="w-7 h-7 rounded-full opacity-85"
                      style={{
                        backgroundColor: preset.theme.font.color,
                        opacity: 0.18,
                      }}
                    />

                    {/* Mini Name Line */}
                    <div
                      className="w-14 h-1.5 rounded-full"
                      style={{ backgroundColor: preset.theme.font.color, opacity: 0.7 }}
                    />

                    {/* Mini Button Bars */}
                    <div className="w-full space-y-1.5 mt-1">
                      {[1, 2].map((i) => (
                        <div
                          key={i}
                          className="w-full h-4"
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
                      ))}
                    </div>
                  </div>

                  {/* Theme Name */}
                  <div className="px-0.5">
                    <div
                      className="text-xs font-semibold text-text truncate"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {preset.name}
                    </div>
                    <div className="text-[11px] text-muted truncate mt-0.5">
                      {preset.theme.button.fill} · {preset.theme.button.shape}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: WALLPAPER / BACKGROUND */}
      {activeTab === "wallpaper" && (
        <Panel title="Wallpaper & Background" description="Choose a clean solid color, gentle gradient, or custom backdrop">
          <Field label="Background Style">
            <SegmentedControl
              value={theme.background.type}
              onChange={(v) => setThemeDeep("background", { type: v })}
              options={[
                { label: "Solid Color", value: "color", icon: <Palette size={14} /> },
                { label: "Gradient", value: "gradient", icon: <Droplets size={14} /> },
                { label: "Image", value: "image", icon: <ImageIcon size={14} /> },
              ]}
            />
          </Field>

          {theme.background.type !== "image" && (
            <Field label={theme.background.type === "gradient" ? "Top / Primary Color" : "Background Color"}>
              <ColorInput
                value={theme.background.color}
                onChange={(v) => setThemeDeep("background", { color: v })}
              />
            </Field>
          )}

          {theme.background.type === "gradient" && (
            <>
              <Field label="Bottom / Secondary Color">
                <ColorInput
                  value={theme.background.color2}
                  onChange={(v) => setThemeDeep("background", { color2: v })}
                />
              </Field>
              <Field label="Gradient Direction" hint={`${theme.background.gradientAngle}°`}>
                <input
                  type="range"
                  min={0}
                  max={360}
                  value={theme.background.gradientAngle}
                  onChange={(e) => setThemeDeep("background", { gradientAngle: Number(e.target.value) })}
                  className="w-full accent-accent cursor-pointer py-1"
                />
              </Field>
            </>
          )}

          {theme.background.type === "image" && (
            <>
              <Field label="Backdrop Image">
                <ImageUpload
                  value={theme.background.imageUrl}
                  onChange={(v) => setThemeDeep("background", { imageUrl: v })}
                  aspectRatio={9 / 16}
                  folder="themes"
                />
              </Field>
              <Field label="Dark Dimmer Overlay" hint={`${Math.round(theme.background.overlay * 100)}%`}>
                <input
                  type="range"
                  min={0}
                  max={90}
                  value={theme.background.overlay * 100}
                  onChange={(e) => setThemeDeep("background", { overlay: Number(e.target.value) / 100 })}
                  className="w-full accent-accent cursor-pointer py-1"
                />
              </Field>
            </>
          )}
        </Panel>
      )}

      {/* TAB 3: BUTTONS & SHAPES */}
      {activeTab === "shapes" && (
        <div className="space-y-4">
          <Panel title="Button Shape" description="Pick how rounded your link buttons appear">
            <div className="grid grid-cols-3 gap-2.5 mb-4">
              {(
                [
                  { id: "sharp", label: "Sharp", radius: "0px" },
                  { id: "soft", label: "Rounded", radius: "10px" },
                  { id: "pill", label: "Pill", radius: "999px" },
                ] as { id: ButtonShape; label: string; radius: string }[]
              ).map((shape) => {
                const active = theme.button.shape === shape.id;
                return (
                  <button
                    key={shape.id}
                    type="button"
                    onClick={() => setThemeDeep("button", { shape: shape.id })}
                    className={`p-3 rounded-2xl border flex flex-col items-center gap-2 transition-all ${
                      active
                        ? "border-accent bg-surface-raised ring-1 ring-accent/20"
                        : "border-border hover:border-muted/60 bg-surface"
                    }`}
                  >
                    <div
                      className="w-full h-7 bg-accent/90"
                      style={{ borderRadius: shape.radius }}
                    />
                    <span className="text-xs font-medium text-text">{shape.label}</span>
                  </button>
                );
              })}
            </div>

            <Field label="Button Style">
              <SegmentedControl
                value={theme.button.fill}
                onChange={(v) => setThemeDeep("button", { fill: v })}
                options={[
                  { label: "Solid", value: "solid", icon: <PaintBucket size={14} /> },
                  { label: "Outline", value: "outline", icon: <Layout size={14} /> },
                  { label: "Frosted", value: "glass", icon: <AppWindow size={14} /> },
                ]}
              />
            </Field>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-2">
              <Field label="Button / Border Color">
                <ColorInput
                  value={theme.button.bgColor}
                  onChange={(v) => setThemeDeep("button", { bgColor: v, borderColor: v })}
                />
              </Field>
              <Field label="Button Text Color">
                <ColorInput
                  value={theme.button.textColor}
                  onChange={(v) => setThemeDeep("button", { textColor: v })}
                />
              </Field>
            </div>
          </Panel>

          <Panel title="Spacing & Icons" description="Adjust link spacing and badge icons">
            <Field label="Vertical Spacing">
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
                  { label: "None", value: "none", icon: <EyeOff size={14} /> },
                  { label: "Auto Favicon", value: "auto", icon: <Wand2 size={14} /> },
                  { label: "Custom Emoji", value: "custom", icon: <Smile size={14} /> },
                ]}
              />
            </Field>
          </Panel>
        </div>
      )}

      {/* TAB 4: LAYOUT & TYPOGRAPHY */}
      {activeTab === "layout" && (
        <div className="space-y-4">
          <Panel title="Layout & Avatar" description="Arrange how your links and profile photo are displayed">
            <Field label="Link Layout">
              <div className="grid grid-cols-2 gap-2.5">
                {(
                  [
                    { id: "stack", label: "Vertical Stack", desc: "Classic full-width list", icon: <AlignJustify size={16} /> },
                    { id: "grid", label: "2-Column Grid", desc: "Compact side-by-side cards", icon: <Grid size={16} /> },
                  ] as { id: LayoutType; label: string; desc: string; icon: React.ReactNode }[]
                ).map((item) => {
                  const active = theme.layout === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTheme({ layout: item.id })}
                      className={`p-3 rounded-2xl border text-left transition-all flex items-start gap-2.5 ${
                        active
                          ? "border-accent bg-surface-raised ring-1 ring-accent/20"
                          : "border-border hover:border-muted/60 bg-surface"
                      }`}
                    >
                      <div className="p-2 rounded-xl bg-surface border border-border/60 text-text shrink-0">
                        {item.icon}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-text">{item.label}</div>
                        <div className="text-[11px] text-muted leading-tight mt-0.5">{item.desc}</div>
                      </div>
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
                  { label: "Circle", value: "circle", icon: <Circle size={14} /> },
                  { label: "Square", value: "square", icon: <Square size={14} /> },
                  { label: "Squircle", value: "squircle", icon: <Hexagon size={14} /> },
                ]}
              />
            </Field>

            <Field label="Entry Animation">
              <SegmentedControl
                value={theme.animation}
                onChange={(v) => setTheme({ animation: v })}
                options={[
                  { label: "None", value: "none", icon: <Minus size={14} /> },
                  { label: "Fade", value: "fade", icon: <Wind size={14} /> },
                  { label: "Rise", value: "rise", icon: <ArrowUp size={14} /> },
                  { label: "Pop", value: "pop", icon: <Sparkles size={14} /> },
                ]}
              />
            </Field>
          </Panel>

          <Panel title="Typography" description="Choose clean Google fonts and text contrast colors">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <Field label="Heading Font (Name)">
                <FontSelect
                  value={theme.font.family}
                  onChange={(v) => setThemeDeep("font", { family: v })}
                />
              </Field>
              <Field label="Body Font (Bio & Links)">
                <FontSelect
                  value={theme.font.bodyFamily}
                  onChange={(v) => setThemeDeep("font", { bodyFamily: v })}
                />
              </Field>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <Field label="Heading Color">
                <ColorInput
                  value={theme.font.color}
                  onChange={(v) => setThemeDeep("font", { color: v })}
                />
              </Field>
              <Field label="Bio / Muted Color">
                <ColorInput
                  value={theme.font.mutedColor}
                  onChange={(v) => setThemeDeep("font", { mutedColor: v })}
                />
              </Field>
            </div>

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
          </Panel>
        </div>
      )}
    </div>
  );
}
