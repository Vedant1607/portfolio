import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Vedant Sinha — Developer Portfolio",
    short_name: "Vedant",
    description:
      "Portfolio of Vedant Sinha, featuring full-stack and backend projects, blockchain work, and an engineering journey.",
    start_url: "/",
    display: "standalone",
    background_color: "#07070b",
    theme_color: "#67e8f9",
  };
}
