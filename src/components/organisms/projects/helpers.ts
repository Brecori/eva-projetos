export const formatProjectNumber = (id: number) => String(id).padStart(2, "0");

export function animateWave(dialog: HTMLDialogElement, closing = false) {
  const origin = dialog.dataset.origin;
  const collapsed = `circle(${dialog.dataset.radius}px at ${origin})`;
  const expanded = `circle(145% at ${origin})`;
  const start = closing ? getComputedStyle(dialog).clipPath : collapsed;

  const full = start === "none" ? expanded : start;
  const frames = closing
    ? [
        { clipPath: full, opacity: 1 },
        { clipPath: collapsed, opacity: 1, offset: 0.88 },
        { clipPath: collapsed, opacity: 0 },
      ]
    : [
        { clipPath: collapsed, opacity: 0 },
        { clipPath: collapsed, opacity: 1, offset: 0.06 },
        { clipPath: expanded, opacity: 1 },
      ];

  return dialog.animate(frames, {
    duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : closing
        ? 540
        : 930,
    easing: closing
      ? "cubic-bezier(.55,0,.32,1)"
      : "cubic-bezier(.42,.02,.26,1)",
    fill: "backwards",
  });
}
