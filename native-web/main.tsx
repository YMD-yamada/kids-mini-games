import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./native.css";
import Home from "../app/page";
import { AppProviders } from "@/components/app-providers";
import { IslandPageClient } from "@/components/island-page-client";
import { LegalDock } from "@/components/legal-dock";
import { isIslandId } from "@/lib/islands";
import { useHashPath } from "./hash-route";

// スマホアプリ版（ネットなし）の入口。ウェブ版の app/layout.tsx と同じ並びで、計測は入れない
function App() {
  const path = useHashPath();
  const m = path.match(/^\/islands\/([^/?#]+)/);
  const id = m?.[1];
  return (
    <AppProviders>
      {id && isIslandId(id) ? <IslandPageClient key={id} id={id} /> : <Home />}
      <LegalDock />
    </AppProviders>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
