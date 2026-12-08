"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";

gsap.registerPlugin(ScrollTrigger);

type LenisStore = {
  subscribe: (listener: () => void) => () => void;
  getSnapshot: () => Lenis | null;
  setLenis: (lenis: Lenis | null) => void;
};

function createLenisStore(): LenisStore {
  let lenis: Lenis | null = null;
  const listeners = new Set<() => void>();

  return {
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getSnapshot: () => lenis,
    setLenis: (value) => {
      lenis = value;
      listeners.forEach((listener) => listener());
    },
  };
}

const LenisContext = createContext<LenisStore | null>(null);

export function useLenis() {
  const store = useContext(LenisContext);

  const lenis = useSyncExternalStore(
    store?.subscribe ?? (() => () => {}),
    store?.getSnapshot ?? (() => null),
    () => null,
  );

  return { lenis };
}

export default function LenisProvider({ children }: { children: ReactNode }) {
  const [store] = useState(createLenisStore);
  const pathname = usePathname();

  useEffect(() => {
    const instance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.5,
    });

    store.setLenis(instance);

    const html = document.documentElement;

    // Use the SAME attribute as ScrubUpLoader.
    const syncLock = () => {
      const loaderActive = html.dataset.loaderActive === "true";

      if (loaderActive) {
        instance.scrollTo(0, {
          immediate: true,
          force: true,
        });

        instance.stop();
      } else {
        instance.start();
      }
    };

    // Check immediately in case the loader is already active.
    syncLock();

    // Watch loader state changes.
    const observer = new MutationObserver(syncLock);

    observer.observe(html, {
      attributes: true,
      attributeFilter: ["data-loader-active"],
    });

    instance.on("scroll", ScrollTrigger.update);

    const update = (time: number) => {
      instance.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      observer.disconnect();
      gsap.ticker.remove(update);
      instance.destroy();
      store.setLenis(null);
    };
  }, [store]);

  // Reset scroll on route changes, except when a loader is active.
  useEffect(() => {
    if (window.location.hash) return;

    const html = document.documentElement;
    const lenis = store.getSnapshot();

    if (html.dataset.loaderActive === "true") {
      lenis?.stop();
      return;
    }

    if (lenis) {
      lenis.scrollTo(0, {
        immediate: true,
        force: true,
      });
    } else {
      window.scrollTo(0, 0);
    }

    ScrollTrigger.refresh();
  }, [pathname, store]);

  return (
    <LenisContext.Provider value={store}>{children}</LenisContext.Provider>
  );
}
