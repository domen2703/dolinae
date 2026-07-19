"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

type FilmState = {
  /** Object URL of the fully-buffered film, or null while loading */
  url: string | null;
  /** 0 → 1 download progress */
  progress: number;
  ready: boolean;
};

const FilmContext = createContext<FilmState>({
  url: null,
  progress: 0,
  ready: false,
});

export const useFilm = () => useContext(FilmContext);

/**
 * Downloads the entire hero film before interaction begins, so scrubbing
 * never touches the network. Chooses a lighter encode on small screens.
 */
export function FilmProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<FilmState>({
    url: null,
    progress: 0,
    ready: false,
  });
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    const src =
      window.innerWidth < 768
        ? "/film/dolinae-film-mobile.mp4"
        : "/film/dolinae-film.mp4";

    let objectUrl: string | null = null;
    const controller = new AbortController();

    (async () => {
      try {
        const res = await fetch(src, { signal: controller.signal });
        const total = Number(res.headers.get("Content-Length")) || 0;

        if (!res.body || !total) {
          // Fallback: let the <video> element stream it directly.
          setState({ url: src, progress: 1, ready: true });
          return;
        }

        const reader = res.body.getReader();
        const chunks: Uint8Array[] = [];
        let received = 0;

        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
          received += value.length;
          const progress = Math.min(received / total, 1);
          setState((s) => ({ ...s, progress }));
        }

        const blob = new Blob(chunks as BlobPart[], { type: "video/mp4" });
        objectUrl = URL.createObjectURL(blob);
        setState({ url: objectUrl, progress: 1, ready: true });
      } catch {
        setState({ url: src, progress: 1, ready: true });
      }
    })();

    return () => {
      controller.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, []);

  return <FilmContext.Provider value={state}>{children}</FilmContext.Provider>;
}
