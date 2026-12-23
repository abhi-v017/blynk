"use client";

import { useState } from "react";
import Link from "next/link";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy, arrayMove } from "@dnd-kit/sortable";
import { Plus, ArrowRight, Globe, Mail } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { useEditorStore } from "@/lib/editor-store";
import { createLink, updateLink, deleteLink, reorderLinks } from "@/lib/firestore";
import SortableLinkRow from "@/components/SortableLinkRow";
import { useDebouncedEffect } from "@/hooks/useDebouncedEffect";

interface SocialPreset {
  id: string;
  label: string;
  title: string;
  url: string;
  iconEmoji: string;
  svg: React.ReactNode;
}

const SOCIAL_QUICK_ADDS: SocialPreset[] = [
  {
    id: "instagram",
    label: "Instagram",
    title: "Instagram",
    url: "https://instagram.com/",
    iconEmoji: "📸",
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    title: "WhatsApp",
    url: "https://wa.me/",
    iconEmoji: "💬",
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
        <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
      </svg>
    ),
  },
  {
    id: "facebook",
    label: "Facebook",
    title: "Facebook",
    url: "https://facebook.com/",
    iconEmoji: "📘",
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    id: "threads",
    label: "Threads",
    title: "Threads",
    url: "https://threads.net/@",
    iconEmoji: "🧵",
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 12a7 7 0 1 0-3.2 5.9" />
        <path d="M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z" />
        <path d="M15.5 12v1.5a2.5 2.5 0 0 0 5 0V12a8.5 8.5 0 1 0-3.8 7.1" />
      </svg>
    ),
  },
  {
    id: "x",
    label: "X",
    title: "X (Twitter)",
    url: "https://x.com/",
    iconEmoji: "𝕏",
    svg: (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    id: "website",
    label: "Website",
    title: "My Website",
    url: "https://",
    iconEmoji: "🌐",
    svg: <Globe size={15} />,
  },
  {
    id: "email",
    label: "Email",
    title: "Email Me",
    url: "mailto:",
    iconEmoji: "✉️",
    svg: <Mail size={15} />,
  },
];

export default function LinksPage() {
  const { user } = useAuth();
  const { profile, links, setLinks, upsertLink, removeLink, theme } = useEditorStore();
  const [pendingId, setPendingId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 180, tolerance: 8 } })
  );

  const sorted = [...links].sort((a, b) => a.order - b.order);
  const activeCount = sorted.filter((l) => l.isActive).length;

  async function handleAdd(preset?: { title: string; url: string; icon: string }) {
    if (!user) return;
    const newLink = {
      title: preset?.title ?? "",
      url: preset?.url ?? "",
      icon: preset?.icon ?? "",
      order: links.length,
      isActive: true,
    };
    const id = await createLink(user.uid, newLink);
    upsertLink({ id, ...newLink });
  }

  function handleChange(id: string, patch: Partial<{ title: string; url: string; isActive: boolean; icon?: string }>) {
    const link = links.find((l) => l.id === id);
    if (!link) return;
    upsertLink({ ...link, ...patch });
    setPendingId(id);
  }

  useDebouncedEffect(() => {
    if (!user || !pendingId) return;
    const link = links.find((l) => l.id === pendingId);
    if (!link) return;
    updateLink(user.uid, pendingId, {
      title: link.title,
      url: link.url,
      isActive: link.isActive,
      icon: link.icon || "",
    });
  }, [links, pendingId], 500);

  async function handleDelete(id: string) {
    if (!user) return;
    removeLink(id);
    await deleteLink(user.uid, id);
  }

  async function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id || !user) return;
    const oldIndex = sorted.findIndex((l) => l.id === active.id);
    const newIndex = sorted.findIndex((l) => l.id === over.id);
    const reordered = arrayMove(sorted, oldIndex, newIndex).map((l, i) => ({ ...l, order: i }));
    setLinks(reordered);
    await reorderLinks(user.uid, reordered.map((l) => l.id));
  }

  return (
    <div className="space-y-5">
      {/* Mini Profile Header + Front Social Quick-Add Row (Linktree-style) */}
      {profile && (
        <div className="pb-5 border-b border-border/70 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-surface-raised border border-border flex items-center justify-center shrink-0 text-sm font-semibold">
                {profile.profilePic ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={profile.profilePic} alt={profile.displayName} className="w-full h-full object-cover" />
                ) : (
                  <span>{profile.displayName?.[0]?.toUpperCase() ?? "?"}</span>
                )}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h1
                    className="text-base sm:text-lg font-semibold tracking-tight text-text truncate"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {profile.displayName || `@${profile.username}`}
                  </h1>
                  <span className="text-[11px] font-mono text-muted bg-surface-raised px-2 py-0.5 rounded-full border border-border/60 shrink-0">
                    {activeCount} active
                  </span>
                </div>
                <p className="text-xs text-muted truncate mt-0.5">
                  {profile.bio || `blynk.page/${profile.username}`}
                </p>
              </div>
            </div>

            <Link
              href="/dashboard/profile"
              className="text-xs font-medium text-text bg-surface-raised hover:bg-surface-hover border border-border/80 px-3 py-1.5 rounded-full transition-colors shrink-0 flex items-center gap-1"
            >
              <span>Edit bio</span>
              <ArrowRight size={12} />
            </Link>
          </div>

          {/* Front Social Quick-Add Bar */}
          <div>
            <div className="text-[11px] font-medium text-muted mb-2">
              Quick add social links
            </div>
            <div className="flex items-center flex-wrap gap-2">
              {SOCIAL_QUICK_ADDS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    handleAdd({
                      title: item.title,
                      url: item.url,
                      icon: item.iconEmoji,
                    })
                  }
                  className="group flex items-center gap-1.5 bg-surface-raised hover:bg-surface-hover border border-border/80 hover:border-muted/60 text-text pl-2.5 pr-3 py-1.5 rounded-full text-xs font-medium transition-all active:scale-[0.97]"
                  title={`Add ${item.label} link`}
                >
                  <span className="text-muted group-hover:text-text transition-colors flex items-center justify-center">
                    {item.svg}
                  </span>
                  <span>{item.label}</span>
                  <Plus size={11} className="text-muted/70 group-hover:text-text transition-colors" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Prominent Pill Add Button */}
      <button
        type="button"
        onClick={() => handleAdd()}
        className="w-full bg-accent text-accent-contrast hover:opacity-90 rounded-full py-3 text-sm font-semibold transition-all flex items-center justify-center gap-1.5 shadow-xs active:scale-[0.99]"
      >
        <Plus size={16} strokeWidth={2.5} />
        <span>Add custom link</span>
      </button>

      {/* Sortable Link Cards */}
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={sorted.map((l) => l.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-2.5 pt-1">
            {sorted.map((link) => (
              <SortableLinkRow
                key={link.id}
                link={link}
                showIconInput={theme?.button?.iconStyle === "custom"}
                onChange={(patch) => handleChange(link.id, patch)}
                onDelete={() => handleDelete(link.id)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {sorted.length === 0 && (
        <div className="text-center py-12 px-4 border border-dashed border-border rounded-2xl bg-surface-raised/30 text-muted">
          <p className="text-xs mb-2">Your page has no links yet.</p>
          <button
            onClick={() => handleAdd()}
            className="text-xs text-text underline hover:text-accent font-medium py-1"
          >
            Add your first link
          </button>
        </div>
      )}
    </div>
  );
}
