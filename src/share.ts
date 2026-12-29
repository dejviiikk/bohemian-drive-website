// Only a clean, build-time canonical URL is shared. No contacts or analytics.
document.querySelectorAll<HTMLElement>("[data-send-to-pc]").forEach((group) => {
  const share = group.querySelector<HTMLButtonElement>("[data-share-link]")!;
  const copy = group.querySelector<HTMLButtonElement>("[data-copy-link]")!;
  const status = group.querySelector<HTMLElement>('[role="status"]')!;
  const manual = group.querySelector<HTMLElement>(".share-manual")!;
  const address = manual.querySelector<HTMLInputElement>("input")!;
  const url = group.dataset.shareUrl!;

  async function copyAddress() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(url);
      status.textContent = group.dataset.copied!;
      manual.hidden = true;
    } catch {
      status.textContent = group.dataset.copyManually!;
      manual.hidden = false;
      address.focus();
      address.select();
    }
  }

  async function perform(useShare: boolean) {
    const trigger = useShare ? share : copy;
    const restoreFocus = document.activeElement === trigger;
    share.disabled = copy.disabled = true;
    status.textContent = "";
    manual.hidden = true;
    try {
      if (useShare && typeof navigator.share === "function") {
        try {
          await navigator.share({ title: "Bohemian Drive", url });
          status.textContent = group.dataset.shareDone!;
        } catch (error) {
          if (error instanceof DOMException && error.name === "AbortError") {
            status.textContent = group.dataset.shareCancelled!;
          } else {
            await copyAddress();
          }
        }
      } else {
        await copyAddress();
      }
    } finally {
      share.disabled = copy.disabled = false;
      if (restoreFocus && manual.hidden) trigger.focus({ preventScroll: true });
    }
  }

  share.addEventListener("click", () => void perform(true));
  copy.addEventListener("click", () => void perform(false));
});
