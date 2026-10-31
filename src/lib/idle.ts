/** Runs `task` once the page has loaded and the browser has a free moment. Returns a cancel. */
export function runWhenIdle(task: () => void, timeout = 2000): () => void {
  // Safari has no requestIdleCallback.
  const hasIdle = typeof window.requestIdleCallback === "function";
  let handle: number | undefined;
  const schedule = () => {
    handle = hasIdle ? window.requestIdleCallback(task, { timeout }) : window.setTimeout(task, timeout);
  };
  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });

  return () => {
    window.removeEventListener("load", schedule);
    if (handle === undefined) return;
    if (hasIdle) window.cancelIdleCallback(handle);
    else window.clearTimeout(handle);
  };
}
