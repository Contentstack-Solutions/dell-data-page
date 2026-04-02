"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

/** Query keys used only for one-shot banners after redirect; strip from the URL so refresh retries a clean page. */
const FLASH_KEYS = ["error", "sent"];

export default function StripFlashQuery() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const next = new URLSearchParams(searchParams.toString());
    let changed = false;
    for (const key of FLASH_KEYS) {
      if (next.has(key)) {
        next.delete(key);
        changed = true;
      }
    }
    if (!changed) return;
    const q = next.toString();
    const url = q ? `${pathname}?${q}` : pathname;
    window.history.replaceState(window.history.state, "", url);
  }, [pathname, searchParams]);

  return null;
}
