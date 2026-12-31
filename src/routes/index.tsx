import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [ready, setReady] = useState(false);
  const [intro, setIntro] = useState(true);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;

    const markReady = () => {
      setReady(true);
      el.focus();
    };

    el.addEventListener("load", markReady);
    if (el.contentDocument?.readyState === "complete" && el.contentDocument.URL !== "about:blank") {
      markReady();
    }

    const forwardKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const child = el.contentWindow;
      if (!child || document.activeElement === el) return;
      const KeyEvent = (child as unknown as { KeyboardEvent: typeof KeyboardEvent }).KeyboardEvent;
      child.dispatchEvent(
        new KeyEvent(event.type, {
          key: event.key,
          code: event.code,
          repeat: event.repeat,
          shiftKey: event.shiftKey,
          bubbles: true,
          cancelable: true,
        }),
      );
    };

    window.addEventListener("keydown", forwardKey);
    window.addEventListener("keyup", forwardKey);

    const introTimer = window.setTimeout(() => setIntro(false), 3000);
    return () => {
      el.removeEventListener("load", markReady);
      window.removeEventListener("keydown", forwardKey);
      window.removeEventListener("keyup", forwardKey);
      window.clearTimeout(introTimer);
    };
  }, []);

  return (
    <main className="stage">
      <iframe
        ref={frame}
        className="game"
        title="VOLTAGE Underground"
        src="/voltage/index.html"
        allow="autoplay; fullscreen; accelerometer; gyroscope"
        tabIndex={0}
      />
      {ready ? null : (
        <div className="boot" role="status">
          <span className="bolt" aria-hidden="true" />
          <p className="word">VOLTAGE</p>
          <p className="sub">UNDERGROUND</p>
        </div>
      )}
      {intro && ready ? (
        <div className="cinema-intro" role="presentation" aria-hidden="true">
          <span className="cinema-kicker">SUBSHIFT PRESENTS</span>
          <p>VOLTAGE</p>
          <i />
          <span className="cinema-sub">UNDERGROUND</span>
        </div>
      ) : null}
    </main>
  );
}
