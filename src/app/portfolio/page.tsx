import type { Metadata } from "next";
import { DATA } from "@/data/resume";
import Home, { metadata as homeMetadata } from "../page";

// A fresh share URL for clients with cached previews. Keep the homepage canonical.
export const metadata: Metadata = {
  ...homeMetadata,
  openGraph: { ...homeMetadata.openGraph, url: new URL("/portfolio", DATA.url) },
};

export default Home;
