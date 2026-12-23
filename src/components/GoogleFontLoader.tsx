"use client";

import { useEffect } from "react";
import { buildGoogleFontsHref, buildAllGoogleFontsHref } from "@/lib/fonts";

export default function GoogleFontLoader({
  display,
  body,
  loadAll = false,
}: {
  display: string;
  body: string;
  loadAll?: boolean;
}) {
  useEffect(() => {
    const href = loadAll ? buildAllGoogleFontsHref() : buildGoogleFontsHref(display, body);
    const id = loadAll ? "studio-all-google-fonts" : "dynamic-profile-fonts";
    let link = document.getElementById(id) as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement("link");
      link.id = id;
      link.rel = "stylesheet";
      document.head.appendChild(link);
    }
    if (link.href !== href) link.href = href;
  }, [display, body, loadAll]);

  return null;
}
