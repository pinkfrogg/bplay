import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync(new URL("../index.css", import.meta.url), "utf8");
const albumPage = readFileSync(new URL("../pages/AlbumPage.tsx", import.meta.url), "utf8");

describe("responsive public layout", () => {
  it("anchors the mobile header walker below the brand while preserving native video proportions", () => {
    expect(css).toContain(".collection-rail { padding: 14px 20px 18px; }");
    expect(css).toContain(".rail-brand { padding-bottom: 112px; }");
    expect(css).toContain(".header-walk { right: 0; bottom: 0; left: 0; height: 112px; }");
    expect(css).toContain(".header-walk-pass, .header-walk-video { bottom: -1px; width: auto; height: min(112px, 30vw); object-fit: contain; }");
    expect(css).toContain(".rail-search { margin-top: 4px; }");
  });

  it("keeps narrow transport controls and album packages contained without a player volume control", () => {
    expect(css).toContain(".transport { position: relative; width: 100%; min-width: 0; box-sizing: border-box;");
    expect(css).toContain(".control-row { display: flex; justify-content: center; gap: 11px; }");
    expect(css).not.toContain(".volume-control");
    expect(albumPage).not.toContain("volume-control");
    expect(css).toContain(".album-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }");
    expect(css).toContain(".album-card, .album-card:hover, .album-card:focus-visible, .album-card:focus-within { min-height: 190px; overflow: hidden; isolation: isolate; }");
    expect(css).toContain(".album-card-copy { position: absolute; z-index: 4;");
    expect(css).toContain(".dvd-case { left: 11px; top: 13px; width: 72px; height: 95px; }");
    expect(css).toContain(".album-disc { right: 10px; top: 15px; width: 90px; transform: translateX(-34px) rotate(-4deg); }");
  });

  it("keeps the now-playing title and controls below a fixed cover-and-lyrics row", () => {
    expect(css).toContain(".now-playing-grid { display: flex; align-items: flex-start; gap: clamp(24px, 6vw, 90px); height: clamp(340px, 52vh, 500px); flex: 0 0 auto;");
    expect(css).toContain(".now-playing-track-details { align-self: stretch; width: 100%; min-width: 0; margin: 0; text-align: left; }");
    expect(css).toContain(".now-playing-controls .visualizer { width: 100%; margin: 14px 0 0; }");
    expect(css).toContain(".now-playing-cover { position: relative; top: -10px;");
    expect(css).toContain(".now-playing-layer--no-lyrics .now-playing-cover { top: -220px;");
    expect(css).toContain(".now-playing-mobile-tabs button.is-active { background: #573c42;");
    expect(albumPage.indexOf('className="now-playing-grid"')).toBeLessThan(albumPage.indexOf('className="now-playing-track-details"'));
    expect(albumPage.indexOf('className="now-playing-track-details"')).toBeLessThan(albumPage.indexOf('className="now-playing-controls"'));
  });
});
