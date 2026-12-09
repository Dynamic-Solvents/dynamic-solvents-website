"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Decorative, silent footage behind a static still (the children).
 * Nothing is requested until someone presses Play: no source, poster or
 * extra still is mounted on load or while scrolling. Once playing it pauses
 * while off-screen or in a background tab, and holds its last frame at the end.
 */
export function BackgroundVideo({ clip, label, children }: {
  clip: string; label: string; children: ReactNode;
}) {
  const container = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [requested, setRequested] = useState(false);
  const [inView, setInView] = useState(true);
  const [visible, setVisible] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [finished, setFinished] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!requested) return;
    const update = () => setVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", update);
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting), { threshold: 0 });
    if (container.current) observer?.observe(container.current);
    return () => { document.removeEventListener("visibilitychange", update); observer?.disconnect(); };
  }, [requested]);

  const showVideo = requested && !failed;
  useEffect(() => {
    const element = video.current;
    if (!element || !showVideo || finished) return;
    let cancelled = false;
    if (inView && visible && !userPaused) {
      element.play().catch((error: DOMException) => {
        // A pause during a pending play is expected, not a playback failure.
        if (!cancelled && error.name !== "AbortError") setFailed(true);
      });
    } else {
      element.pause();
    }
    return () => { cancelled = true; };
  }, [showVideo, inView, visible, userPaused, finished]);

  const press = () => {
    if (!requested) { setRequested(true); return; }
    if (finished) {
      const element = video.current;
      if (element) element.currentTime = 0;
      setFinished(false);
      setUserPaused(false);
      return;
    }
    setUserPaused(playing);
  };
  const action = !requested ? "Play" : finished ? "Replay" : playing ? "Pause" : "Resume";

  return <div className="background-motion" ref={container} data-clip={clip} data-finished={finished}>
    {children}
    {showVideo && <video ref={video} src={`/media/${clip}.mp4`}
      muted playsInline preload="auto" aria-hidden="true" tabIndex={-1}
      onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
      onEnded={() => { setFinished(true); setPlaying(false); }} onError={() => setFailed(true)}/>}
    {!failed && <button type="button" className="video-toggle" aria-label={`${action} ${label} video`} onClick={press}>
      {action} video
    </button>}
  </div>;
}
