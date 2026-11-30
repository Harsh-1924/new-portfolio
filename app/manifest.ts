import type { MetadataRoute } from "next";

// Next.js serves this at /manifest.webmanifest and injects <link rel="manifest"> automatically.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Brand Name",
    short_name: "Brand",
    description: "One or two sentences describing the business and what it offers.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      {
        src: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
