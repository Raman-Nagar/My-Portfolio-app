import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Raman Nagar — Frontend Engineer & Independent Web Developer",
    short_name: "Raman Nagar",
    description:
      "Frontend Engineer & Independent Web Developer specializing in React, Next.js, TypeScript, enterprise SaaS interfaces, and premium business websites.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf9f6",
    theme_color: "#b4532a",
    orientation: "portrait",
    icons: [
      {
        src: "/icon.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
