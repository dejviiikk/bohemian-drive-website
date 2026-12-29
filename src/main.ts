export {};
import "./refresh.css";
import "./share";
document.documentElement.classList.add("js");
const themeButton = document.querySelector<HTMLButtonElement>(".theme-toggle");
function syncThemeButton() {
  if (!themeButton) return;
  const dark = document.documentElement.dataset.theme !== "light";
  themeButton.setAttribute("aria-pressed", String(dark));
  themeButton.setAttribute(
    "aria-label",
    (dark ? themeButton.dataset.labelLight : themeButton.dataset.labelDark)!,
  );
}
syncThemeButton();
document
  .querySelectorAll<HTMLButtonElement>("[data-scene]")
  .forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.dataset.scene!;
      const img =
        document.querySelector<HTMLImageElement>(".front-scene-image");
      if (!img) return;
      img.srcset = `/images/${name}-640.webp 640w, /images/${name}.webp 1280w`;
      img.src = `/images/${name}.webp`;
      img.alt = button.dataset.sceneAlt!;
      const caption = document.querySelector("[data-scene-caption]");
      if (caption) caption.textContent = `${button.dataset.sceneVersion} DEV`;
      document
        .querySelectorAll("[data-scene]")
        .forEach((choice) =>
          choice.setAttribute("aria-pressed", String(choice === button)),
        );
    });
  });
themeButton?.addEventListener("click", () => {
  const next =
    document.documentElement.dataset.theme === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem("bd-theme", next);
  } catch {
    /* Optional storage. */
  }
  syncThemeButton();
});
const menu = document.querySelector<HTMLButtonElement>(".menu-toggle");
const nav = document.querySelector<HTMLElement>(".main-nav");
function closeMenu() {
  menu?.setAttribute("aria-expanded", "false");
  nav?.classList.remove("is-open");
}
menu?.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  menu.setAttribute("aria-expanded", String(open));
  nav?.classList.toggle("is-open", open);
});
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    menu?.getAttribute("aria-expanded") === "true"
  ) {
    closeMenu();
    menu.focus();
  }
});
document.addEventListener("click", (event) => {
  if (
    event.target instanceof Node &&
    !nav?.contains(event.target) &&
    !menu?.contains(event.target)
  )
    closeMenu();
});
window.matchMedia("(min-width: 901px)").addEventListener("change", closeMenu);

document.querySelectorAll<HTMLAnchorElement>("[data-lang]").forEach((link) => {
  link.addEventListener("click", () => {
    try {
      localStorage.setItem("bd-language", link.dataset.lang!);
    } catch {
      /* Storage is optional. */
    }
  });
});
// Only the unlocalised entry point follows the saved preference; explicit language URLs stay explicit.
if (location.pathname === "/" && !location.hash) {
  try {
    if (localStorage.getItem("bd-language") === "en") location.replace("/en/");
  } catch {
    /* Storage is optional. */
  }
}
document
  .querySelector("[data-clear-language]")
  ?.addEventListener("click", () => {
    const status = document.querySelector<HTMLElement>("[data-clear-status]");
    try {
      localStorage.removeItem("bd-language");
      if (status) status.textContent = status.dataset.message!;
    } catch {
      if (status)
        status.textContent =
          document.documentElement.lang === "cs"
            ? "Ukládání v tomto prohlížeči není dostupné."
            : "Storage is unavailable in this browser.";
    }
  });

const dialog = document.querySelector<HTMLDialogElement>(".lightbox");
const close = document.querySelector<HTMLButtonElement>(".lightbox-close");
let lastPhoto: HTMLButtonElement | null = null;
document
  .querySelectorAll<HTMLButtonElement>("[data-photo]")
  .forEach((button) => {
    button.addEventListener("click", () => {
      if (!dialog) return;
      const img = dialog.querySelector("img")!;
      img.src = button.dataset.photo!;
      img.alt = button.dataset.caption!;
      dialog.querySelector("p")!.textContent = button.dataset.caption!;
      lastPhoto = button;
      dialog.showModal();
    });
  });
close?.addEventListener("click", () => dialog?.close());
dialog?.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
dialog?.addEventListener("close", () => lastPhoto?.focus());

// Anchors to older updates open their details before scrolling.
function revealRelease() {
  const id = decodeURIComponent(location.hash.slice(1));
  if (!id.startsWith("v")) return;
  const entry = document.getElementById(id);
  const details = entry?.querySelector("details");
  if (details) {
    details.open = true;
    entry?.scrollIntoView();
  }
}
window.addEventListener("hashchange", revealRelease);
revealRelease();
