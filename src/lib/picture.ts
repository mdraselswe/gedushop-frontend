"use client";

// Turns an on-screen SVG drawing into a PNG a parent can keep or send. Drawings
// use plain shapes and colors only, so the picture matches the screen.

/** Draws the SVG onto a canvas `width` pixels wide and hands back a PNG file. */
export async function svgToPng(svg: SVGSVGElement, width: number, name: string) {
  const box = svg.viewBox.baseVal;
  const height = Math.round((width * box.height) / box.width);
  const copy = svg.cloneNode(true) as SVGSVGElement;
  copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  copy.setAttribute("width", String(width));
  copy.setAttribute("height", String(height));
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(copy)], { type: "image/svg+xml" }));
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    canvas.getContext("2d")!.drawImage(image, 0, 0, width, height);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
    return blob ? new File([blob], name, { type: "image/png" }) : null;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function downloadFile(file: File) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = file.name;
  link.click();
  // A slow phone may still be writing the file, so the link stays alive a while.
  setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
}

export async function shareFile(file: File, title: string, text: string) {
  try {
    await navigator.share({ files: [file], title, text });
  } catch {
    // Closing the share sheet is not an error worth showing.
  }
}

let shareable: boolean | undefined;
/** Only phones can pass a picture straight to an app; elsewhere saving is enough. Read it with useSyncExternalStore. */
export function canSharePictures() {
  shareable ??= typeof navigator.canShare === "function" && navigator.canShare({ files: [new File([""], "gedu.png", { type: "image/png" })] });
  return shareable;
}
