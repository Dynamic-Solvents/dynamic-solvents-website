"use client";

// Essential-only cookie notice, as described in the approved cookie and privacy policies:
// Accept acknowledges the notice, Decline refuses optional cookies, neither enables tracking.
// The choice is kept for 180 days under a versioned record, with an in-memory fallback when
// storage is blocked. "Cookie settings" in the footer reopens the controls.
// Ported from the October public site (CookiePreferences.tsx) with the same key, version and lifetime.

import Link from "next/link";
import { CaretDown, X } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { cookieNoticeCopy, essentialStorageCopy } from "./cookie-copy";

export const COOKIE_STORAGE_KEY = "ds.cookie-choice.v1";
const NOTICE_VERSION = "2026-10-02-essential-only";
const LIFETIME_MS = 180 * 24 * 60 * 60 * 1000;
// The notice waits until the page has settled, so it never competes with the hero.
const NOTICE_DELAY_MS = 5000;
type Choice = "acknowledged" | "optional-declined";
type ChoiceRecord = { schemaVersion: 1; noticeVersion: typeof NOTICE_VERSION; choice: Choice; expiresAt: number };

let memoryChoice: ChoiceRecord | null = null;
let noticeDeadline: number | null = null;

function validRecord(value: unknown): value is ChoiceRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<ChoiceRecord>;
  return record.schemaVersion === 1 && record.noticeVersion === NOTICE_VERSION
    && (record.choice === "acknowledged" || record.choice === "optional-declined")
    && typeof record.expiresAt === "number" && Number.isFinite(record.expiresAt)
    && record.expiresAt > Date.now();
}

function readChoice(): ChoiceRecord | null {
  let stored: string | null;
  try {
    stored = localStorage.getItem(COOKIE_STORAGE_KEY);
  } catch {
    return validRecord(memoryChoice) ? memoryChoice : null;
  }
  if (stored) {
    try {
      const parsed: unknown = JSON.parse(stored);
      if (validRecord(parsed)) {
        memoryChoice = { schemaVersion: 1, noticeVersion: NOTICE_VERSION, choice: parsed.choice, expiresAt: parsed.expiresAt };
        return memoryChoice;
      }
    } catch { /* A corrupt record cannot acknowledge the current notice. */ }
    memoryChoice = null;
    return null;
  }
  return validRecord(memoryChoice) ? memoryChoice : null;
}

export function CookiePreferences() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const [ready, setReady] = useState(false);
  const [choice, setChoice] = useState<Choice | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  function closeSettings() {
    const dialog = dialogRef.current;
    if (!dialog?.open) return;
    setSettingsOpen(false);
    dialog.close();
    if (returnFocusRef.current?.isConnected) returnFocusRef.current.focus({ preventScroll: true });
  }

  function choose(nextChoice: Choice) {
    const record: ChoiceRecord = { schemaVersion: 1, noticeVersion: NOTICE_VERSION, choice: nextChoice, expiresAt: Date.now() + LIFETIME_MS };
    memoryChoice = record;
    try { localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(record)); } catch { /* The in-memory fallback covers this visit. */ }
    // Choosing from the floating notice removes it, so focus moves to the footer control instead.
    if (!dialogRef.current?.open || returnFocusRef.current?.closest(".cookie-notice")) {
      const footerControl = document.querySelector<HTMLElement>("footer [data-cookie-settings]");
      if (!dialogRef.current?.open) footerControl?.focus({ preventScroll: true });
      else returnFocusRef.current = footerControl;
    }
    setChoice(nextChoice);
    closeSettings();
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    let disposed = false;
    let deadlineTimer: ReturnType<typeof setTimeout> | null = null;
    const firstFrame = requestAnimationFrame(() => {
      if (disposed) return;
      setChoice(readChoice()?.choice ?? null);
      noticeDeadline ??= performance.now() + NOTICE_DELAY_MS;
      deadlineTimer = setTimeout(() => { if (!disposed) setReady(true); }, Math.max(0, noticeDeadline - performance.now()));
    });
    // Step aside while the phone menu is open.
    const watchMenu = () => setMenuOpen(!!document.querySelector(".mobile-nav"));
    const observer = new MutationObserver(watchMenu);
    observer.observe(document.body, { childList: true, subtree: true });
    queueMicrotask(() => { if (!disposed) watchMenu(); });

    const openSettings = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const trigger = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-cookie-settings]") : null;
      if (!trigger || typeof dialog.showModal !== "function") return;
      // Without JavaScript the link still leads to the Cookie settings section of the cookie policy.
      event.preventDefault();
      returnFocusRef.current = trigger;
      setSettingsOpen(true);
      if (!dialog.open) dialog.showModal();
    };
    const afterClose = () => {
      setSettingsOpen(false);
      if (returnFocusRef.current?.isConnected) returnFocusRef.current.focus({ preventScroll: true });
    };
    const storageChanged = (event: StorageEvent) => {
      if (event.key !== COOKIE_STORAGE_KEY && event.key !== null) return;
      if (event.newValue === null) memoryChoice = null;
      setChoice(readChoice()?.choice ?? null);
    };
    document.addEventListener("click", openSettings, true);
    dialog.addEventListener("close", afterClose);
    window.addEventListener("storage", storageChanged);
    return () => {
      disposed = true;
      cancelAnimationFrame(firstFrame);
      if (deadlineTimer) clearTimeout(deadlineTimer);
      observer.disconnect();
      document.removeEventListener("click", openSettings, true);
      dialog.removeEventListener("close", afterClose);
      window.removeEventListener("storage", storageChanged);
      if (dialog.open) dialog.close();
    };
  }, []);

  const choices = <div className="cookie-actions">
    <button type="button" className="button button-primary" onClick={() => choose("acknowledged")}>Accept</button>
    <button type="button" className="button cookie-decline" onClick={() => choose("optional-declined")}>Decline</button>
  </div>;

  return <>
    {ready && !choice && <aside className="cookie-notice" aria-labelledby="cookie-notice-title" hidden={menuOpen || settingsOpen}>
      <h2 id="cookie-notice-title">Essential cookies only</h2>
      <p>Accept acknowledges this notice. Decline refuses optional cookies. Neither choice enables tracking.</p>
      {choices}
      <p className="cookie-notice-links">
        <Link href="/legal/cookies#cookie-settings" data-cookie-settings>Cookie settings</Link>
        <span aria-hidden="true">·</span>
        <Link href="/legal/cookies">Cookie policy</Link>
      </p>
    </aside>}
    <dialog ref={dialogRef} className="cookie-settings" aria-labelledby="cookie-settings-title"
      onCancel={(event) => { event.preventDefault(); closeSettings(); }}>
      <div className="cookie-settings-heading">
        <h2 id="cookie-settings-title">Cookie settings</h2>
        <button type="button" className="cookie-close" aria-label="Close settings" onClick={closeSettings}><X aria-hidden="true" size={22} /></button>
      </div>
      {cookieNoticeCopy.map(text => <p key={text}>{text}</p>)}
      <details className="cookie-essential">
        <summary><span>Essential functions <span>Always active when needed</span></span><CaretDown size={16} aria-hidden="true" /></summary>
        <p>{essentialStorageCopy}</p>
      </details>
      <p>No optional cookies are enabled.</p>
      {choice && <p className="cookie-current">{choice === "acknowledged" ? "Your current choice: notice acknowledged." : "Your current choice: optional cookies declined."}</p>}
      {choices}
    </dialog>
  </>;
}
