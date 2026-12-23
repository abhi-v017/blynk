"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Copy, ExternalLink } from "lucide-react";
import { useEditorStore } from "@/lib/editor-store";
import { Field, TextInput, TextArea, Panel } from "@/components/ui";
import ImageUpload from "@/components/ImageUpload";

export default function ProfilePage() {
  const { profile, setProfile } = useEditorStore();
  const [copied, setCopied] = useState(false);

  if (!profile) return null;

  const copyUrl = () => {
    const origin = typeof window !== "undefined" ? window.location.origin : "https://blynk.page";
    navigator.clipboard.writeText(`${origin}/${profile.username}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-5">
      <div>
        <h1
          className="text-lg sm:text-xl font-semibold tracking-tight text-text mb-1"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Profile & Header
        </h1>
        <p className="text-xs text-muted leading-relaxed">
          Customize your avatar, display name, and bio shown at the top of your page.
        </p>
      </div>

      {/* Avatar Card */}
      <Panel title="Profile Photo" description="Upload a square photo or paste an image URL">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-surface-raised border border-border flex items-center justify-center shrink-0 text-lg font-semibold shadow-2xs">
            {profile.profilePic ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={profile.profilePic} alt={profile.displayName} className="w-full h-full object-cover" />
            ) : (
              <span>{profile.displayName?.[0]?.toUpperCase() ?? "?"}</span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <ImageUpload
              value={profile.profilePic}
              onChange={(v) => setProfile({ profilePic: v })}
              aspectRatio={1}
              folder="users"
            />
          </div>
        </div>
      </Panel>

      {/* Identity Card */}
      <Panel title="Identity" description="Your public name and short introduction">
        <Field label="Display name" hint={`${profile.displayName.length}/40`}>
          <TextInput
            value={profile.displayName}
            onChange={(e) => setProfile({ displayName: e.target.value })}
            placeholder="Your Name"
            maxLength={40}
          />
        </Field>

        <Field label="Bio" hint={`${profile.bio.length}/160`}>
          <TextArea
            value={profile.bio}
            onChange={(e) => setProfile({ bio: e.target.value.slice(0, 160) })}
            placeholder="A short sentence about who you are and what you do."
            rows={3}
          />
        </Field>
      </Panel>

      {/* Public Address Card */}
      <Panel title="Your Blynk Link" description="Share this address on Instagram, LinkedIn, or your resume">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-surface-raised border border-border/80 rounded-xl p-3">
          <span className="font-mono text-xs text-text font-medium truncate">
            /{profile.username}
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={copyUrl}
              className="flex items-center gap-1.5 text-xs font-medium bg-surface hover:bg-surface-hover border border-border px-3 py-1.5 rounded-full transition-colors"
            >
              {copied ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
              <span>{copied ? "Copied!" : "Copy URL"}</span>
            </button>
            <Link
              href={`/${profile.username}`}
              target="_blank"
              className="flex items-center gap-1.5 text-xs font-medium bg-accent text-accent-contrast px-3 py-1.5 rounded-full hover:opacity-90 transition-opacity"
            >
              <span>View</span>
              <ExternalLink size={12} />
            </Link>
          </div>
        </div>
      </Panel>
    </div>
  );
}
