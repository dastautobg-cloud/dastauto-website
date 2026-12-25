import React from "react";

const WIDTHS = [480, 800, 1280];
const CLOUDINARY_UPLOAD = "/image/upload/";

// Cloudinary photos are resized and converted on their CDN. Local gallery photos
// are given as "/images/gallery/name" and have one WebP file per width.
const urlFor = (src, width) => {
  if (src.includes("res.cloudinary.com")) {
    return src.replace(CLOUDINARY_UPLOAD, `${CLOUDINARY_UPLOAD}f_auto,q_auto,c_limit,w_${width}/`);
  }
  if (src.startsWith("/images/gallery/")) return `${src}-${width}.webp`;
  return null;
};

export default function SmartImage({ src, sizes = "100vw", priority = false, ...props }) {
  const responsive = urlFor(src, 800);

  return (
    <img
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      sizes={responsive ? sizes : undefined}
      srcSet={responsive ? WIDTHS.map((w) => `${urlFor(src, w)} ${w}w`).join(", ") : undefined}
      src={responsive || src}
      {...props}
    />
  );
}
