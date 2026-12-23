"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Trash2, Globe } from "lucide-react";
import { LinkItem } from "@/lib/types";
import { Toggle } from "./ui";

function getDomainFromUrl(url: string): string | null {
  try {
    const clean = url.startsWith("http") ? url : `https://${url}`;
    const host = new URL(clean).hostname;
    return host && host.includes(".") ? host : null;
  } catch {
    return null;
  }
}

export default function SortableLinkRow({
  link,
  showIconInput,
  onChange,
  onDelete,
}: {
  link: LinkItem;
  showIconInput?: boolean;
  onChange: (patch: Partial<LinkItem>) => void;
  onDelete: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: link.id,
  });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.45 : 1,
  };

  const domain = link.url ? getDomainFromUrl(link.url) : null;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group bg-surface border rounded-2xl p-3.5 sm:p-4 flex items-center gap-3 transition-all ${
        link.isActive
          ? "border-border hover:border-muted/60 shadow-2xs"
          : "border-border/60 opacity-65 bg-surface-raised/40"
      }`}
    >
      {/* Touch-friendly Drag Handle */}
      <button
        type="button"
        {...attributes}
        {...listeners}
        className="text-muted/70 hover:text-text cursor-grab active:cursor-grabbing touch-none p-1.5 -ml-1 rounded-lg hover:bg-surface-raised transition-colors shrink-0"
        aria-label="Drag to reorder"
        title="Drag to reorder"
      >
        <GripVertical size={16} />
      </button>

      {/* Optional Emoji or Favicon Thumbnail */}
      {showIconInput ? (
        <input
          value={link.icon || ""}
          onChange={(e) => onChange({ icon: e.target.value })}
          placeholder="✨"
          maxLength={2}
          className="w-10 h-10 rounded-xl bg-surface-raised border border-border/80 text-center text-base outline-none focus:border-accent shrink-0"
          aria-label="Link emoji icon"
        />
      ) : (
        <div className="w-10 h-10 rounded-xl bg-surface-raised border border-border/60 hidden xs:flex items-center justify-center shrink-0 overflow-hidden">
          {domain ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`https://www.google.com/s2/favicons?domain=${domain}&sz=64`}
              alt=""
              className="w-4 h-4 rounded-xs object-contain"
            />
          ) : (
            <Globe size={15} className="text-muted/60" />
          )}
        </div>
      )}

      {/* Title & URL Inputs */}
      <div className="flex-1 min-w-0 space-y-1">
        <input
          value={link.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="Title (e.g. My Portfolio)"
          className="w-full bg-transparent text-sm sm:text-[15px] font-semibold text-text placeholder:text-muted/50 outline-none focus:underline decoration-border underline-offset-4"
        />
        <input
          value={link.url}
          onChange={(e) => onChange({ url: e.target.value })}
          placeholder="https://your-link.com"
          className="w-full bg-transparent text-xs font-mono text-muted placeholder:text-muted/45 outline-none focus:text-text"
        />
      </div>

      {/* Controls: Toggle + Delete */}
      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        <Toggle checked={link.isActive} onChange={(v) => onChange({ isActive: v })} />
        <button
          type="button"
          onClick={onDelete}
          className="text-muted/70 hover:text-rose-500 p-1.5 rounded-lg hover:bg-rose-500/10 transition-colors"
          title="Delete link"
          aria-label="Delete link"
        >
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  );
}
