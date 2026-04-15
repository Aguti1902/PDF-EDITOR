export interface CompressImageOptions {
  quality?: number; // 0.1 – 1.0
  maxWidth?: number;
  maxHeight?: number;
}

export interface CompressImageResult {
  blob: Blob;
  originalSize: number;
  compressedSize: number;
  fileName: string;
  mimeType: string;
}

export async function compressImage(
  file: File,
  options: CompressImageOptions = {}
): Promise<CompressImageResult> {
  const { quality = 0.75, maxWidth = 4096, maxHeight = 4096 } = options;

  return new Promise((resolve, reject) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);

      let { width, height } = img;

      // Downscale if necessary
      if (width > maxWidth || height > maxHeight) {
        const ratio = Math.min(maxWidth / width, maxHeight / height);
        width  = Math.round(width  * ratio);
        height = Math.round(height * ratio);
      }

      const canvas = document.createElement("canvas");
      canvas.width  = width;
      canvas.height = height;

      const ctx = canvas.getContext("2d");
      if (!ctx) { reject(new Error("Canvas not supported")); return; }

      ctx.drawImage(img, 0, 0, width, height);

      // Determine output MIME type
      const mimeType = file.type === "image/png" ? "image/png" : "image/jpeg";

      canvas.toBlob(
        (blob) => {
          if (!blob) { reject(new Error("Failed to compress image")); return; }
          resolve({
            blob,
            originalSize:   file.size,
            compressedSize: blob.size,
            fileName:       file.name,
            mimeType,
          });
        },
        mimeType,
        mimeType === "image/jpeg" ? quality : undefined
      );
    };

    img.onerror = () => { URL.revokeObjectURL(objectUrl); reject(new Error("Failed to load image")); };
    img.src = objectUrl;
  });
}
