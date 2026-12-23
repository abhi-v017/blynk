"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { useEditorStore } from "@/lib/editor-store";
import { getUserProfile, getLinks, getTheme, updateUserProfile, saveTheme } from "@/lib/firestore";
import { useDebouncedEffect } from "@/hooks/useDebouncedEffect";
import PhoneFrame from "@/components/PhoneFrame";
import ProfileRenderer from "@/components/ProfileRenderer";
import ShareModal from "@/components/ShareModal";
import StudioContentPanel from "@/components/StudioContentPanel";
import StudioDesignPanel from "@/components/StudioDesignPanel";
import { ThemeToggle } from "@/components/ui";
import {
  ExternalLink,
  LogOut,
  Share2,
  Copy,
  Check,
  Smartphone,
  Maximize2,
  Link2,
  Palette,
  SmartphoneNfc,
} from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, loading, signOut } = useAuth();
  const router = useRouter();
  const { profile, links, theme, hydrate } = useEditorStore();
  const [ready, setReady] = useState(false);
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved">("idle");
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState<"content" | "design" | "preview">("content");
  const [mobilePreviewMode, setMobilePreviewMode] = useState<"frame" | "fullscreen">("frame");
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (!loading && !user) router.replace("/login");
  }, [loading, user, router]);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const [p, l, t] = await Promise.all([
        getUserProfile(user.uid),
        getLinks(user.uid),
        getTheme(user.uid),
      ]);
      if (!p || !t) {
        router.replace("/register");
        return;
      }
      hydrate(p, l, t);
      setReady(true);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  useDebouncedEffect(() => {
    if (!user || !profile || !theme || !ready) return;
    setSaveState("saving");
    Promise.all([
      updateUserProfile(user.uid, {
        displayName: profile.displayName,
        bio: profile.bio,
        profilePic: profile.profilePic,
      }),
      saveTheme(user.uid, theme),
    ]).then(() => setSaveState("saved"));
  }, [profile, theme]);

  const copyProfileUrl = () => {
    if (!profile) return;
    const origin = typeof window !== "undefined" ? window.location.origin : "https://blynk.page";
    navigator.clipboard.writeText(`${origin}/${profile.username}`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  if (loading || !user || !ready || !profile || !theme) {
    return (
      <div
        className="h-[100dvh] flex items-center justify-center bg-canvas text-muted text-xs tracking-wider uppercase"
        style={{ fontFamily: "var(--font-label)" }}
      >
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
          Loading studio…
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] lg:h-[100dvh] bg-canvas text-text flex flex-col lg:overflow-hidden transition-colors">
      {/* Ultra-minimal Top Utility Strip (No heavy navbar, no sidebar) */}
      <div className="px-4 sm:px-6 pt-3 pb-1 flex items-center justify-between shrink-0 z-20">
        <div className="flex items-center gap-2.5">
          <Link href="/" className="flex items-center gap-2 select-none hover:opacity-80 transition-opacity">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/blynk.svg" alt="Blynk Logo" className="h-5 w-auto" />
            <span className="font-semibold text-sm tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
              Blynk
            </span>
          </Link>

          <span className="text-border hidden sm:inline">/</span>

          <div className="hidden sm:flex items-center gap-1.5 text-xs text-muted">
            <span className="font-mono text-text font-medium">@{profile.username}</span>
            <span
              className={`w-1.5 h-1.5 rounded-full ml-1 ${
                saveState === "saving" ? "bg-amber-500 animate-pulse" : "bg-emerald-500"
              }`}
              title={saveState === "saving" ? "Saving..." : "All changes saved"}
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Simple Dark / Light Swoop Switch */}
          <ThemeToggle />

          <button
            type="button"
            onClick={copyProfileUrl}
            className="flex items-center gap-1.5 text-xs font-medium bg-surface border border-border/80 px-3 py-1.5 rounded-full text-text hover:bg-surface-raised transition-colors shadow-2xs"
            title="Copy your Blynk link"
          >
            {copiedLink ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
            <span className="hidden sm:inline">{copiedLink ? "Copied" : "Copy link"}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsShareOpen(true)}
            className="flex items-center gap-1.5 text-xs font-medium bg-surface border border-border/80 px-3 py-1.5 rounded-full text-text hover:bg-surface-raised transition-colors shadow-2xs"
            title="Share & QR Code"
          >
            <Share2 size={13} />
            <span className="hidden sm:inline">Share</span>
          </button>

          <Link
            href={`/${profile.username}`}
            target="_blank"
            className="p-1.5 rounded-full text-muted hover:text-text hover:bg-surface transition-colors"
            title="Open live page"
            aria-label="Open live page"
          >
            <ExternalLink size={15} />
          </Link>

          <button
            type="button"
            onClick={() => signOut()}
            className="p-1.5 rounded-full text-muted hover:text-rose-500 hover:bg-surface transition-colors"
            title="Sign out"
            aria-label="Sign out"
          >
            <LogOut size={15} />
          </button>
        </div>
      </div>

      {/* Main 3-Column Unified Workspace (Matches Reference Sketch) */}
      <div className="flex-1 min-h-0 w-full max-w-[1440px] mx-auto px-3 sm:px-6 py-3 pb-24 lg:pb-5 grid grid-cols-1 lg:grid-cols-12 gap-4 xl:gap-6 items-start lg:overflow-hidden">
        {/* LEFT COLUMN: Avatar, Name, Bio, 5 Social Circles, + Add & Links */}
        <div
          className={`lg:col-span-5 xl:col-span-4 lg:h-full lg:overflow-y-auto pr-0.5 ${
            mobileTab === "content" ? "block" : "hidden lg:block"
          }`}
        >
          <StudioContentPanel />
        </div>

        {/* MIDDLE COLUMN: 2x2 Design Grid (Themes, Fonts, Buttons, Animations) */}
        <div
          className={`lg:col-span-4 xl:col-span-4 lg:h-full lg:overflow-y-auto pr-0.5 flex flex-col justify-start lg:pt-4 ${
            mobileTab === "design" ? "block" : "hidden lg:block"
          }`}
        >
          <StudioDesignPanel />
        </div>

        {/* RIGHT COLUMN: Live Phone Preview */}
        <div
          className={`lg:col-span-3 xl:col-span-4 lg:h-full flex flex-col items-center justify-center ${
            mobileTab === "preview" ? "flex" : "hidden lg:flex"
          }`}
        >
          {/* Mobile Frame / Full Switcher */}
          <div className="w-full max-w-sm flex lg:hidden items-center justify-between mb-3 px-2">
            <div className="text-[10px] text-muted tracking-wider uppercase font-semibold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Live Preview
            </div>
            <div className="flex items-center bg-surface border border-border rounded-full p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setMobilePreviewMode("frame")}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-full transition-colors ${
                  mobilePreviewMode === "frame" ? "bg-accent text-accent-contrast" : "text-muted"
                }`}
              >
                <Smartphone size={12} />
                <span>Frame</span>
              </button>
              <button
                type="button"
                onClick={() => setMobilePreviewMode("fullscreen")}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-full transition-colors ${
                  mobilePreviewMode === "fullscreen" ? "bg-accent text-accent-contrast" : "text-muted"
                }`}
              >
                <Maximize2 size={12} />
                <span>Full</span>
              </button>
            </div>
          </div>

          {mobileTab === "preview" && mobilePreviewMode === "fullscreen" ? (
            <div className="w-full max-w-md min-h-[500px] rounded-3xl overflow-hidden border border-border shadow-md bg-canvas">
              <ProfileRenderer profile={profile} links={links} theme={theme} scale="preview" />
            </div>
          ) : (
            <PhoneFrame>
              <ProfileRenderer profile={profile} links={links} theme={theme} scale="preview" />
            </PhoneFrame>
          )}
        </div>
      </div>

      {/* Keep children hidden/mounted for Next.js App Router compatibility */}
      <div className="hidden" aria-hidden="true">
        {children}
      </div>

      {/* Mobile Bottom Navigation (< lg screens) */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface/95 backdrop-blur-md border-t border-border flex items-center justify-around px-2 py-1.5 select-none"
        style={{ paddingBottom: "max(0.375rem, env(safe-area-inset-bottom))" }}
      >
        <button
          type="button"
          onClick={() => setMobileTab("content")}
          className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-xl transition-colors ${
            mobileTab === "content" ? "text-accent font-semibold" : "text-muted"
          }`}
        >
          <Link2 size={18} />
          <span className="text-[10px] mt-0.5">Links &amp; Bio</span>
        </button>

        <button
          type="button"
          onClick={() => setMobileTab("design")}
          className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-xl transition-colors ${
            mobileTab === "design" ? "text-accent font-semibold" : "text-muted"
          }`}
        >
          <Palette size={18} />
          <span className="text-[10px] mt-0.5">Design</span>
        </button>

        <button
          type="button"
          onClick={() => setMobileTab("preview")}
          className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-xl transition-colors relative ${
            mobileTab === "preview" ? "text-accent font-semibold" : "text-muted"
          }`}
        >
          <SmartphoneNfc size={18} />
          <span className="text-[10px] mt-0.5">Preview</span>
          <span className="absolute top-1 right-[28%] w-1.5 h-1.5 rounded-full bg-emerald-500" />
        </button>
      </nav>

      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        username={profile.username}
      />
    </div>
  );
}
