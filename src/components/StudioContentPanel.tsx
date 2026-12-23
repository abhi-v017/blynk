"use client";

import { useState } from "react";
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
import { Plus, Camera, X } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { useEditorStore } from "@/lib/editor-store";
import { createLink, updateLink, deleteLink, reorderLinks } from "@/lib/firestore";
import SortableLinkRow from "@/components/SortableLinkRow";
import ImageUpload from "@/components/ImageUpload";
import { useDebouncedEffect } from "@/hooks/useDebouncedEffect";

const SOCIAL_CIRCLES = [
  {
    id: "instagram",
    label: "Instagram",
    title: "Instagram",
    url: "https://instagram.com/",
    icon: "📸",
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
    icon: "💬",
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
    icon: "📘",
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
    icon: "🧵",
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
    icon: "𝕏",
    svg: (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

export default function StudioContentPanel() {
  const { user } = useAuth();
  const { profile, setProfile, links, setLinks, upsertLink, removeLink, theme } = useEditorStore();
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [editingAvatar, setEditingAvatar] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 180, tolerance: 8 } })
  );

  if (!profile) return null;

  const sorted = [...links].sort((a, b) => a.order - b.order);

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

  // eslint-disable-next-line react-hooks/rules-of-hooks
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
    <div className="bg-surface border border-border/80 rounded-3xl p-4 sm:p-5 shadow-xs flex flex-col gap-4">
      {/* 1. Centered Avatar + Name + Bio (Matches Sketch Left Panel) */}
      <div className="flex flex-col items-center text-center gap-2.5">
        <div className="relative group">
          <button
            type="button"
            onClick={() => setEditingAvatar(!editingAvatar)}
            className="w-16 h-16 rounded-full overflow-hidden bg-surface-raised border border-border flex items-center justify-center shadow-2xs transition-transform hover:scale-105 active:scale-95"
            title="Change profile photo"
          >
            {profile.profilePic ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={profile.profilePic} alt={profile.displayName} className="w-full h-full object-cover" />
            ) : (
              <span className="text-lg font-semibold text-text">
                {profile.displayName?.[0]?.toUpperCase() ?? "?"}
              </span>
            )}
            <span className="absolute inset-0 bg-black/40 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Camera size={16} />
            </span>
          </button>
        </div>

        {/* Inline Avatar Uploader when toggled */}
        {editingAvatar && (
          <div className="w-full bg-surface-raised border border-border rounded-2xl p-3 text-left animate-swoop">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-semibold text-muted uppercase tracking-wider">
                Profile Photo
              </span>
              <button
                type="button"
                onClick={() => setEditingAvatar(false)}
                className="text-muted hover:text-text p-0.5"
              >
                <X size={13} />
              </button>
            </div>
            <ImageUpload
              value={profile.profilePic}
              onChange={(v) => setProfile({ profilePic: v })}
              aspectRatio={1}
              folder="users"
            />
          </div>
        )}

        {/* Display Name Input */}
        <input
          value={profile.displayName}
          onChange={(e) => setProfile({ displayName: e.target.value })}
          placeholder="Your Name"
          maxLength={40}
          className="w-full max-w-[240px] text-center bg-surface-raised/70 hover:bg-surface-raised focus:bg-surface border border-border/80 focus:border-accent rounded-xl px-3 py-1.5 text-sm font-semibold text-text outline-none transition-all"
          style={{ fontFamily: "var(--font-display)" }}
        />

        {/* Bio Textarea */}
        <textarea
          value={profile.bio}
          onChange={(e) => setProfile({ bio: e.target.value.slice(0, 160) })}
          placeholder="Write a short bio about what you do…"
          rows={2}
          className="w-full bg-surface-raised/70 hover:bg-surface-raised focus:bg-surface border border-border/80 focus:border-accent rounded-2xl px-3.5 py-2.5 text-xs text-text placeholder:text-muted/60 outline-none resize-none transition-all text-center leading-relaxed"
        />
      </div>

      {/* 2. 5 Circular Social Quick-Add Buttons */}
      <div className="flex items-center justify-center gap-2.5 py-1">
        {SOCIAL_CIRCLES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() =>
              handleAdd({
                title: item.title,
                url: item.url,
                icon: item.icon,
              })
            }
            className="w-10 h-10 rounded-full bg-surface-raised hover:bg-accent hover:text-accent-contrast border border-border/80 text-text flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 active:scale-95 shadow-2xs"
            title={`Add ${item.label}`}
            aria-label={`Add ${item.label}`}
          >
            {item.svg}
          </button>
        ))}
      </div>

      {/* 3. Full-width '+' Add Button */}
      <button
        type="button"
        onClick={() => handleAdd()}
        className="w-full bg-accent text-accent-contrast hover:opacity-90 rounded-full py-2.5 text-sm font-semibold transition-all flex items-center justify-center gap-1.5 shadow-xs active:scale-[0.99]"
        title="Add a new link"
      >
        <Plus size={17} strokeWidth={2.5} />
        <span>Add link</span>
      </button>

      {/* 4. Sortable Links List */}
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={sorted.map((l) => l.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-2">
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
        <div className="text-center py-6 px-3 border border-dashed border-border rounded-2xl bg-surface-raised/30 text-muted text-xs">
          Tap a social icon above or <strong>+ Add link</strong> to get started.
        </div>
      )}
    </div>
  );
}
