function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Failed to load image"));
    };
    img.src = url;
  });
}

export async function mergePortraits(left: File, right: File): Promise<File> {
  const [img1, img2] = await Promise.all([loadImage(left), loadImage(right)]);
  const height = Math.max(img1.naturalHeight, img2.naturalHeight);
  const w1 = Math.round((img1.naturalWidth / img1.naturalHeight) * height);
  const w2 = Math.round((img2.naturalWidth / img2.naturalHeight) * height);
  const gap = Math.round(height * 0.04);

  const canvas = document.createElement("canvas");
  canvas.width = w1 + gap + w2;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported");

  ctx.fillStyle = "#0d0b09";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img1, 0, 0, w1, height);
  ctx.drawImage(img2, w1 + gap, 0, w2, height);

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Failed to export image"))), "image/jpeg", 0.92);
  });

  return new File([blob], "couple-composite.jpg", { type: "image/jpeg" });
}
