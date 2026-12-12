import { Instagram, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  INSTAGRAM_NEW_PAGE_HANDLE,
  INSTAGRAM_NEW_PAGE_URL,
  readInstagramBannerDismissal,
  recordInstagramBannerDismissal,
  shouldShowInstagramBanner,
} from "@/lib/instagramBanner";

export default function InstagramFloatBanner() {
  const [visible, setVisible] = useState(false);
  const bannerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setVisible(shouldShowInstagramBanner(readInstagramBannerDismissal(), Date.now()));
  }, []);

  // Keep page content (the footer) scrollable clear of the floating card.
  useEffect(() => {
    if (!visible) return;
    const el = bannerRef.current;
    const previous = document.body.style.paddingBottom;

    const apply = () => {
      const el = bannerRef.current;
      if (!el) return;
      // Space the card actually occupies, from its top edge down to the
      // viewport bottom (height plus its offset from the bottom edge).
      const occupied = window.innerHeight - el.getBoundingClientRect().top;
      if (occupied > 0) document.body.style.paddingBottom = `${occupied + 8}px`;
    };

    apply();
    const observer =
      typeof ResizeObserver !== "undefined" && el ? new ResizeObserver(apply) : null;
    observer?.observe(el);
    window.addEventListener("resize", apply);

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", apply);
      document.body.style.paddingBottom = previous;
    };
  }, [visible]);

  if (!visible) return null;

  const dismiss = () => {
    recordInstagramBannerDismissal();
    setVisible(false);
  };

  return (
    <aside
      ref={bannerRef}
      role="region"
      aria-label="Follow Originee on Instagram"
      className="fixed inset-x-0 bottom-0 z-40 animate-in fade-in slide-in-from-bottom-4 duration-500 sm:inset-x-auto sm:bottom-5 sm:left-5 sm:w-[21rem]"
    >
      <div className="border-t border-border bg-card/95 px-4 pb-[calc(0.85rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-md shadow-[0_-6px_24px_rgba(15,23,42,0.14)] sm:rounded-2xl sm:border sm:px-4 sm:pb-4 sm:shadow-lg">
        <div className="flex items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
            <Instagram className="h-5 w-5" />
          </span>

          <div className="min-w-0 flex-1">
            <p className="font-display text-sm font-semibold leading-tight text-foreground">
              We&apos;re now on Instagram
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Follow{" "}
              <span className="font-medium text-foreground">{INSTAGRAM_NEW_PAGE_HANDLE}</span> for
              new arrivals and stock updates.
            </p>
          </div>

          <button
            type="button"
            onClick={dismiss}
            aria-label="Dismiss Instagram banner"
            className="-mr-1 shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <a
          href={INSTAGRAM_NEW_PAGE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 sm:w-auto"
        >
          Follow the page
          <Instagram className="h-3.5 w-3.5" />
        </a>
      </div>
    </aside>
  );
}
